import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import properties from '../data/properties.json';
import PropertyGallery from '../components/properties/PropertyGallery';

const PropertyDetail = () => {
    const { slug } = useParams();
    const property = properties.find(p => p.slug === slug);

    useEffect(() => {
        document.title = property
            ? `${property.title} | Together Resorts`
            : 'Property Not Found | Together Resorts';
    }, [property]);

    if (!property) {
        return (
            <main>
                <div className="container section text-center" style={{ paddingTop: 'calc(80px + var(--spacing-xl))' }}>
                    <h1 className="section-title">Property Not Found</h1>
                    <p style={{ marginBottom: 'var(--spacing-md)' }}>The property you are looking for doesn't exist or has been removed.</p>
                    <Link to="/properties" className="btn btn-primary">← Back to All Properties</Link>
                </div>
            </main>
        );
    }

    return (
        <main className="property-detail-page">
            {/* Gallery Section */}
            <section className="property-detail-gallery">
                <div className="container">
                    <PropertyGallery images={property.images} />
                </div>
            </section>

            {/* Info Section */}
            <section className="section property-detail-info">
                <div className="container">
                    <div className="property-detail-grid">

                        {/* Left Column: Details */}
                        <div className="property-main-content">
                            <h1 className="property-detail-title">{property.title}</h1>

                            <div className="property-detail-location">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                <span>{property.location}</span>
                            </div>

                            <p className="property-tagline">{property.tagline}</p>

                            <div className="property-tags">
                                {property.tags.map((tag, idx) => (
                                    <span key={idx} className="property-tag-badge">{tag.replace('-', ' ')}</span>
                                ))}
                            </div>

                            <div className="property-description">
                                <p>{property.description}</p>
                            </div>

                            <div className="property-amenities-section">
                                <h3>Amenities</h3>
                                <div className="amenities-grid">
                                    {property.amenities.map((amenity, idx) => (
                                        <div key={idx} className="amenity-item">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                                            <span>{amenity}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Sticky Booking Card */}
                        <div className="property-sidebar">
                            <div className="glass booking-card sticky-card">
                                <div className="booking-card-price">
                                    <span className="price-value">From ${property.priceFrom}</span>
                                    <span className="price-label">/ night</span>
                                </div>

                                <div className="booking-card-stats">
                                    <div className="detail-stat">
                                        <span className="stat-val">{property.beds}</span>
                                        <span className="stat-lbl">Bedrooms</span>
                                    </div>
                                    <div className="detail-stat">
                                        <span className="stat-val">{property.baths}</span>
                                        <span className="stat-lbl">Bathrooms</span>
                                    </div>
                                    <div className="detail-stat">
                                        <span className="stat-val">{property.sleeps}</span>
                                        <span className="stat-lbl">Sleeps</span>
                                    </div>
                                    <div className="detail-stat">
                                        <span className="stat-val">{property.sqft}</span>
                                        <span className="stat-lbl">Sq. Ft.</span>
                                    </div>
                                </div>

                                <Link to="/contact" className="btn btn-primary booking-inquire-btn">
                                    Inquire Now
                                </Link>
                                <p className="booking-call-text">Or call 855-585-2121</p>
                            </div>
                        </div>
                    </div>

                    {/* Back Link */}
                    <div className="property-back-link">
                        <Link to="/properties">← Back to All Properties</Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default PropertyDetail;
