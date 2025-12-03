import { Users, Target, Award, Globe } from 'lucide-react';
import './About.css';

const About = () => {
    const stats = [
        { label: 'Years Experience', value: '10+', icon: Users },
        { label: 'Projects Completed', value: '500+', icon: Target },
        { label: 'Industry Awards', value: '25', icon: Award },
        { label: 'Global Partners', value: '50+', icon: Globe },
    ];

    return (
        <div className="page about">
            <section className="about-hero section">
                <div className="container text-center">
                    <h1 className="mb-lg">Pioneering the Skies</h1>
                    <p className="text-secondary" style={{ maxWidth: '800px', margin: '0 auto' }}>
                        Skyder is a global leader in drone technology, providing cutting-edge hardware and professional aerial services to industries worldwide.
                    </p>
                </div>
            </section>

            <section className="section bg-secondary">
                <div className="container">
                    <div className="about-grid">
                        <div className="about-content">
                            <h2 className="mb-md">Our Mission</h2>
                            <p className="text-secondary mb-lg">
                                To empower businesses and individuals with advanced aerial intelligence and autonomous systems that enhance efficiency, safety, and creativity.
                            </p>
                            <h2 className="mb-md">Our Vision</h2>
                            <p className="text-secondary">
                                A world where aerial robotics seamlessly integrate into daily operations, solving complex problems and unlocking new possibilities from above.
                            </p>
                        </div>
                        <div className="about-image">
                            <img src="https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=800&q=80" alt="Drone Mission" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <div key={index} className="stat-card">
                                <stat.icon size={40} className="stat-icon" />
                                <h3 className="stat-value">{stat.value}</h3>
                                <p className="stat-label">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
