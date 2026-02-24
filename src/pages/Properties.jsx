import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import propertiesData from '../data/properties.json';
import PropertyFilter from '../components/properties/PropertyFilter';
import PropertyGrid from '../components/properties/PropertyGrid';

const Properties = () => {
    const [searchParams] = useSearchParams();
    const [filters, setFilters] = useState({
        destination: searchParams.get('destination') || '',
        guests: searchParams.get('guests') || '',
        beds: ''
    });

    useEffect(() => {
        document.title = 'Our Properties | Together Resorts';
    }, []);

    // Filter logic
    const filteredProperties = propertiesData.filter(property => {
        // Destination
        if (filters.destination && property.destination !== filters.destination) return false;

        // Guests
        if (filters.guests) {
            const sleeps = property.sleeps;
            if (filters.guests === '1-15' && sleeps > 15) return false;
            if (filters.guests === '16-30' && (sleeps < 16 || sleeps > 30)) return false;
            if (filters.guests === '31-50' && (sleeps < 31 || sleeps > 50)) return false;
            if (filters.guests === '51-70+' && sleeps < 51) return false;
        }

        // Beds
        if (filters.beds) {
            const beds = property.beds;
            if (filters.beds === '1-8' && beds > 8) return false;
            if (filters.beds === '9-12' && (beds < 9 || beds > 12)) return false;
            if (filters.beds === '13-16' && (beds < 13 || beds > 16)) return false;
            if (filters.beds === '17+' && beds < 17) return false;
        }

        return true;
    });

    return (
        <main>
            {/* Hero Section */}
            <section className="properties-page-hero">
                <div className="container">
                    <span className="section-subtitle">Find Your Perfect Group Stay</span>
                    <h1 className="section-title">Our Properties</h1>
                </div>
            </section>

            <section className="section properties-content">
                <div className="container">
                    <PropertyFilter filters={filters} onFilterChange={setFilters} />

                    <div className="properties-results-header">
                        <p>{filteredProperties.length} properties</p>
                    </div>

                    <PropertyGrid properties={filteredProperties} />
                </div>
            </section>
        </main>
    );
};

export default Properties;
