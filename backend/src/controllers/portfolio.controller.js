const User = require('../models/User.model');

// GET /api/portfolio/:username — public, no auth required
const getPortfolioByUsername = async (req, res) => {
  try {
    const { username } = req.params;

    const user = await User.findOne({ username: username.toLowerCase() });

    if (!user) {
      return res.status(404).json({ error: `No portfolio found for @${username}` });
    }

    // Return only public-safe fields
    const portfolio = {
      username: user.username,
      profile: user.profile,
      projects: user.projects,
      skills: user.skills,
      templateId: user.templateId,
      isPro: user.isPro,
      createdAt: user.createdAt,
    };

    res.json({ portfolio });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getPortfolioByUsername };
