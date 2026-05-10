import Task from '../models/Task.js';
import Project from '../models/Project.js';

// Create a new task and link to project
// POST /api/tasks (Admin only)
const createTask = async (req, res, next) => {
  try {
    const { title, description, project, assignedTo, dueDate, priority } = req.body;

    const projectExists = await Project.findById(project);

    if (!projectExists) {
      res.status(404);
      throw new Error('Project not found');
    }

    const task = new Task({
      title,
      description,
      project,
      assignedTo,
      dueDate,
      priority,
    });

    const createdTask = await task.save();
    res.status(201).json(createdTask);
  } catch (error) {
    next(error);
  }
};

// Fetch tasks (Filtered by user role or project query)
// GET /api/tasks
const getTasks = async (req, res, next) => {
  try {
    let query = {};

    // If not admin, only show their own tasks
    if (req.user.role !== 'admin') {
      query.assignedTo = req.user._id;
    }

    // Filter by project if provided in query string
    if (req.query.projectId) {
      query.project = req.query.projectId;
    }

    const tasks = await Task.find(query)
      .populate('project', 'name status')
      .populate('assignedTo', 'name email');

    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

// Update task details or status
// PUT /api/tasks/:id
const updateTask = async (req, res, next) => {
  try {
    const { status, title, description, priority, dueDate } = req.body;

    const task = await Task.findById(req.params.id);

    if (task) {
      // Employees can only update status. Admins can update anything.
      if (req.user.role !== 'admin') {
         if (task.assignedTo.toString() !== req.user._id.toString()) {
             res.status(403);
             throw new Error('Not authorized to update this task');
         }
         task.status = status || task.status;
      } else {
         task.title = title || task.title;
         task.description = description || task.description;
         task.status = status || task.status;
         task.priority = priority || task.priority;
         task.dueDate = dueDate || task.dueDate;
      }

      const updatedTask = await task.save();
      res.json(updatedTask);
    } else {
      res.status(404);
      throw new Error('Task not found');
    }
  } catch (error) {
    next(error);
  }
};

// Delete task by ID
// DELETE /api/tasks/:id (Admin only)
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (task) {
      await task.deleteOne();
      res.json({ message: 'Task removed' });
    } else {
      res.status(404);
      throw new Error('Task not found');
    }
  } catch (error) {
    next(error);
  }
};

export { createTask, getTasks, updateTask, deleteTask };
