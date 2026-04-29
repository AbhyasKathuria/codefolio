const express = require('express');
const {
  getDashboard,
  updateProfile,
  addProject,
  updateProject,
  deleteProject,
  updateSkills,
  updateTemplate,
} = require('../controllers/user.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect); // All user routes require auth

router.get('/dashboard', getDashboard);
router.put('/profile', updateProfile);
router.post('/projects', addProject);
router.put('/projects/:projectId', updateProject);
router.delete('/projects/:projectId', deleteProject);
router.put('/skills', updateSkills);
router.put('/template', updateTemplate);

module.exports = router;
