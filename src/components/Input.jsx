import React from 'react';

export default function Input({ label, error, ...props }) {
    return (
        <div className="flex flex-col gap-2 mb-4">
            {label && <label className="text-sm font-medium text-muted">{label}</label>}
            <input
                className="glass-input"
                {...props}
            />
            {error && <span className="text-red-400 text-xs">{error}</span>}
        </div>
    );
}
