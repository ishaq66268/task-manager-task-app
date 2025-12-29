import React, { useEffect, useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { useNavigate, useParams, Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import { ArrowLeft, Calendar, Edit2, CheckCircle, Clock, AlertCircle } from 'lucide-react';

export default function TaskDetails() {
    const { getTask } = useTasks();
    const navigate = useNavigate();
    const { id } = useParams();
    const [task, setTask] = useState(null);

    useEffect(() => {
        const foundTask = getTask(id);
        if (!foundTask) {
            navigate('/tasks');
            return;
        }
        setTask(foundTask);
    }, [id, getTask, navigate]);

    if (!task) return null;

    const getPriorityColor = (p) => {
        switch (p) {
            case 'high': return 'text-orange-400';
            case 'medium': return 'text-blue-400';
            default: return 'text-green-400';
        }
    };

    const getStatusColor = (s) => {
        switch (s) {
            case 'completed': return 'text-green-400 bg-green-400/10 border-green-400/20';
            case 'in-progress': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
            default: return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <Button variant="icon" onClick={() => navigate('/tasks')}>
                    <ArrowLeft size={20} />
                    <span className="ml-2">Back to Tasks</span>
                </Button>
                <Link to={`/edit/${task.id}`}>
                    <Button>
                        <Edit2 size={16} />
                        Edit Task
                    </Button>
                </Link>
            </div>

            <Card className="min-h-[400px]">
                <div className="flex items-start justify-between mb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(task.status)}`}>
                                {task.status}
                            </span>
                            <span className={`flex items-center gap-1 text-sm font-medium ${getPriorityColor(task.priority)}`}>
                                <AlertCircle size={14} />
                                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
                            </span>
                        </div>
                        <h1 className="text-3xl font-bold">{task.title}</h1>
                    </div>
                    <div className="text-right text-sm text-muted">
                        <div className="flex items-center gap-2 justify-end mb-1">
                            <Calendar size={14} />
                            <span>Created {new Date(task.createdAt).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2 justify-end">
                            <Clock size={14} />
                            <span>{new Date(task.createdAt).toLocaleTimeString()}</span>
                        </div>
                    </div>
                </div>

                <div className="prose prose-slate max-w-none">
                    <p className="text-lg text-slate-700 whitespace-pre-wrap leading-relaxed">
                        {task.description}
                    </p>
                </div>
            </Card>
        </div>
    );
}
