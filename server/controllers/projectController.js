import Project from '../models/Project.js';
import Task from '../models/Task.js';

// Create a new project
// POST /api/projects (Admin only)
const createProject = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    const project = new Project({
      name,
      description,
      createdBy: req.user._id,
    });

    const createdProject = await project.save();
    res.status(201).json(createdProject);
  } catch (error) {
    next(error);
  }
};

// Fetch all projects from DB
// GET /api/projects
const getProjects = async (req, res, next) => {
  try {
    const projects = await Project.find({}).populate('createdBy', 'name email');
    res.json(projects);
  } catch (error) {
    next(error);
  }
};

// Get single project by ID
// GET /api/projects/:id
const getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id).populate('createdBy', 'name email');

    if (project) {
      res.json(project);
    } else {
      res.status(404);
      throw new Error('Project not found');
    }
  } catch (error) {
    next(error);
  }
};

// Update an existing project
// PUT /api/projects/:id (Admin only)
const updateProject = async (req, res, next) => {
  try {
    const { name, description, status } = req.body;

    const project = await Project.findById(req.params.id);

    if (project) {
      project.name = name || project.name;
      project.description = description || project.description;
      project.status = status || project.status;

      const updatedProject = await project.save();
      res.json(updatedProject);
    } else {
      res.status(404);
      throw new Error('Project not found');
    }
  } catch (error) {
    next(error);
  }
};

// Delete a project and all its tasks
// DELETE /api/projects/:id (Admin only)
const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (project) {
      // Cascading delete: remove all tasks associated with this project
      await Task.deleteMany({ project: project._id });
      await project.deleteOne();
      res.json({ message: 'Project removed' });
    } else {
      res.status(404);
      throw new Error('Project not found');
    }
  } catch (error) {
    next(error);
  }
};

export { createProject, getProjects, getProjectById, updateProject, deleteProject };
