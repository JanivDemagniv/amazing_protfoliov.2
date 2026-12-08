import React from 'react';
import styles from './styles/Timeline.module.css'
import Button from './Button';
import Technolgy from './Technolgy';

export default function Timeline({ events }) {
    return (
        <div className={styles.container}>
            <div className={styles.timeline}>
                <div className={styles.line}></div>
                {events.map((event, index) => (
                    <div
                        className={`${styles.timelineItem} ${index % 2 === 0 ? styles.left : styles.right
                            }`}
                        key={index}
                    >
                        <div className={styles.timelineContent}>
                            <h3>{event.title}</h3>
                            <p className={styles.date}>{event.date}</p>
                            <p>{event.description}</p>
                            <div>
                                <Technolgy skills={event.skills} />
                            </div>
                            <img src={event.imgUrl} alt={event.title} />
                            <Button label='GitHub' to={event.githubLink} />
                            {event.liveLink ? <Button label='Live Demo' to={event.liveLink} /> : null}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
