import Task from '../models/task.model.js';

const createTask = async (taskData) => {
    return await Task.create(taskData);
    };

const getAllTasks = async () => {
    return await Task.find().sort({ createdAt: -1 });
    };

const updateTaskById = async (taskId, updateData) => {
    return await Task.findByIdAndUpdate(taskId, updateData, { new: true });
    };

const deleteTaskById = async (taskId) => {
    return await Task.findByIdAndDelete(taskId);
    };

export { createTask, getAllTasks, updateTaskById, deleteTaskById };