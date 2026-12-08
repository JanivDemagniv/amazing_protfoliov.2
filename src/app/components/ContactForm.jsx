"use client"

import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import styles from './styles/ContactForm.module.css'


const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const [status, setStatus] = useState('idle');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');

        emailjs
            .send(
                'service_twx5cn4',
                'template_wws8zj8',
                formData,
                'usGRyKGZ-Mvp4KE9S'
            )
            .then(
                () => {
                    setStatus('sent');
                    setFormData({ name: '', email: '', message: '' });
                },
                (error) => {
                    console.error('Error:', error?.text || error);
                    setStatus('error');
                }
            );
    };

    return (
        <form onSubmit={handleSubmit} className={styles.form}>
            <label htmlFor="name">Name:</label>
            <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
            />
            <label htmlFor="email">Email:</label>
            <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
            />
            <label htmlFor="message">Message:</label>
            <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required

            />
            <button className={styles.submit} type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
            {status === 'sent' ? <p className={styles.success} role="status">Thanks! Your message was sent, I&apos;ll get back to you soon.</p> : null}
            {status === 'error' ? <p className={styles.error} role="alert">Something went wrong. Please try again, or reach me on LinkedIn.</p> : null}
        </form>
    );
};

export default ContactForm;
