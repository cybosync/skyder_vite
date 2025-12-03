import { Mail, Phone, MapPin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <div className="page contact section">
            <div className="container">
                <div className="text-center mb-xl">
                    <h1 className="mb-md">Get in Touch</h1>
                    <p className="text-secondary">
                        Ready to elevate your business? Contact our team of experts today.
                    </p>
                </div>

                <div className="contact-grid">
                    <div className="contact-info">
                        <h2 className="mb-lg">Contact Information</h2>

                        <div className="info-item">
                            <div className="info-icon">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3>Phone</h3>
                                <p className="text-secondary">+1 (555) 123-4567</p>
                                <p className="text-secondary">Mon-Fri 9am-6pm EST</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <div className="info-icon">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3>Email</h3>
                                <p className="text-secondary">sales@skyder.com</p>
                                <p className="text-secondary">support@skyder.com</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <div className="info-icon">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3>Office</h3>
                                <p className="text-secondary">123 Skyway Dr</p>
                                <p className="text-secondary">Tech City, TC 90210</p>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-container">
                        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                            <div className="form-group">
                                <label htmlFor="name">Name</label>
                                <input type="text" id="name" placeholder="Your Name" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input type="email" id="email" placeholder="your@email.com" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="subject">Subject</label>
                                <select id="subject">
                                    <option>Sales Inquiry</option>
                                    <option>Service Request</option>
                                    <option>Technical Support</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea id="message" rows="5" placeholder="How can we help you?"></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary full-width">
                                Send Message <Send size={18} style={{ marginLeft: '0.5rem' }} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
