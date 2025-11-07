const express = require('express');
const router = express.Router();

// Sample data (replace with database operations)
let projects = [
  {
    id: 1,
    title: "The Midnight Library",
    description: "A fiction novel exploring parallel lives and choices",
    category: "novel",
    status: "completed",
    featured: true
  }
];

let inquiries = [];

// Admin dashboard statistics
router.get('/dashboard', (req, res) => {
  try {
    const stats = {
      totalProjects: projects.length,
      totalInquiries: inquiries.length,
      recentInquiries: inquiries.slice(-5),
      projectCategories: [...new Set(projects.map(p => p.category))],
      inquiryStats: {
        whatsapp: inquiries.filter(i => i.type === 'whatsapp').length,
        email: inquiries.filter(i => i.type === 'email').length,
        new: inquiries.filter(i => i.status === 'new').length
      }
    };

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch dashboard data'
    });
  }
});

// Get all projects for admin
router.get('/projects', (req, res) => {
  try {
    res.json({
      success: true,
      count: projects.length,
      data: projects
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch projects'
    });
  }
});

// Add new project
router.post('/projects', (req, res) => {
  try {
    const { title, description, category, image, status, featured } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({
        success: false,
        error: 'Title, description, and category are required'
      });
    }

    const newProject = {
      id: projects.length + 1,
      title,
      description,
      category,
      image: image || '/images/default-project.jpg',
      status: status || 'draft',
      featured: featured || false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    projects.push(newProject);

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: newProject
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create project'
    });
  }
});

// Update project
router.put('/projects/:id', (req, res) => {
  try {
    const projectId = parseInt(req.params.id);
    const projectIndex = projects.findIndex(p => p.id === projectId);

    if (projectIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }

    projects[projectIndex] = {
      ...projects[projectIndex],
      ...req.body,
      updatedAt: new Date().toISOString()
    };

    res.json({
      success: true,
      message: 'Project updated successfully',
      data: projects[projectIndex]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update project'
    });
  }
});

// Delete project
router.delete('/projects/:id', (req, res) => {
  try {
    const projectId = parseInt(req.params.id);
    const projectIndex = projects.findIndex(p => p.id === projectId);

    if (projectIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }

    projects.splice(projectIndex, 1);

    res.json({
      success: true,
      message: 'Project deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete project'
    });
  }
});

// Get all inquiries
router.get('/inquiries', (req, res) => {
  try {
    res.json({
      success: true,
      count: inquiries.length,
      data: inquiries
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch inquiries'
    });
  }
});

// Update inquiry status
router.patch('/inquiries/:id/status', (req, res) => {
  try {
    const inquiryId = parseInt(req.params.id);
    const { status } = req.body;

    const inquiry = inquiries.find(i => i.id === inquiryId);
    if (!inquiry) {
      return res.status(404).json({
        success: false,
        error: 'Inquiry not found'
      });
    }

    inquiry.status = status;
    inquiry.updatedAt = new Date().toISOString();

    res.json({
      success: true,
      message: 'Inquiry status updated successfully',
      data: inquiry
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update inquiry status'
    });
  }
});

module.exports = router;