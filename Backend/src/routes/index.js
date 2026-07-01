const express = require('express');

const authRoutes = require('./authRoutes');
const profileRoutes = require('./profileRoutes');
const aboutMeRoutes = require('./aboutMeRoutes');
const skillRoutes = require('./skillRoutes');
const projectRoutes = require('./projectRoutes');
const experienceRoutes = require('./experienceRoutes');
const educationRoutes = require('./educationRoutes');
const certificationRoutes = require('./certificationRoutes');
const achievementRoutes = require('./achievementRoutes');
const serviceRoutes = require('./serviceRoutes');
const testimonialRoutes = require('./testimonialRoutes');
const blogRoutes = require('./blogRoutes');
const contactRoutes = require('./contactRoutes');
const dashboardRoutes = require('./dashboardRoutes');
const uploadRoutes = require('./uploadRoutes');
const visitorRoutes = require('./visitorRoutes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/profile', profileRoutes);
router.use('/about-me', aboutMeRoutes);
router.use('/skills', skillRoutes);
router.use('/projects', projectRoutes);
router.use('/experience', experienceRoutes);
router.use('/education', educationRoutes);
router.use('/certifications', certificationRoutes);
router.use('/achievements', achievementRoutes);
router.use('/services', serviceRoutes);
router.use('/testimonials', testimonialRoutes);
router.use('/blogs', blogRoutes);
router.use('/contact', contactRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/upload', uploadRoutes);
router.use('/visitors', visitorRoutes);

module.exports = router;
