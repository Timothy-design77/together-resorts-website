import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import BookingWidget from '../components/BookingWidget';
import PropertyCard from '../components/PropertyCard';
import propertiesData from '../data/properties.json';

const Home = () => {
    useEffect(() => {
        document.title = 'Together Resorts | Large Group Vacation Rentals';
    }, []);

    return (
        <>
            {/* Hero Section */}
            <section className="hero">
                <video
                    className="hero-video-bg"
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster="https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=2070&auto=format&fit=crop"
                >
                    {/* Placeholder for actual background video if needed */}
                </video>
                <div className="hero-overlay"></div>
                <div className="container hero-content animate-fade-in">
                    <span className="hero-subtitle">Elevated Group Travel</span>
                    <h1 className="hero-title">Experience the Ultimate Group Retreat</h1>
                    <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto', opacity: 0.9 }}>
                        Massive luxury homes designed specifically for sports teams, corporate events, and grand family reunions in Myrtle Beach.
                    </p>
                </div>

                <BookingWidget />
            </section>

            {/* Perfect For Section */}
            <section className="section" id="groups" style={{ backgroundColor: 'var(--color-sand)' }}>
                <div className="container">
                    <div className="section-header">
                        <span className="section-subtitle">Tailored Stays</span>
                        <h2 className="section-title">Perfect For Your Next Group Stay</h2>
                    </div>

                    <div className="categories-grid">
                        <div className="category-card">
                            <img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop" alt="Corporate Retreats" loading="lazy" />
                            <div className="category-card-overlay">
                                <div className="category-content">
                                    <h3>Corporate Events</h3>
                                    <p>In-house professional meeting spaces with massive chef kitchens.</p>
                                </div>
                            </div>
                        </div>
                        <div className="category-card">
                            <img src="https://images.unsplash.com/photo-1544078750-6a2c9160eeaa?q=80&w=2070&auto=format&fit=crop" alt="Sports Teams" loading="lazy" />
                            <div className="category-card-overlay">
                                <div className="category-content">
                                    <h3>Sports Teams</h3>
                                    <p>Commercial laundry, massive living spaces, and luxury bunk rooms.</p>
                                </div>
                            </div>
                        </div>
                        <div className="category-card">
                            <img src="https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2070&auto=format&fit=crop" alt="Weddings" loading="lazy" />
                            <div className="category-card-overlay">
                                <div className="category-content">
                                    <h3>Beachfront Weddings</h3>
                                    <p>Elegant spaces to host the entire wedding party under one roof.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Properties */}
            <section className="section" id="properties" style={{ backgroundColor: 'var(--color-white)' }}>
                <div className="container">
                    <div className="section-header">
                        <span className="section-subtitle">Our Collection</span>
                        <h2 className="section-title">Featured Properties</h2>
                        <p className="text-center" style={{ color: 'var(--color-text-light)', maxWidth: '600px', margin: '0 auto' }}>
                            Discover our portfolio of massive luxury estates, accommodating up to 70 guests with ease.
                        </p>
                    </div>

                    <div className="properties-grid">
                        {propertiesData.filter(p => p.featured).map(p => (
                            <Link to={`/properties/${p.slug}`} key={p.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                                <PropertyCard
                                    title={p.title}
                                    img={p.images.hero}
                                    location={p.location}
                                    beds={p.beds}
                                    baths={p.baths}
                                    sleeps={p.sleeps}
                                />
                            </Link>
                        ))}
                    </div>

                    <div className="text-center" style={{ marginTop: 'var(--spacing-lg)' }}>
                        <Link to="/properties" className="btn btn-primary">View All Properties</Link>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
