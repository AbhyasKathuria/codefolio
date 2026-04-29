const User = require('../models/User.model');

// GET /api/user/dashboard
const getDashboard = async (req, res) => {
  try {
    res.json({ user: req.user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// PUT /api/user/profile
const updateProfile = async (req, res) => {
  try {
    const { name, bio, tagline, avatar, location, resumeUrl, socialLinks, openToWork, contactEmail } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        $set: {
          'profile.name': name,
          'profile.bio': bio,
          'profile.tagline': tagline,
          'profile.avatar': avatar,
          'profile.location': location,
          'profile.resumeUrl': resumeUrl,
          'profile.socialLinks': socialLinks,
          'profile.openToWork': openToWork,
          contactEmail,
        }
      },
      { new: true, runValidators: true }
    );

    res.json({ user, message: 'Profile updated successfully.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST /api/user/projects
const addProject = async (req, res) => {
  try {
    const { title, description, techStack, repoLink, liveLink, screenshot, featured } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $push: { projects: { title, description, techStack, repoLink, liveLink, screenshot, featured } } },
      { new: true, runValidators: true }
    );

    res.status(201).json({ projects: user.projects, message: 'Project added successfully.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// PUT /api/user/projects/:projectId
const updateProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const updates = req.body;

    const updateObj = {};
    Object.keys(updates).forEach(key => {
      updateObj[`projects.$.${key}`] = updates[key];
    });

    const user = await User.findOneAndUpdate(
      { _id: req.user._id, 'projects._id': projectId },
      { $set: updateObj },
      { new: true }
    );

    if (!user) return res.status(404).json({ error: 'Project not found.' });
    res.json({ projects: user.projects, message: 'Project updated successfully.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE /api/user/projects/:projectId
const deleteProject = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $pull: { projects: { _id: req.params.projectId } } },
      { new: true }
    );

    res.json({ projects: user.projects, message: 'Project deleted successfully.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// PUT /api/user/skills
const updateSkills = async (req, res) => {
  try {
    const { skills } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: { skills } },
      { new: true }
    );

    res.json({ skills: user.skills, message: 'Skills updated successfully.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// PUT /api/user/template
const updateTemplate = async (req, res) => {
  try {
    const { templateId } = req.body;

    if (!['minimalist', 'cyberpunk', 'corporate'].includes(templateId)) {
      return res.status(400).json({ error: 'Invalid template ID.' });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: { templateId } },
      { new: true }
    );

    res.json({ templateId: user.templateId, message: 'Template updated successfully.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getDashboard, updateProfile, addProject, updateProject, deleteProject, updateSkills, updateTemplate };
