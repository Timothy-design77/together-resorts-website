import { Link } from 'react-router-dom';
import PropertyCard from '../PropertyCard';

const PropertyGrid = ({ properties }) => {
    if (!properties || properties.length === 0) {
        return (
            <div className="property-grid-empty">
                <p>No properties match your filters.</p>
            </div>
        );
    }

    return (
        <div className="property-grid-container">
            <div className="property-grid">
                {properties.map(p => (
                    <Link to={`/properties/${p.slug}`} key={p.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <PropertyCard
                            title={p.title}
                            img={p.images?.hero}
                            location={p.location}
                            beds={p.beds}
                            baths={p.baths}
                            sleeps={p.sleeps}
                        />
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default PropertyGrid;
