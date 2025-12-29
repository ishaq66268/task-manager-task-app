import React, { createContext, useContext, useState, useEffect } from 'react';
// Removed uuid import

const TaskContext = createContext();

export function useTasks() {
    return useContext(TaskContext);
}

export function TaskProvider({ children }) {
    const [tasks, setTasks] = useState(() => {
        try {
            const saved = localStorage.getItem('tasks');
            return saved ? JSON.parse(saved) : [
                {
                    id: '1',
                    title: 'Project Kickoff',
                    description: 'Initial meeting with the team to discuss requirements.',
                    status: 'completed',
                    priority: 'high',
                    createdAt: new Date().toISOString()
                },
                {
                    id: '2',
                    title: 'Design System',
                    description: 'Create variable tokens and basic components.',
                    status: 'in-progress',
                    priority: 'high',
                    createdAt: new Date().toISOString()
                }
            ];
        } catch (error) {
            console.error('Failed to load tasks:', error);
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (task) => {
        const id = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString();
        setTasks(prev => [{ ...task, id, createdAt: new Date().toISOString(), status: 'pending' }, ...prev]);
    };

    const updateTask = (id, updatedTask) => {
        setTasks(prev => prev.map(task => task.id === id ? { ...task, ...updatedTask } : task));
    };

    const deleteTask = (id) => {
        setTasks(prev => prev.filter(task => task.id !== id));
    };

    const getTask = (id) => tasks.find(task => task.id === id);

    return (
        <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask, getTask }}>
            {children}
        </TaskContext.Provider>
    );
}
