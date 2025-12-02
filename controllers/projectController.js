const Project = require('../models/Project');

// @desc    Get all projects
// @route   GET /api/projects
// @access  Public
const getProjects = async (req, res) => {
  try {
    const projects = await Project.find()
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get featured projects
// @route   GET /api/projects/featured
// @access  Public
const getFeaturedProjects = async (req, res) => {
  try {
    const projects = await Project.find({ featured: true })
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 })
      .limit(6);
    
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single project
// @route   GET /api/projects/:id
// @access  Public
const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('createdBy', 'name email');
    
    if (project) {
      res.json(project);
    } else {
      res.status(404).json({ message: 'Project not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new project
// @route   POST /api/projects
// @access  Private/Admin
const createProject = async (req, res) => {
  try {
    const { title, description, technologies, liveLink, githubLink, category, featured } = req.body;
    
    // Handle technologies - can be array or comma-separated string
    let techArray = [];
    if (typeof technologies === 'string') {
      techArray = technologies.split(',').map(tech => tech.trim());
    } else if (Array.isArray(technologies)) {
      techArray = technologies;
    }

    const project = await Project.create({
      title,
      description,
      image: req.file ? `/uploads/${req.file.filename}` : '/uploads/default-project.png',
      technologies: techArray,
      liveLink,
      githubLink,
      category,
      featured: featured === 'true' || featured === true,
      createdBy: req.user._id,
    });

    res.status(201).json(project);
  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update project
// @route   PUT /api/projects/:id
// @access  Private/Admin
const updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (project) {
      project.title = req.body.title || project.title;
      project.description = req.body.description || project.description;
      project.liveLink = req.body.liveLink || project.liveLink;
      project.githubLink = req.body.githubLink || project.githubLink;
      project.category = req.body.category || project.category;
      
      // Handle technologies update
      if (req.body.technologies) {
        if (typeof req.body.technologies === 'string') {
          project.technologies = req.body.technologies.split(',').map(tech => tech.trim());
        } else if (Array.isArray(req.body.technologies)) {
          project.technologies = req.body.technologies;
        }
      }

      // Handle featured field
      if (req.body.featured !== undefined) {
        project.featured = req.body.featured === 'true' || req.body.featured === true;
      }
      
      // Handle image upload
      if (req.file) {
        project.image = `/uploads/${req.file.filename}`;
      }

      const updatedProject = await project.save();
      res.json(updatedProject);
    } else {
      res.status(404).json({ message: 'Project not found' });
    }
  } catch (error) {
    console.error('Update project error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete project
// @route   DELETE /api/projects/:id
// @access  Private/Admin
const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (project) {
      await project.deleteOne();
      res.json({ message: 'Project removed successfully' });
    } else {
      res.status(404).json({ message: 'Project not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get projects by category
// @route   GET /api/projects/category/:category
// @access  Public
const getProjectsByCategory = async (req, res) => {
  try {
    const projects = await Project.find({ category: req.params.category })
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProjects,
  getFeaturedProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  getProjectsByCategory,
};