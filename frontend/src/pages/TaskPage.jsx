    import { useState, useEffect } from 'react';
    import axios from 'axios';

    const API_URL = 'http://localhost:5001/api/tasks';

    const TaskPage = () => {
    const [tasks, setTasks] = useState([]);
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [editingTaskId, setEditingTaskId] = useState(null);
    const [editTaskTitle, setEditTaskTitle] = useState('');

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
        const response = await axios.get(API_URL);
        setTasks(response.data);
        } catch (error) {
        console.error("Error fetching tasks:", error);
        }
    };

    const addTask = async (e) => {
        e.preventDefault();
        if (!newTaskTitle) return;
        try {
        const response = await axios.post(API_URL, { title: newTaskTitle });
        setTasks([...tasks, response.data]);
        setNewTaskTitle('');
        } catch (error) {
        console.error("Error adding task:", error);
        }
    };

    const toggleComplete = async (id, currentStatus) => {
        try {
        const response = await axios.put(`${API_URL}/${id}`, { completed: !currentStatus });
        setTasks(tasks.map(task => task._id === id ? response.data : task));
        } catch (error) {
        console.error("Error updating task status:", error);
        }
    };

    const startEditing = (task) => {
        setEditingTaskId(task._id);
        setEditTaskTitle(task.title);
    };

    const saveEditedTask = async (id) => {
        if (editTaskTitle.length < 3) {
        alert("Task title must be at least 3 characters long.");
        return;
        }
        try {
        const response = await axios.put(`${API_URL}/${id}`, { title: editTaskTitle });
        setTasks(tasks.map(task => task._id === id ? response.data : task));
        setEditingTaskId(null);
        } catch (error) {
        console.error("Error saving edited task:", error);
        }
    };

    const deleteTask = async (id) => {
        try {
        await axios.delete(`${API_URL}/${id}`);
        setTasks(tasks.filter(task => task._id !== id));
        } catch (error) {
        console.error("Error deleting task:", error);
        }
    };

    return (
        <div className="max-w-xl mx-auto my-10 p-8 font-sans bg-gray-50 text-gray-800 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Task Manager</h1>
        
        <form onSubmit={addTask} className="flex mb-8">
            <input 
            type="text" 
            placeholder="Add a new task..." 
            value={newTaskTitle} 
            onChange={(e) => setNewTaskTitle(e.target.value)} 
            className="flex-grow p-3 mr-3 border border-gray-300 rounded text-base bg-white focus:outline-none focus:border-blue-500"
            />
            <button type="submit" className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded transition-colors">
            Add
            </button>
        </form>

        <ul className="list-none p-0">
            {tasks.map(task => (
            <li key={task._id} className="flex items-center mb-3 p-4 bg-white border border-gray-200 rounded-md shadow-sm">
                {editingTaskId === task._id ? (
                <input 
                    type="text" 
                    value={editTaskTitle} 
                    onChange={(e) => setEditTaskTitle(e.target.value)} 
                    className="flex-grow p-2 mr-3 border border-blue-300 rounded"
                    autoFocus
                />
                ) : (
                <span 
                    onClick={() => toggleComplete(task._id, task.completed)} 
                    className={`flex-grow cursor-pointer ${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}
                >
                    {task.title}
                </span>
                )}

                {editingTaskId === task._id ? (
                <>
                    <button onClick={() => saveEditedTask(task._id)} className="px-3 py-2 bg-green-600 text-white rounded font-bold">Save</button>
                    <button onClick={() => setEditingTaskId(null)} className="ml-2 px-3 py-2 bg-gray-500 text-white rounded font-bold">Cancel</button>
                </>
                ) : (
                <>
                    <button onClick={() => startEditing(task)} className="px-3 py-2 bg-yellow-400 text-gray-900 rounded font-bold">Edit</button>
                    <button onClick={() => deleteTask(task._id)} className="ml-2 px-3 py-2 bg-red-600 text-white rounded font-bold">Delete</button>
                </>
                )}
            </li>
            ))}
        </ul>
        </div>
    );
    };

    export default TaskPage;