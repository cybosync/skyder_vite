import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <Link to="/" className="logo mb-lg">SKYDER<span className="text-accent">.</span></Link>
                        <p className="text-secondary">
                            Leading provider of enterprise drone solutions, sales, and services.
                            Elevating your business to new heights.
                        </p>
                        <div className="social-links">
                            <a href="#"><Facebook size={20} /></a>
                            <a href="#"><Twitter size={20} /></a>
                            <a href="#"><Instagram size={20} /></a>
                            <a href="#"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><Link to="/store">Store</Link></li>
                            <li><Link to="/solutions">Solutions</Link></li>
                            <li><Link to="/services">Services</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4>Solutions</h4>
                        <ul>
                            <li><Link to="/solutions">Thermal Analysis</Link></li>
                            <li><Link to="/solutions">Mapping & Survey</Link></li>
                            <li><Link to="/solutions">Industrial Inspection</Link></li>
                            <li><Link to="/solutions">Anti-Drone Systems</Link></li>
                        </ul>
                    </div>

                    <div className="footer-contact">
                        <h4>Contact Us</h4>
                        <ul>
                            <li><MapPin size={16} /> 123 Skyway Dr, Tech City</li>
                            <li><Phone size={16} /> +1 (555) 123-4567</li>
                            <li><Mail size={16} /> info@skyder.com</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Skyder Drones. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
