import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './ServiceCard.css';

const ServiceCard = ({ title, description, icon: Icon, link }) => {
    return (
        <Link to={link} className="service-card">
            <div className="service-icon">
                {Icon && <Icon size={32} />}
            </div>
            <h3 className="service-title">{title}</h3>
            <p className="service-description">{description}</p>
            <div className="service-link">
                Learn More <ArrowRight size={16} />
            </div>
        </Link>
    );
};

export default ServiceCard;
