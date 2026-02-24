const PropertyFilter = ({ filters, onFilterChange }) => {
    const handleReset = () => {
        onFilterChange({ destination: '', guests: '', beds: '' });
    };

    const hasActiveFilters = filters.destination || filters.guests || filters.beds;

    return (
        <div className="property-filter">
            <div className="property-filter-controls">
                <select
                    className="filter-select"
                    value={filters.destination}
                    onChange={(e) => onFilterChange({ ...filters, destination: e.target.value })}
                >
                    <option value="">All Destinations</option>
                    <option value="myrtle-beach">Myrtle Beach</option>
                    <option value="oregon-coast">Oregon Coast</option>
                    <option value="florida">Florida</option>
                </select>

                <select
                    className="filter-select"
                    value={filters.guests}
                    onChange={(e) => onFilterChange({ ...filters, guests: e.target.value })}
                >
                    <option value="">Any Size Guests</option>
                    <option value="1-15">1-15 Guests</option>
                    <option value="16-30">16-30 Guests</option>
                    <option value="31-50">31-50 Guests</option>
                    <option value="51-70+">51-70+ Guests</option>
                </select>

                <select
                    className="filter-select"
                    value={filters.beds}
                    onChange={(e) => onFilterChange({ ...filters, beds: e.target.value })}
                >
                    <option value="">Any Bedrooms</option>
                    <option value="1-8">1-8 Bedrooms</option>
                    <option value="9-12">9-12 Bedrooms</option>
                    <option value="13-16">13-16 Bedrooms</option>
                    <option value="17+">17+ Bedrooms</option>
                </select>
            </div>
            {hasActiveFilters && (
                <button className="btn-clear-filters" onClick={handleReset}>
                    Clear Filters
                </button>
            )}
        </div>
    );
};

export default PropertyFilter;
