import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BookingWidget = () => {
    const navigate = useNavigate();
    const [destination, setDestination] = useState('myrtle-beach');
    const [guests, setGuests] = useState('16-30');

    const handleCheckAvailability = () => {
        navigate(`/properties?destination=${encodeURIComponent(destination)}&guests=${encodeURIComponent(guests)}`);
    };

    return (
        <div className="booking-widget-wrapper animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="booking-widget glass">

                <div className="booking-field">
                    <label>Destination</label>
                    <select value={destination} onChange={(e) => setDestination(e.target.value)}>
                        <option value="myrtle-beach">Myrtle Beach, SC</option>
                        <option value="oregon-coast">Oregon Coast</option>
                        <option value="florida">Florida (Coming Soon)</option>
                    </select>
                </div>

                <div className="booking-field">
                    <label>Check In - Check Out</label>
                    <input type="text" placeholder="Add Dates" readOnly />
                </div>

                <div className="booking-field">
                    <label>Guests</label>
                    <select value={guests} onChange={(e) => setGuests(e.target.value)}>
                        <option value="1-15">1-15 Guests</option>
                        <option value="16-30">16-30 Guests</option>
                        <option value="31-50">31-50 Guests</option>
                        <option value="51-70+">51-70+ Guests</option>
                    </select>
                </div>

                <button className="btn btn-primary" onClick={handleCheckAvailability}>Check Availability</button>

            </div>
        </div>
    );
};

export default BookingWidget;
