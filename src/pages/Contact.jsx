import { useEffect } from 'react';
import ContactForm from '../components/ui/ContactForm';

const Contact = () => {
    useEffect(() => {
        document.title = 'Contact | Together Resorts';
    }, []);

    return (
        <main>
            {/* Hero Section */}
            <section className="contact-hero">
                <div className="container">
                    <span className="section-subtitle">Plan Your Group Getaway</span>
                    <h1 className="section-title">Get In Touch</h1>
                </div>
            </section>

            {/* Contact Content */}
            <section className="section contact-content">
                <div className="container">
                    <div className="contact-grid">
                        <div className="contact-form-wrapper">
                            <ContactForm />
                        </div>
                        <div className="contact-info-wrapper">
                            <div className="glass contact-info-card">
                                <h3>Contact Information</h3>
                                <p>We're here to help you plan the perfect stay for your group.</p>

                                <div className="contact-info-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                                    <span>information@togetherresorts.com</span>
                                </div>

                                <div className="contact-info-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                    <span>855-585-2121</span>
                                </div>

                                <div className="contact-info-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                    <span>Myrtle Beach, SC</span>
                                </div>

                                <div className="contact-info-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                                    <span>
                                        Mon-Fri: 9am-6pm EST<br />
                                        Sat: 10am-4pm EST
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Contact;
