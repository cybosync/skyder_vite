import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, Search } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Store', path: '/store' },
        { name: 'Solutions', path: '/solutions' },
        { name: 'Services', path: '/services' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container navbar-content">
                <Link to="/" className="logo">
                    SKYDER<span className="text-accent">.</span>
                </Link>

                {/* Desktop Menu */}
                <div className="nav-links desktop-only">
                    {navLinks.map((link) => (
                        <Link key={link.name} to={link.path} className="nav-link">
                            {link.name}
                        </Link>
                    ))}
                </div>

                <div className="nav-actions desktop-only">
                    <button className="icon-btn"><Search size={20} /></button>
                    <button className="icon-btn"><ShoppingCart size={20} /></button>
                    <Link to="/contact" className="btn btn-primary btn-sm">Get Quote</Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button className="mobile-toggle mobile-only" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="mobile-menu">
                    {navLinks.map((link) => (
                        <Link key={link.name} to={link.path} className="mobile-link">
                            {link.name}
                        </Link>
                    ))}
                    <div className="mobile-actions">
                        <Link to="/contact" className="btn btn-primary full-width">Get Quote</Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
