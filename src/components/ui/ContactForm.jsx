import { useState } from 'react';

const ContactForm = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        groupSize: '1-15',
        eventType: 'Corporate Retreat',
        preferredDates: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <div className="contact-form-success animate-fade-in">
                <h3>Thank You!</h3>
                <p>Your inquiry has been sent successfully. One of our event coordinators will be in touch with you shortly.</p>
            </div>
        );
    }

    return (
        <form className="contact-form animate-fade-in" onSubmit={handleSubmit}>
            <div className="form-group">
                <label className="form-label" htmlFor="fullName">Full Name *</label>
                <input type="text" id="fullName" name="fullName" className="form-input" required value={formData.fullName} onChange={handleChange} />
            </div>

            <div className="form-group">
                <label className="form-label" htmlFor="email">Email *</label>
                <input type="email" id="email" name="email" className="form-input" required value={formData.email} onChange={handleChange} />
            </div>

            <div className="form-group">
                <label className="form-label" htmlFor="phone">Phone</label>
                <input type="tel" id="phone" name="phone" className="form-input" value={formData.phone} onChange={handleChange} />
            </div>

            <div className="form-group">
                <label className="form-label" htmlFor="groupSize">Group Size</label>
                <select id="groupSize" name="groupSize" className="form-input" value={formData.groupSize} onChange={handleChange}>
                    <option value="1-15">1-15</option>
                    <option value="16-30">16-30</option>
                    <option value="31-50">31-50</option>
                    <option value="51-70+">51-70+</option>
                </select>
            </div>

            <div className="form-group">
                <label className="form-label" htmlFor="eventType">Event Type</label>
                <select id="eventType" name="eventType" className="form-input" value={formData.eventType} onChange={handleChange}>
                    <option value="Corporate Retreat">Corporate Retreat</option>
                    <option value="Sports Team">Sports Team</option>
                    <option value="Family Reunion">Family Reunion</option>
                    <option value="Wedding/Celebration">Wedding/Celebration</option>
                    <option value="Other">Other</option>
                </select>
            </div>

            <div className="form-group">
                <label className="form-label" htmlFor="preferredDates">Preferred Dates</label>
                <input type="text" id="preferredDates" name="preferredDates" className="form-input" placeholder="e.g. June 15-22, 2026" value={formData.preferredDates} onChange={handleChange} />
            </div>

            <div className="form-group">
                <label className="form-label" htmlFor="message">Message *</label>
                <textarea id="message" name="message" className="form-input" rows="4" required value={formData.message} onChange={handleChange}></textarea>
            </div>

            <button type="submit" className="btn btn-primary btn-full">Send Inquiry</button>
        </form>
    );
};

export default ContactForm;
