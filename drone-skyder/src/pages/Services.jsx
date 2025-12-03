import ServiceCard from '../components/ServiceCard';
import { Scan, Camera, Sprout, ShieldCheck, Ruler, Video } from 'lucide-react';

const Services = () => {
    const services = [
        {
            title: 'LIDAR Survey',
            description: 'High-density point cloud data collection for topographic surveys and vegetation analysis.',
            icon: Scan,
            link: '#'
        },
        {
            title: 'Aerial Surveying',
            description: 'Comprehensive land surveying services delivering orthomosaics and digital elevation models.',
            icon: Ruler,
            link: '#'
        },
        {
            title: 'Agriculture Services',
            description: 'Full-service crop management including multispectral analysis and precision spraying.',
            icon: Sprout,
            link: '#'
        },
        {
            title: 'Surveillance & Security',
            description: '24/7 aerial monitoring services for events, facilities, and perimeter security.',
            icon: ShieldCheck,
            link: '#'
        },
        {
            title: 'Cinematography',
            description: 'Professional aerial filming for movies, commercials, and real estate marketing.',
            icon: Video,
            link: '#'
        },
        {
            title: 'Asset Inspection',
            description: 'Detailed visual and thermal inspection of assets with certified pilots and analysts.',
            icon: Camera,
            link: '#'
        },
    ];

    return (
        <div className="page services section">
            <div className="container">
                <div className="text-center mb-xl">
                    <h1 className="mb-md">Professional Services</h1>
                    <p className="text-secondary" style={{ maxWidth: '700px', margin: '0 auto' }}>
                        Expert drone operations and data analysis services delivered by certified professionals.
                    </p>
                </div>

                <div className="grid-cols-3">
                    {services.map((serv, index) => (
                        <ServiceCard key={index} {...serv} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Services;
