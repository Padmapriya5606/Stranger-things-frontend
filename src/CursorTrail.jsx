import React, { useEffect, useState } from 'react';

const CursorTrail = () => {
    const [coords, setCoords] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setCoords({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '30px',
                height: '30px',
                borderRadius: '50%',
                backgroundColor: 'rgba(231, 29, 54, 0.6)',
                boxShadow: '0 0 20px 10px rgba(231, 29, 54, 0.4)',
                transform: `translate(${coords.x - 15}px, ${coords.y - 15}px)`,
                pointerEvents: 'none',
                zIndex: 9999,
                mixBlendMode: 'screen',
                transition: 'transform 0.05s linear', // smooth lag/trail
            }}
        />
    );
};

export default CursorTrail;
