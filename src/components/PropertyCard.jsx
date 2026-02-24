const PropertyCard = ({ title, img, location, beds, baths, sleeps }) => {
    return (
        <div className="property-card">
            <div className="property-img-wrapper">
                <img src={img} alt={title} loading="lazy" />
                <div className="property-badge">Featured</div>
            </div>
            <div className="property-details">
                <h3 className="property-title">{title}</h3>
                <p className="property-location">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    {location}
                </p>

                <div className="property-stats">
                    <div className="stat">
                        <span className="stat-value">{beds}</span>
                        <span className="stat-label">Bedrooms</span>
                    </div>
                    <div className="stat">
                        <span className="stat-value">{baths}</span>
                        <span className="stat-label">Bathrooms</span>
                    </div>
                    <div className="stat">
                        <span className="stat-value">{sleeps}</span>
                        <span className="stat-label">Sleeps</span>
                    </div>
                </div>

                <button className="btn btn-outline" style={{ width: '100%', marginTop: 'auto' }}>View Property</button>
            </div>
        </div>
    );
};

export default PropertyCard;
