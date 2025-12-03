import ServiceCard from '../components/ServiceCard';
import { Zap, Activity, Box, Shield, Map, Thermometer, Eye, Server } from 'lucide-react';

const Solutions = () => {
    const solutions = [
        {
            title: 'Thermal Analysis',
            description: 'Advanced thermal imaging for inspection, search & rescue, and energy efficiency audits. Detect heat signatures with precision.',
            icon: Thermometer,
            link: '#'
        },
        {
            title: 'Mapping & Survey',
            description: 'High-precision aerial mapping, photogrammetry, and 3D modeling for construction, mining, and urban planning.',
            icon: Map,
            link: '#'
        },
        {
            title: 'Industrial Inspection',
            description: 'Safe and efficient inspection of critical infrastructure including towers, bridges, pipelines, and wind turbines.',
            icon: Server,
            link: '#'
        },
        {
            title: 'Anti-Drone Systems',
            description: 'Comprehensive airspace security solutions to detect, identify, and mitigate unauthorized drone activity.',
            icon: Shield,
            link: '#'
        },
        {
            title: 'Agriculture Solutions',
            description: 'Precision agriculture solutions for crop monitoring, health analysis, and automated spraying.',
            icon: Activity,
            link: '#'
        },
        {
            title: 'Public Safety',
            description: 'Rapid response tools for law enforcement, fire services, and emergency management teams.',
            icon: Eye,
            link: '#'
        },
    ];

    return (
        <div className="page solutions section">
            <div className="container">
                <div className="text-center mb-xl">
                    <h1 className="mb-md">Enterprise Solutions</h1>
                    <p className="text-secondary" style={{ maxWidth: '700px', margin: '0 auto' }}>
                        Tailored aerial intelligence and autonomous systems designed to solve complex industry challenges.
                    </p>
                </div>

                <div className="grid-cols-3">
                    {solutions.map((sol, index) => (
                        <ServiceCard key={index} {...sol} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Solutions;
