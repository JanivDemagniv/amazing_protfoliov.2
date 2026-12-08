import React from 'react';
import styles from './styles/Work.module.css';
import work from '../data/work';

export default function Work() {
    return (
        <div className={styles.container}>
            {work.map((job) => (
                <div className={styles.card} key={job.company}>
                    <div className={styles.cardHeader}>
                        <div>
                            <h3>{job.role}</h3>
                            <h4>{job.company}</h4>
                        </div>
                        <span className={styles.date}>{job.date}</span>
                    </div>
                    <p className={styles.summary}>{job.summary}</p>
                    <ul className={styles.items}>
                        {job.items.map((item) => (
                            <li key={item.name}>
                                <strong>{item.name}: </strong>
                                {item.text}
                                {item.link ? (
                                    <a href={item.link} target="_blank" rel="noopener noreferrer" className={styles.link}> Live site &#8599;</a>
                                ) : null}
                            </li>
                        ))}
                    </ul>
                    <div className={styles.stack}>
                        {job.stack.map((tech) => (
                            <span key={tech} className={styles.tag}>{tech}</span>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
