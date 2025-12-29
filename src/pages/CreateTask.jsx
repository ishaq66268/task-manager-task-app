import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { Save, ArrowLeft } from 'lucide-react';

export default function CreateTask() {
    const { addTask } = useTasks();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priority: 'medium',
        status: 'pending'
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        addTask(formData);
        navigate('/tasks');
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex items-center gap-4">
                <Button variant="icon" onClick={() => navigate(-1)}>
                    <ArrowLeft size={20} />
                </Button>
                <h2 className="text-2xl font-bold">Create New Task</h2>
            </div>

            <Card>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Task Title"
                        placeholder="e.g., Redesign Homepage"
                        value={formData.title}
                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                        required
                    />

                    <div className="flex flex-col gap-2 mb-4">
                        <label className="text-sm font-medium text-muted">Description</label>
                        <textarea
                            className="glass-input min-h-[120px]"
                            placeholder="Add details about the task..."
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-2 mb-4">
                            <label className="text-sm font-medium text-muted">Priority</label>
                            <select
                                className="glass-input appearance-none"
                                value={formData.priority}
                                onChange={e => setFormData({ ...formData, priority: e.target.value })}
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>

                        <div className="flex flex-col gap-2 mb-4">
                            <label className="text-sm font-medium text-muted">Initial Status</label>
                            <select
                                className="glass-input appearance-none"
                                value={formData.status}
                                onChange={e => setFormData({ ...formData, status: e.target.value })}
                            >
                                <option value="pending">Pending</option>
                                <option value="in-progress">In Progress</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>
                    </div>

                    <div className="pt-4 flex justify-end gap-3">
                        <Button type="button" variant="icon" onClick={() => navigate(-1)} className="text-sm">
                            Cancel
                        </Button>
                        <Button type="submit">
                            <Save size={18} />
                            Create Task
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
