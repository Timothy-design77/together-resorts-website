import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer" id="contact">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <span className="logo" style={{ fontSize: '1.25rem' }}>Together Resorts</span>
                        <p>Specializing in massive, luxury group vacation rentals across the Eastern and Western seaboards.</p>
                        <br />
                        <p>Email: information@togetherresorts.com</p>
                        <p>Phone: 855-585-2121</p>
                    </div>
                    <div className="footer-column">
                        <h4>Explore</h4>
                        <ul className="footer-links">
                            <li><Link to="/properties">All Rentals</Link></li>
                            <li><Link to="/destinations/myrtle-beach">Myrtle Beach</Link></li>
                            <li><Link to="/destinations/oregon-coast">Oregon Coast</Link></li>
                            <li><Link to="/destinations/florida">Florida (Soon)</Link></li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h4>Amenities</h4>
                        <ul className="footer-links">
                            <li><a href="#">Beachfront</a></li>
                            <li><a href="#">Pet Friendly</a></li>
                            <li><a href="#">17+ Bedrooms</a></li>
                            <li><a href="#">Corporate Services</a></li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h4>Company</h4>
                        <ul className="footer-links">
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Owner Login</a></li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2026 Together Resorts. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
