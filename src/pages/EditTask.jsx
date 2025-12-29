import React, { useState, useEffect } from 'react';
import { useTasks } from '../context/TaskContext';
import { useNavigate, useParams } from 'react-router-dom';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { Save, ArrowLeft, Trash2 } from 'lucide-react';

export default function EditTask() {
    const { getTask, updateTask, deleteTask } = useTasks();
    const navigate = useNavigate();
    const { id } = useParams();

    const [formData, setFormData] = useState(null);

    useEffect(() => {
        const task = getTask(id);
        if (!task) {
            navigate('/tasks');
            return;
        }
        setFormData(task);
    }, [id, getTask, navigate]);

    const handleSubmit = (e) => {
        e.preventDefault();
        updateTask(id, formData);
        navigate(`/tasks/${id}`);
    };

    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            deleteTask(id);
            navigate('/tasks');
        }
    };

    if (!formData) return null;

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="icon" onClick={() => navigate(-1)}>
                        <ArrowLeft size={20} />
                    </Button>
                    <h2 className="text-2xl font-bold">Edit Task</h2>
                </div>
                <Button variant="icon" className="text-red-400 hover:bg-red-500/10" onClick={handleDelete}>
                    <Trash2 size={20} />
                </Button>
            </div>

            <Card>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Task Title"
                        value={formData.title}
                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                        required
                    />

                    <div className="flex flex-col gap-2 mb-4">
                        <label className="text-sm font-medium text-muted">Description</label>
                        <textarea
                            className="glass-input min-h-[120px]"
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
                            <label className="text-sm font-medium text-muted">Status</label>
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
                            Save Changes
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
