"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import styles from './styles/Burger.module.css'

const links = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/projects', label: 'Projects' },
    { href: '/gamecenter', label: 'Game Center' },
    { href: '/contact', label: 'Contact' },
]

export default function MobileMenu() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className={styles.container}>
            <button
                type="button"
                className={styles.burgerIcon}
                onClick={() => setIsOpen((open) => !open)}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
            >
                <span />
                <span />
                <span />
            </button>
            <nav className={`${styles.menu} ${isOpen ? styles.open : ''}`}>
                {links.map((link) => (
                    <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)}>
                        {link.label}
                    </Link>
                ))}
            </nav>
        </div>
    )
}
