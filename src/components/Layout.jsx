import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Plus, List, Settings, LogOut } from 'lucide-react';
import Card from './Card';

export default function Layout({ children }) {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <div className="flex min-h-screen relative overflow-hidden bg-white text-slate-900">
            {/* Floating Sidebar */}
            <aside className="w-64 fixed h-screen top-0 left-0 z-50 flex flex-col border-r border-slate-100 bg-surface">
                <div className="flex flex-col h-full p-4 relative overflow-hidden">

                    <div className="mb-8 px-2 flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-lg">
                            T
                        </div>
                        <h1 className="text-xl font-bold tracking-tight text-slate-900">
                            TaskMaster
                        </h1>
                    </div>

                    <nav className="flex-1 space-y-1 relative z-10">
                        <NavItem to="/" icon={<LayoutDashboard size={20} />} label="Dashboard" active={isActive('/')} />
                        <NavItem to="/tasks" icon={<List size={20} />} label="All Tasks" active={isActive('/tasks')} />
                        <NavItem to="/create" icon={<Plus size={20} />} label="New Task" active={isActive('/create')} />
                    </nav>

                    <div className="mt-auto pt-6 border-t border-slate-200 relative z-10">
                        <div className="p-3 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer group flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">
                                MI
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="font-medium truncate text-sm text-slate-700">Mohmad Ishaq</p>
                                <p className="text-xs text-muted truncate">Pro Workspace</p>
                            </div>
                            <LogOut size={16} className="text-muted group-hover:text-red-500 transition-colors" />
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 ml-64 p-8 min-h-screen bg-background">
                <div className="max-w-6xl mx-auto animate-slide-up">
                    {children}
                </div>
            </main>
        </div>
    );
}

function NavItem({ to, icon, label, active }) {
    return (
        <Link
            to={to}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group relative ${active
                ? 'bg-primary/10 text-primary font-medium'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                }`}
        >
            <span className={`relative z-10 transition-transform duration-300 ${active ? 'scale-100' : 'group-hover:scale-105'}`}>
                {icon}
            </span>
            <span className="relative z-10">{label}</span>
        </Link>
    );
}
