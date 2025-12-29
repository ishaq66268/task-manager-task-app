import React from 'react';
import { useTasks } from '../context/TaskContext';
import Card from '../components/Card';
import { CheckCircle, Clock, AlertCircle, Calendar, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
    const { tasks } = useTasks();

    const stats = {
        total: tasks.length,
        completed: tasks.filter(t => t.status === 'completed').length,
        pending: tasks.filter(t => t.status === 'pending').length,
        highPriority: tasks.filter(t => t.priority === 'high').length,
    };

    const recentTasks = tasks.slice(0, 3);

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end animate-slide-up">
                <div>
                    <h2 className="text-4xl font-bold text-slate-900">
                        Good Evening, Mohmad
                    </h2>
                    <p className="text-muted mt-2 text-lg">Here's what's happening with your projects today.</p>
                </div>
                <Link to="/create" className="btn-primary px-6 py-3 rounded-lg bg-primary text-white hover:bg-rose-700 shadow-md shadow-rose-500/20 transition-all flex items-center gap-2">
                    <Plus size={20} /> New Task
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard
                    title="Total Tasks"
                    value={stats.total}
                    icon={<Clock className="text-indigo-400" size={24} />}
                    trend="+12%"
                    delay="stagger-1"
                />
                <StatCard
                    title="Completed"
                    value={stats.completed}
                    icon={<CheckCircle className="text-green-400" size={24} />}
                    trend="+5%"
                    delay="stagger-2"
                />
                <StatCard
                    title="In Progress"
                    value={stats.pending}
                    icon={<Calendar className="text-blue-400" size={24} />}
                    trend="Active"
                    delay="stagger-3"
                />
                <StatCard
                    title="High Priority"
                    value={stats.highPriority}
                    icon={<AlertCircle className="text-orange-400" size={24} />}
                    trend="Action"
                    delay="stagger-3"
                />
            </div>

            <div className="mt-12 animate-slide-up" style={{ animationDelay: '400ms' }}>
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-semibold text-slate-900">Recent Tasks</h3>
                    <Link to="/tasks" className="text-primary hover:text-rose-700 text-sm font-medium">View All &rarr;</Link>
                </div>

                <div className="grid gap-4">
                    {recentTasks.map((task, index) => (
                        <Link key={task.id} to={`/tasks/${task.id}`}>
                            <Card className={`hover:bg-slate-50 transition-all cursor-pointer group border border-slate-100 hover:border-slate-200 animate-slide-up stagger-${index + 1}`} hoverEffect={true}>
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center gap-5">
                                        <div className={`w-1.5 h-12 rounded-full ${task.priority === 'high' ? 'bg-gradient-to-b from-orange-500 to-red-500' :
                                            task.priority === 'medium' ? 'bg-gradient-to-b from-blue-400 to-blue-600' : 'bg-gradient-to-b from-green-400 to-green-600'
                                            }`} />
                                        <div>
                                            <h4 className="font-semibold text-lg group-hover:text-primary transition-colors">{task.title}</h4>
                                            <p className="text-sm text-muted line-clamp-1 mt-0.5">{task.description}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <span className="text-sm text-muted">{new Date(task.createdAt).toLocaleDateString()}</span>
                                        <span className={`px-4 py-1.5 rounded-full text-xs font-semibold border ${task.status === 'completed'
                                            ? 'bg-green-500/10 border-green-500/20 text-green-400'
                                            : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                                            }`}>
                                            {task.status.replace('-', ' ')}
                                        </span>
                                    </div>
                                </div>
                            </Card>
                        </Link>
                    ))}
                    {recentTasks.length === 0 && (
                        <div className="text-center py-16 text-muted glass-panel border-dashed border-2 border-white/10">
                            <p className="text-lg">No tasks found.</p>
                            <p className="text-sm opacity-60">Create one to get started on your journey!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function StatCard({ title, value, icon, trend, delay }) {
    return (
        <div className={`animate-slide-up ${delay}`}>
            <Card className="relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity scale-150 transform group-hover:rotate-12 transition-transform duration-500 text-primary">
                    {icon}
                </div>
                <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-primary">{icon}</div>
                    <span className="text-xs font-semibold bg-slate-50 border border-slate-100 px-2 py-1 rounded-lg text-slate-600">
                        {trend}
                    </span>
                </div>
                <div className="text-4xl font-bold mb-1 tracking-tight text-slate-900">{value}</div>
                <div className="text-sm text-muted font-medium">{title}</div>
            </Card>
        </div>
    );
}
