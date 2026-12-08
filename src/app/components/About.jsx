import React from 'react'
import styles from './styles/About.module.css'
import Button from './Button'


export default function About() {
    return (
        <div className={styles.aboutAll}>
            <div className={styles.aboutHeader}>
                <div className={styles.header}>
                    <h2>Yaniv Romem</h2>
                    <h5>About me</h5>
                </div>
                <div className={styles.imgHeader}>
                    <img src="./protfolioPic.jpg" alt="Profile Picture" />
                </div>
            </div>
            <p>
                Hi, I'm Yaniv, a Full Stack Developer based in Ramat Gan.
                <br />
                <br />
                I build production features with React, TypeScript and Node.js (NestJS). At WeDev I developed custom Shopify apps and commerce logic for brands like LEGO Israel and Bath &amp; Body Works, taking features from client requirements all the way to production.
                <br />
                <br />
                Before moving into development, I spent 6+ years in technical support, the last 1.5 as a Team Lead at Voicenter, where I also built n8n integrations with clients&apos; systems such as Salesforce. That background made me the developer who reads the logs, understands the user and owns the problem until it&apos;s solved.
                <br />
                <br />
                I work AI-first: Claude Code and Cursor are part of my daily workflow, guided by coding-standards and code-review skills I wrote, and I review every line before it ships.
                <br />
                <br />
                Music is still my love: I write and record my own songs.
            </p>
            <Button to="./YanivRomem_Cv.pdf" download={true} label="Download my CV" />
        </div>
    )
}
