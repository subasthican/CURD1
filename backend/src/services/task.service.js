import Task from '../models/task.model.js';
import { PEROEITY_MAP } from '../config/constants.js';

const createTask = async (taskData) => {
    return await Task.create(taskData);
    };

const getAllTasks = async () => {
    const Task = await Task.find();

    return Task.sort((a,b)=>{
        const priortyDiff = PEROEITY_MAP[a.perority] - PEROEITY_MAP[b.perority];
        if(priortyDiff!==0)
        {
            return priortyDiff;
        }
    return new date(a.createdAt) - new date(createdAt);

    })
    
    
    };

const updateTaskById = async (taskId, updateData) => {
    return await Task.findByIdAndUpdate(taskId, updateData, { new: true });
    };

const deleteTaskById = async (taskId) => {
    return await Task.findByIdAndDelete(taskId);
    };

export { createTask, getAllTasks, updateTaskById, deleteTaskById };