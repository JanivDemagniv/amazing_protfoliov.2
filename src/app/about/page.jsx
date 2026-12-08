import React from 'react'
import styles from '../page.module.css'
import Title from '../components/Title'
import About from '../components/About'

export default function page() {
    return (
        <div className={styles.main}>
            <Title
                title='About Me'
                subtitle='A little more about me'
                src='./mypic.jpg'
                alt='profilepic'
            />
            <About />
        </div>
    )
}
