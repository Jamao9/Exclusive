import React, { useState } from 'react';
import { Phone, Mail } from 'lucide-react';

function Contact() {
    
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        console.log("Yuborilayotgan ma'lumotlar:", formData);
        
        setFormData({
            name: '',
            email: '',
            phone: '',
            message: '',
        });
    };


    return (
        <div className="contact-section-container">
            
            <div className="contact-info-block">
                
                <div className="call-to-us">
                    <h3><Phone size={20} /> Call To Us</h3> 
                    <p>We are available 24/7, 7 days a week.</p>
                    <p><strong>Phone: +8801611122222</strong></p>
                </div>

                <hr />

                <div className="write-to-us">
                    <h3><Mail size={20} /> Write To Us</h3> 
                    <p>Fill out our form and we will contact you within 24 hours.</p>
                    <p>Emails: <strong>customer@exclusive.com</strong></p>
                    <p>Emails: <strong>support@exclusive.com</strong></p>
                </div>
            </div>

            <div className="contact-form-block">
                <form onSubmit={handleSubmit} className="contact-form">
                    
                    <div className="form-input-group">
                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name *"
                            value={formData.name || ''}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email *"
                            value={formData.email || ''}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Your Phone *"
                            value={formData.phone || ''}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    
                    <textarea
                        name="message"
                        placeholder="Your Message"
                        rows="8"
                        value={formData.message || ''}
                        onChange={handleChange}
                    ></textarea>

                    <button 
                        type="submit" 
                        className="send-button"
                    >
                        Send Message
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Contact;