import React, { useRef, useState } from 'react';

export default function Card({ children, className = '', hoverEffect = false, spotlight = true }) {
    const divRef = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    const handleMouseMove = (e) => {
        if (!divRef.current || !spotlight) return;

        const div = divRef.current;
        const rect = div.getBoundingClientRect();

        setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    const handleMouseEnter = () => {
        setOpacity(1);
    };

    const handleMouseLeave = () => {
        setOpacity(0);
    };

    return (
        <div
            className={`glass-panel relative overflow-hidden transition-all duration-300 ${hoverEffect ? 'hover:translate-y-[-2px] hover:shadow-lg' : ''
                } ${className}`}
        >
            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
}
