import Task from '../models/Task.js';

export const createTask = async (req, res, next) => {
    try {
        
        const payload = req.body;
        if(req.user.role !== 'admin') {
            payload.user = req.user._id;
        }else{
            if(!payload.user) payload.user = req.user._id;
        }

        const task = await Task.create(payload);
        res.status(201).json(task);

    } catch (err) {
        next(err);
    }
};

export const getAllTasks = async (req, res, next) => {
    try {
        const filter = req.user.role === 'admin' ? {} : { user: req.user._id };
        
        const tasks = await Task.find(filter).populate('user', 'name email');
        res.status(200).json(tasks);

    } catch (err) {
        next(err);
    }
}

export const getTaskById = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) {
            const err = new Error('Task not found');
            err.status = 404;
            throw err;
        } 
        res.status(200).json(task);

    } catch (err) {
        next(err);
    }
}


export const updateTask = async (req, res, next) => {
  try {
    const updates = { ...req.body };
    if (req.user.role !== "admin") {
      delete updates.userId;
    }
    const updatedTask = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true,
    });
    if (!updatedTask) {
      const err = new Error("Task not found");
      err.status = 404;
      throw err;
    }
    res.json(updatedTask);
  } catch (error) {
    next(error);
  }
};


export const deleteTask = async (req, res, next) => {
    try {
        const deletetask = await Task.findByIdAndDelete(req.params.id);
        if (!deletetask) {
            const err = new Error('Task not found');
            err.status = 404;
            throw err;
        } 
        res.status(200).json(deletetask);
    } catch (err) {
        next(err);
    }
}
