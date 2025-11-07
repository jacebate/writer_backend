const express = require('express');
const router = express.Router();

// Sample projects data
let projects = [
  {
    id: 1,
    title: "The Midnight Library",
    description: "A fiction novel exploring parallel lives and the impact of our choices. This project involved extensive character development and world-building across multiple realities.",
    category: "novel",
    image: "/images/novel1.jpg",
    status: "completed",
    tags: ["fiction", "drama", "philosophical"],
    wordCount: 85000,
    completionDate: "2023-06-15",
    excerpt: "Between life and death there is a library, and within that library, the shelves go on forever..."
  },
  {
    id: 2,
    title: "Tech Innovation Blog Series",
    description: "Weekly articles exploring emerging technologies, AI advancements, and their impact on society. Published across multiple tech platforms.",
    category: "content",
    image: "/images/content1.jpg",
    status: "ongoing",
    tags: ["technology", "AI", "innovation"],
    wordCount: 45000,
    completionDate: "2024-01-20",
    excerpt: "The future of AI isn't just about smarter algorithms, but about more human-centered design..."
  },
  {
    id: 3,
    title: "Corporate Brand Storytelling",
    description: "Ghostwriting project for a Fortune 500 company's brand narrative, focusing on their journey and corporate values.",
    category: "ghostwriting",
    image: "/images/ghostwriting1.jpg",
    status: "completed",
    tags: ["corporate", "branding", "business"],
    wordCount: 25000,
    completionDate: "2023-11-30",
    excerpt: "Every great company has a story waiting to be told—a narrative that connects with both employees and customers alike..."
  }
];

// GET all projects
router.get('/', (req, res) => {
  try {
    const { category, status } = req.query;
    let filteredProjects = projects;

    if (category) {
      filteredProjects = filteredProjects.filter(project => 
        project.category === category
      );
    }

    if (status) {
      filteredProjects = filteredProjects.filter(project => 
        project.status === status
      );
    }

    res.json({
      success: true,
      count: filteredProjects.length,
      data: filteredProjects
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch projects'
    });
  }
});

// GET single project by ID
router.get('/:id', (req, res) => {
  try {
    const projectId = parseInt(req.params.id);
    const project = projects.find(p => p.id === projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }

    res.json({
      success: true,
      data: project
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch project'
    });
  }
});

// GET projects by category
router.get('/category/:category', (req, res) => {
  try {
    const { category } = req.params;
    const categoryProjects = projects.filter(project => 
      project.category === category
    );

    res.json({
      success: true,
      category,
      count: categoryProjects.length,
      data: categoryProjects
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch category projects'
    });
  }
});

module.exports = router;