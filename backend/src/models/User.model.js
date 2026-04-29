const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const SocialLinksSchema = new mongoose.Schema({
  github: { type: String, default: '' },
  linkedin: { type: String, default: '' },
  twitter: { type: String, default: '' },
  website: { type: String, default: '' },
}, { _id: false });

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  techStack: [{ type: String, trim: true }],
  repoLink: { type: String, default: '' },
  liveLink: { type: String, default: '' },
  screenshot: { type: String, default: '' },
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
}, { timestamps: true });

const SkillSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: {
    type: String,
    enum: ['Frontend', 'Backend', 'DevOps', 'Mobile', 'Database', 'Other'],
    default: 'Other'
  },
  level: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
    default: 'Intermediate'
  },
}, { _id: false });

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    minlength: 3,
    maxlength: 30,
    match: [/^[a-z0-9_-]+$/, 'Username can only contain letters, numbers, hyphens and underscores'],
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
    select: false,
  },

  // Profile
  profile: {
    name: { type: String, default: '', trim: true },
    bio: { type: String, default: '', maxlength: 500 },
    tagline: { type: String, default: '', maxlength: 100 },
    avatar: { type: String, default: '' },
    location: { type: String, default: '' },
    resumeUrl: { type: String, default: '' },
    socialLinks: { type: SocialLinksSchema, default: () => ({}) },
    openToWork: { type: Boolean, default: false },
  },

  // Projects
  projects: [ProjectSchema],

  // Skills
  skills: [SkillSchema],

  // Template selection
  templateId: {
    type: String,
    enum: ['minimalist', 'cyberpunk', 'corporate'],
    default: 'minimalist',
  },

  // Monetization
  isPro: { type: Boolean, default: false },
  customDomain: { type: String, default: '' },

  // Contact form email preference
  contactEmail: { type: String, default: '' },

}, { timestamps: true });

// Hash password before saving
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password method
UserSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Don't return password in JSON
UserSchema.methods.toJSON = function() {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model('User', UserSchema);
