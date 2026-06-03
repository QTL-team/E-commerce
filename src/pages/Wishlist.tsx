import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

const Wishlist: React.FC = () => {
    const { items, removeFromWishlist } = useWishlist();
    const { addToCart } = useCart();

    if (items.length === 0) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center p-4 bg-gray-50">
                <div className="w-20 h-20 bg-red-50 text-red-600 rounded-full flex items-center justify-center mb-6">
                    <Heart className="w-10 h-10" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Your wishlist is empty</h2>
                <p className="text-gray-500 text-center max-w-md mb-8">
                    Save items you love for later. Start browsing our collection to add items to your wishlist.
                </p>
                <Link
                    to="/products"
                    className="bg-gray-900 hover:bg-black text-white px-8 py-4 rounded-full font-medium transition-all shadow-md flex items-center gap-2 hover:scale-105"
                >
                    Start Shopping
                    <ArrowRight className="w-5 h-5" />
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center gap-2 mb-8">
                <Heart className="w-6 h-6 text-red-600" />
                <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
                <span className="text-sm text-gray-500">({items.length} items)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {items.map((product) => (
                    <div key={product.id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-200 group">
                        <div className="relative">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-48 object-cover rounded-md mb-4"
                            />
                            <button
                                onClick={() => removeFromWishlist(product.id)}
                                className="absolute top-2 right-2 bg-white/80 hover:bg-white p-2 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Trash2 className="w-4 h-4 text-red-600" />
                            </button>
                        </div>

                        <h2 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">
                            {product.name}
                        </h2>

                        <div className="flex items-center gap-2 mb-3">
                            <span className="text-xl font-bold text-gray-900">
                                ₹{product.price}
                            </span>
                            {product.originalPrice && (
                                <span className="text-sm text-gray-500 line-through">
                                    ₹{product.originalPrice}
                                </span>
                            )}
                        </div>

                        <div className="space-y-2">
                            <button
                                onClick={() => addToCart(product)}
                                className="w-full bg-gray-900 text-white py-2 px-4 rounded-md hover:bg-gray-800 transition-colors duration-200"
                            >
                                Add to Cart
                            </button>
                            <Link
                                to={`/product/${product.id}`}
                                className="w-full bg-white text-gray-900 border border-gray-200 py-2 px-4 rounded-md hover:bg-gray-50 transition-colors duration-200 block text-center"
                            >
                                View Details
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Wishlist;