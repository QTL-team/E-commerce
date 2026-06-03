import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Truck } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../utils/fetchProducts';

const FEATURES = [
    {
        icon: <Truck className="w-6 h-6" />,
        title: 'Free Shipping',
        description: 'On all orders over ₹150'
    },
    {
        icon: <ShieldCheck className="w-6 h-6" />,
        title: 'Secure Payment',
        description: '100% secure payment'
    },
    {
        icon: <Star className="w-6 h-6" />,
        title: 'Quality Guarantee',
        description: '30-day return policy'
    }
];

const Home: React.FC = () => {
    const allProducts = fetchProducts();
    const featuredProducts = allProducts.slice(0, 4); 
    return (
        <div className="flex flex-col w-full">
            <section className="relative h-[85vh] w-full min-h-[600px] bg-gray-900 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1600&q=80"
                        alt="Hero Background"
                        className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
                </div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
                    <span className="text-blue-400 font-semibold tracking-widest uppercase text-sm mb-4 block">
                        New Collection 2026
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
                        Elevate Your Style <br className="hidden md:block" /> With Trendy Fashion
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light">
                        Discover our curated collection of contemporary fashion and clothing designed for the modern lifestyle.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                        <Link
                            to="/products"
                            className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold transition-all duration-300 shadow-lg flex items-center justify-center gap-2 group"
                        >
                            Shop Now
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            to="/products?category=new"
                            className="bg-transparent border border-white text-white hover:bg-white/10 px-8 py-4 rounded-full font-semibold transition-all duration-300 flex items-center justify-center"
                        >
                            Explore Collection
                        </Link>
                    </div>
                </div>
            </section>

            <section className="bg-white border-b border-gray-100 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {FEATURES.map((feature, index) => (
                            <div key={index} className="flex flex-col items-center text-center p-6 rounded-2xl bg-gray-50/50 hover:bg-gray-50 transition-colors">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600 shadow-sm mb-4">
                                    {feature.icon}
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                                <p className="text-gray-500 text-sm">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-10">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">Trending Now</h2>
                            <p className="text-gray-500">Discover our most popular items</p>
                        </div>
                        <Link to="/products" className="hidden sm:flex text-blue-600 hover:text-blue-700 font-medium items-center gap-1 group">
                            View All
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    <div className="mt-8 text-center sm:hidden">
                        <Link to="/products" className="inline-flex text-blue-600 font-medium items-center gap-1 group">
                            View All Products
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative rounded-3xl overflow-hidden shadow-xl">
                        <div className="absolute inset-0 bg-gray-900/40 z-10"></div>
                        <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80" alt="Fashion Collection" className="w-full h-[400px] object-cover" />
                        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center p-6">
                            <h2 className="text-4xl font-bold text-white mb-4">The Summer Collection</h2>
                            <p className="text-white/90 max-w-lg mb-8">Step into summer with our exclusive fashion pieces designed for the perfect season.</p>
                            <Link to="/products" className="bg-white text-gray-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                                Shop the Collection
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
