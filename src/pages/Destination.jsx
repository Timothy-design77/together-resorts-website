import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import destinations from '../data/destinations.json';
import properties from '../data/properties.json';
import PropertyGrid from '../components/properties/PropertyGrid';

const Destination = () => {
    const { slug } = useParams();
    const destination = destinations.find(d => d.slug === slug);

    useEffect(() => {
        if (!destination) {
            document.title = 'Destination Not Found | Together Resorts';
        } else if (destination.comingSoon) {
            document.title = `${destination.name} — Coming Soon | Together Resorts`;
        } else {
            document.title = `${destination.name} | Together Resorts`;
        }
    }, [destination]);

    if (!destination) {
        return (
            <main>
                <div className="container section text-center" style={{ paddingTop: 'calc(80px + var(--spacing-xl))' }}>
                    <h1 className="section-title">Destination Not Found</h1>
                    <p style={{ marginBottom: 'var(--spacing-md)' }}>We couldn't find the destination you're looking for.</p>
                    <Link to="/" className="btn btn-primary">← Back to Home</Link>
                </div>
            </main>
        );
    }

    if (destination.comingSoon) {
        return (
            <main>
                <div
                    className="destination-coming-soon-hero"
                    style={{ backgroundImage: `url(${destination.heroImage})` }}
                >
                    <div className="destination-hero-overlay"></div>
                    <div className="container destination-coming-soon-content">
                        <span className="coming-soon-badge">Coming Soon</span>
                        <h1 className="destination-name">{destination.name}</h1>
                        <p className="coming-soon-text">We're expanding to {destination.name}. Sign up to be notified when properties become available.</p>
                        <Link to="/contact" className="btn btn-primary">Get Notified</Link>
                    </div>
                </div>
            </main>
        );
    }

    const destinationProperties = properties.filter(p => p.destination === slug);

    return (
        <main className="destination-page">
            {/* Hero Section */}
            <section
                className="destination-hero"
                style={{ backgroundImage: `url(${destination.heroImage})` }}
            >
                <div className="destination-hero-overlay"></div>
                <div className="container destination-hero-content">
                    <h1 className="destination-name">{destination.name}</h1>
                    {destination.tagline && <p className="destination-tagline">{destination.tagline}</p>}
                </div>
            </section>

            {/* Description Section */}
            {destination.description && (
                <section className="section destination-description-section">
                    <div className="container">
                        <div className="destination-description-box text-center">
                            <p>{destination.description}</p>
                        </div>
                    </div>
                </section>
            )}

            {/* Properties Grid Section */}
            <section className="section destination-properties-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Properties in {destination.name}</h2>
                    </div>
                    <PropertyGrid properties={destinationProperties} />
                </div>
            </section>
        </main>
    );
};

export default Destination;
