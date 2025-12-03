import { ArrowRight, Cpu, Camera, Shield, Zap, Anchor, Activity, Box, Battery } from 'lucide-react';
import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
    const categories = [
        { name: 'Enterprise', icon: Box, path: '/store?category=enterprise' },
        { name: 'Agriculture', icon: Activity, path: '/store?category=agriculture' },
        { name: 'FPV Drones', icon: Zap, path: '/store?category=fpv' },
        { name: 'VTOL', icon: Anchor, path: '/store?category=vtol' },
        { name: 'AI Drones', icon: Cpu, path: '/store?category=ai' },
        { name: 'Payload', icon: Box, path: '/store?category=payload' },
        { name: 'Accessories', icon: Camera, path: '/store?category=accessories' },
        { name: 'Batteries', icon: Battery, path: '/store?category=batteries' },
    ];

    const brands = [
        'DJI', 'Autel Robotics', 'Skydio', 'Parrot', 'Yuneec', 'Freefly', 'Teledyne FLIR'
    ];

    const solutions = [
        { title: 'Thermal Analysis', description: 'Advanced thermal imaging for inspection and rescue.', icon: Zap, link: '/solutions' },
        { title: 'Mapping & Survey', description: 'High-precision aerial mapping and 3D modeling.', icon: Activity, link: '/solutions' },
        { title: 'Industrial Inspection', description: 'Safe and efficient infrastructure inspection.', icon: Box, link: '/solutions' },
        { title: 'Anti-Drone Systems', description: 'Comprehensive airspace security solutions.', icon: Shield, link: '/solutions' },
    ];

    const services = [
        { title: 'LIDAR Survey', description: 'Precise laser scanning for topographic surveys.', icon: Activity, link: '/services' },
        { title: 'Aerial Surveying', description: 'Comprehensive land and site surveying services.', icon: Camera, link: '/services' },
        { title: 'Agriculture', description: 'Crop monitoring and spraying services.', icon: Box, link: '/services' },
        { title: 'Surveillance', description: '24/7 aerial monitoring and security.', icon: Shield, link: '/services' },
    ];

    return (
        <div className="page home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-overlay"></div>
                <div className="hero-content container">
                    <h1 className="hero-title">
                        The Future of <span className="text-accent">Flight</span>
                    </h1>
                    <p className="hero-subtitle">
                        Premium drone solutions for enterprise, agriculture, and creative professionals.
                        Elevating your business to new heights with cutting-edge technology.
                    </p>
                    <div className="hero-actions">
                        <Link to="/store" className="btn btn-primary">Shop Drones</Link>
                        <Link to="/solutions" className="btn btn-outline">Explore Solutions</Link>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="section bg-secondary">
                <div className="container">
                    <div className="section-header text-center">
                        <h2 className="section-title">Explore Categories</h2>
                        <p className="section-subtitle">Find the perfect drone for your specific needs.</p>
                    </div>
                    <div className="categories-grid">
                        {categories.map((cat, index) => (
                            <Link key={index} to={cat.path} className="category-card">
                                <cat.icon size={32} className="category-icon" />
                                <span className="category-name">{cat.name}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products Preview (Optional - keeping it simple for now) */}

            {/* Solutions Section */}
            <section className="section">
                <div className="container">
                    <div className="section-header flex justify-between items-center mb-lg">
                        <div>
                            <h2 className="section-title">Our Solutions</h2>
                            <p className="section-subtitle">Tailored aerial solutions for complex challenges.</p>
                        </div>
                        <Link to="/solutions" className="btn-link text-accent">View All <ArrowRight size={20} /></Link>
                    </div>
                    <div className="grid-cols-4">
                        {solutions.map((sol, index) => (
                            <ServiceCard key={index} {...sol} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="section bg-secondary">
                <div className="container">
                    <div className="section-header flex justify-between items-center mb-lg">
                        <div>
                            <h2 className="section-title">Professional Services</h2>
                            <p className="section-subtitle">Expert pilots and analysts at your service.</p>
                        </div>
                        <Link to="/services" className="btn-link text-accent">View All <ArrowRight size={20} /></Link>
                    </div>
                    <div className="grid-cols-4">
                        {services.map((serv, index) => (
                            <ServiceCard key={index} {...serv} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Brands Section */}
            <section className="section">
                <div className="container text-center">
                    <h2 className="section-title mb-lg">Trusted Brands</h2>
                    <div className="brands-grid">
                        {brands.map((brand, index) => (
                            <div key={index} className="brand-item">
                                {brand}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
