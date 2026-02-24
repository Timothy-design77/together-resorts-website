import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const MobileNav = ({ isOpen, onClose }) => {
    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    return (
        <div className={`mobile-nav ${isOpen ? 'open' : ''}`}>
            <button className="mobile-nav-close" onClick={onClose} aria-label="Close menu">
                &times;
            </button>
            <nav className="mobile-nav-container">
                <ul className="mobile-nav-links">
                    <li><Link to="/destinations/myrtle-beach" onClick={onClose}>Destinations</Link></li>
                    <li><Link to="/properties" onClick={onClose}>Properties</Link></li>
                    <li><Link to="/about" onClick={onClose}>About</Link></li>
                    <li><Link to="/contact" onClick={onClose}>Contact</Link></li>
                </ul>
            </nav>
        </div>
    );
};

export default MobileNav;
