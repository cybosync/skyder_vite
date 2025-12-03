import { ShoppingCart, ArrowRight } from 'lucide-react';
import './ProductCard.css';

const ProductCard = ({ title, category, price, image, onAddToCart }) => {
    return (
        <div className="product-card">
            <div className="product-image">
                {image ? (
                    <img src={image} alt={title} />
                ) : (
                    <div className="placeholder-image"></div>
                )}
                <div className="product-overlay">
                    <button className="btn btn-primary btn-sm" onClick={onAddToCart}>
                        <ShoppingCart size={16} style={{ marginRight: '0.5rem' }} /> Add to Cart
                    </button>
                </div>
            </div>
            <div className="product-info">
                <span className="product-category">{category}</span>
                <h3 className="product-title">{title}</h3>
                <div className="product-footer">
                    <span className="product-price">{price}</span>
                    <button className="icon-btn text-accent">
                        <ArrowRight size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
