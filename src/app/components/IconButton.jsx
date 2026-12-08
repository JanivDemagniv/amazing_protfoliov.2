import React from 'react';
import Link from 'next/link';
import styles from './styles/IconButton.module.css'

const IconButton = ({ to, icon, alt }) => {
    const isExternal = /^https?:\/\//.test(to);

    return (
        <Link
            href={to}
            className={styles.iconbutton}
            aria-label={alt}
            {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
            <img className={styles.img} src={icon} alt="" />
        </Link>
    );
};

export default IconButton;
