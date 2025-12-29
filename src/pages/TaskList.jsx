import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import Card from '../components/Card';
import { Link } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';

export default function TaskList() {
    const { tasks } = useTasks();
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');

    const filteredTasks = tasks.filter(task => {
        const matchesFilter = filter === 'all' || task.status === filter;
        const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase()) ||
            task.description.toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">All Tasks</h2>
                <div className="flex gap-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={16} />
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            className="glass-input pl-10 w-64"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>
                    <div className="relative">
                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={16} />
                        <select
                            className="glass-input pl-10 w-40 appearance-none cursor-pointer"
                            value={filter}
                            onChange={e => setFilter(e.target.value)}
                        >
                            <option value="all">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="grid gap-4">
                {filteredTasks.map(task => (
                    <Link key={task.id} to={`/tasks/${task.id}`}>
                        <Card className="hover:bg-slate-50 transition-colors group">
                            <div className="flex justify-between items-center">
                                <div className="flex-1">
                                    <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{task.title}</h3>
                                    <p className="text-muted text-sm mt-1 line-clamp-2">{task.description}</p>
                                </div>
                                <div className="flex items-center gap-4 ml-4">
                                    <span className={`text-xs px-2 py-1 rounded border ${task.priority === 'high' ? 'border-red-500/30 text-red-500' :
                                        task.priority === 'medium' ? 'border-blue-500/30 text-blue-500' :
                                            'border-green-500/30 text-green-500'
                                        }`}>
                                        {task.priority}
                                    </span>
                                    <span className={`w-3 h-3 rounded-full ${task.status === 'completed' ? 'bg-green-500' :
                                        task.status === 'in-progress' ? 'bg-blue-500' : 'bg-yellow-500'
                                        }`} />
                                </div>
                            </div>
                        </Card>
                    </Link>
                ))}
                {filteredTasks.length === 0 && (
                    <div className="text-center py-12 text-muted">
                        No tasks found matching your criteria.
                    </div>
                )}
            </div>
        </div>
    );
}
