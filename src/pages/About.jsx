import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const About = () => {
    useEffect(() => {
        document.title = 'About Us | Together Resorts';
    }, []);

    return (
        <main>
            {/* Hero Section */}
            <section className="about-hero">
                <div className="container">
                    <span className="section-subtitle">Our Story</span>
                    <h1 className="section-title">About Together Resorts</h1>
                </div>
            </section>

            {/* Who We Are */}
            <section className="section about-who-we-are">
                <div className="container">
                    <div className="about-grid">
                        <div className="about-text">
                            <p>
                                At Together Resorts, we specialize in providing massive luxury group rentals designed to bring people together under one roof. Our properties are tailored specifically for large gatherings, comfortably sleeping anywhere from 34 to over 70 guests across 9 to 20 meticulously designed bedrooms.
                            </p>
                            <p>
                                What started in Myrtle Beach, SC with a vision to redefine group travel has now become the premier standard for family reunions, corporate retreats, and sports teams. We understand the unique challenges of traveling with expansive groups, which is why every resort features chef-ready commercial kitchens, oversized dining spaces, and private resort-style amenities.
                            </p>
                            <p>
                                As we expand our footprint to the breathtaking Oregon Coast and the sunny shores of Florida, our commitment remains the same: delivering unparalleled beachfront luxury and tailored experiences that ensure your group's stay is truly unforgettable.
                            </p>
                        </div>
                        <img
                            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2070&auto=format&fit=crop"
                            alt="Luxury Beach House"
                            className="about-image"
                            loading="lazy"
                        />
                    </div>
                </div>
            </section>

            {/* Why Together Resorts */}
            <section className="section about-value-props">
                <div className="container">
                    <div className="value-props-grid">
                        <div className="value-prop-card">
                            <div className="value-prop-icon">🏠</div>
                            <h3>Built for Groups</h3>
                            <p>Homes specifically designed to accommodate 30-70+ guests comfortably.</p>
                        </div>
                        <div className="value-prop-card">
                            <div className="value-prop-icon">🌊</div>
                            <h3>Beachfront Luxury</h3>
                            <p>Premium oceanfront and near-ocean locations with stunning views.</p>
                        </div>
                        <div className="value-prop-card">
                            <div className="value-prop-icon">🤝</div>
                            <h3>Tailored Service</h3>
                            <p>Dedicated event coordinators to help plan every detail of your stay.</p>
                        </div>
                        <div className="value-prop-card">
                            <div className="value-prop-icon">🔑</div>
                            <h3>All Under One Roof</h3>
                            <p>Keep your entire group together instead of splitting across multiple hotels.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="about-cta">
                <div className="container">
                    <h2 className="section-title">Ready to Plan Your Group Getaway?</h2>
                    <Link to="/contact" className="btn btn-primary btn-cta-gold">
                        Contact Us Today
                    </Link>
                </div>
            </section>
        </main>
    );
};

export default About;
