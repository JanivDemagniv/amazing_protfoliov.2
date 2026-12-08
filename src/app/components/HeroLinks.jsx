import React from 'react';
import styles from './styles/HeroLinks.module.css';

const links = [
    { label: 'Download CV', href: '/YanivRomem_Cv.pdf', download: true },
    { label: 'GitHub', href: 'https://github.com/JanivDemagniv', external: true },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yaniv-romem/', external: true },
    { label: 'Contact', href: '/contact' }
];

export default function HeroLinks() {
    return (
        <div className={styles.row}>
            {links.map((link) => (
                <a
                    key={link.label}
                    href={link.href}
                    className={styles.link}
                    {...(link.download ? { download: true } : {})}
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                    {link.label}
                </a>
            ))}
        </div>
    );
}
