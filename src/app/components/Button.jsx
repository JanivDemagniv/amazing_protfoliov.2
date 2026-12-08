'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './styles/Button.module.css'

const Button = ({ label, to, color, download = false }) => {
    const [ripples, setRipples] = useState([]);
    const isExternal = /^https?:\/\//.test(to);

    const handleClick = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 4;
        const y = e.clientY - rect.top - size / 4;
        const id = Date.now();

        setRipples((prev) => [...prev, { x, y, id }]);
        setTimeout(() => {
            setRipples((prev) => prev.filter((ripple) => ripple.id !== id));
        }, 600);
    };

    return (
        <Link
            href={to}
            className={styles.button}
            onClick={handleClick}
            {...(download ? { download: true } : {})}
            {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
            <span className={styles.label} style={color ? { color } : undefined}>{label}</span>
            {ripples.map((ripple) => (
                <span
                    key={ripple.id}
                    className={styles.ripple}
                    style={{
                        left: `${ripple.x}px`,
                        top: `${ripple.y}px`,
                        width: '50px',
                        height: '50px',
                    }}
                />
            ))}
        </Link>
    );
};

export default Button;
