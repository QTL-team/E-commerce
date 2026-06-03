import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Heart, Minus, Plus } from 'lucide-react';
import { fetchProducts } from '../utils/fetchProducts';
import type { Product } from '../types/product';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductDetails: React.FC = () => {
    const { id } = useParams();
    const [product, setProduct] = useState<Product | null>(null);
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

    useEffect(() => {
        const products = fetchProducts();
        const foundProduct = products.find(p => p.id.toString() === id);
        if (foundProduct !== product) {
            setProduct(foundProduct || null);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    if (!product) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
                    <Link to="/products" className="text-blue-600 hover:text-blue-700">
                        Back to Products
                    </Link>
                </div>
            </div>
        );
    }

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addToCart(product);
        }
    };

    const handleWishlistToggle = () => {
        if (isInWishlist(product.id)) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link to="/products" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-8 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Products
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                <div className="aspect-square bg-gray-100 rounded-3xl overflow-hidden">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="flex flex-col">
                    <div className="mb-6">
                        {product.isNew && (
                            <p className="text-sm font-medium text-blue-600 mb-2 uppercase tracking-wider">New Arrival</p>
                        )}
                        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
                        <div className="flex items-center gap-4 mb-4">
                            <span className="text-3xl font-bold text-gray-900">₹{product.price}</span>
                            {product.originalPrice && (
                                <span className="text-xl text-gray-500 line-through">₹{product.originalPrice}</span>
                            )}
                        </div>
                        {product.category && (
                            <p className="text-sm text-gray-500 mb-4">Category: {product.category}</p>
                        )}
                    </div>

                    {product.description && (
                        <div className="prose prose-sm text-gray-600 mb-8">
                            <p>{product.description}</p>
                        </div>
                    )}

                    <div className="mb-8">
                        <div className="flex items-center gap-4 mb-4">
                            <span className="text-sm font-medium text-gray-900">Quantity:</span>
                            <div className="flex items-center border border-gray-200 rounded-lg">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="p-2 hover:bg-gray-50"
                                >
                                    <Minus className="w-4 h-4" />
                                </button>
                                <span className="px-4 py-2 text-center min-w-[3rem]">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="p-2 hover:bg-gray-50"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="mt-auto space-y-4">
                        <button
                            onClick={handleAddToCart}
                            className="w-full bg-gray-900 text-white font-medium py-4 px-8 rounded-full hover:bg-black transition-colors shadow-lg"
                        >
                            Add to Cart - ₹{(product.price * quantity).toFixed(2)}
                        </button>
                        <button
                            onClick={handleWishlistToggle}
                            className={`w-full border font-medium py-4 px-8 rounded-full transition-colors flex items-center justify-center gap-2 ${
                                isInWishlist(product.id)
                                    ? 'bg-red-50 border-red-200 text-red-600 hover:bg-red-100'
                                    : 'bg-white border-gray-200 text-gray-900 hover:bg-gray-50'
                            }`}
                        >
                            <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                            {isInWishlist(product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
