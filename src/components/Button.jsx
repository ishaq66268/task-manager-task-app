import React from 'react';

export default function Button({ children, onClick, variant = 'primary', className = '', ...props }) {

    const base = "relative px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 group overflow-hidden";

    const variants = {
        primary: "bg-primary text-white hover:bg-rose-700 shadow-md shadow-rose-500/20",
        secondary: "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50",
        icon: "p-2 bg-transparent hover:bg-slate-100 text-slate-400 hover:text-slate-900 rounded-lg aspect-square"
    };

    const style = variant === 'icon'
        ? "p-2 bg-transparent hover:bg-slate-100 text-slate-400 hover:text-slate-900 rounded-lg transition-colors aspect-square flex items-center justify-center"
        : `${base} ${variants[variant] || variants.primary}`;

    return (
        <button
            className={`${style} ${className}`}
            onClick={onClick}
            {...props}
        >
            <span className="relative z-10 flex items-center gap-2">{children}</span>
        </button>
    );
}
