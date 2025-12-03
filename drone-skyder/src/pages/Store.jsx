import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { Filter } from 'lucide-react';
import './Store.css';

const Store = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const currentCategory = searchParams.get('category') || 'All';
    const [activeCategory, setActiveCategory] = useState(currentCategory);

    const categories = [
        'All', 'Enterprise', 'Agriculture', 'FPV', 'VTOL', 'AI', 'Payload', 'Accessories', 'Batteries'
    ];

    // Mock Data
    const products = [
        { id: 1, title: 'Skyder X1 Enterprise', category: 'Enterprise', price: '$4,999', image: 'https://images.unsplash.com/photo-1579829366248-204fe8413f31?auto=format&fit=crop&w=800&q=80' },
        { id: 2, title: 'AgriSpray Pro', category: 'Agriculture', price: '$8,500', image: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=800&q=80' },
        { id: 3, title: 'FPV Racer V2', category: 'FPV', price: '$499', image: 'https://images.unsplash.com/photo-1506947411487-a56738267384?auto=format&fit=crop&w=800&q=80' },
        { id: 4, title: 'VTOL Mapper', category: 'VTOL', price: '$12,000', image: 'https://images.unsplash.com/photo-1508614589041-895b8c9d7ef5?auto=format&fit=crop&w=800&q=80' },
        { id: 5, title: 'AI Sentinel', category: 'AI', price: '$6,200', image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=800&q=80' },
        { id: 6, title: 'Heavy Lift Payload', category: 'Payload', price: '$3,500', image: 'https://images.unsplash.com/photo-1507581133828-eb40b4b40746?auto=format&fit=crop&w=800&q=80' },
        { id: 7, title: 'Pro Controller', category: 'Accessories', price: '$299', image: 'https://images.unsplash.com/photo-1564518385658-c1856122fe27?auto=format&fit=crop&w=800&q=80' },
        { id: 8, title: 'High Cap Battery', category: 'Batteries', price: '$199', image: null },
    ];

    useEffect(() => {
        setActiveCategory(currentCategory);
    }, [currentCategory]);

    const handleCategoryChange = (category) => {
        setActiveCategory(category);
        setSearchParams(category === 'All' ? {} : { category: category.toLowerCase() });
    };

    const filteredProducts = activeCategory === 'All'
        ? products
        : products.filter(p => p.category.toLowerCase() === activeCategory.toLowerCase());

    return (
        <div className="page store section">
            <div className="container">
                <div className="store-header text-center mb-xl">
                    <h1 className="mb-md">Drone Store</h1>
                    <p className="text-secondary">Premium equipment for professionals.</p>
                </div>

                <div className="store-layout">
                    {/* Sidebar Filters */}
                    <aside className="store-sidebar">
                        <div className="filter-header">
                            <Filter size={20} />
                            <h3>Categories</h3>
                        </div>
                        <ul className="category-list">
                            {categories.map(cat => (
                                <li key={cat}>
                                    <button
                                        className={`category-btn ${activeCategory.toLowerCase() === cat.toLowerCase() ? 'active' : ''}`}
                                        onClick={() => handleCategoryChange(cat)}
                                    >
                                        {cat}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </aside>

                    {/* Product Grid */}
                    <div className="product-grid-container">
                        <div className="product-grid">
                            {filteredProducts.map(product => (
                                <ProductCard
                                    key={product.id}
                                    {...product}
                                    onAddToCart={() => alert(`Added ${product.title} to cart`)}
                                />
                            ))}
                        </div>
                        {filteredProducts.length === 0 && (
                            <div className="no-results text-center">
                                <p className="text-secondary">No products found in this category.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Store;
