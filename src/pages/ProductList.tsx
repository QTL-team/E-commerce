import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { Filter, ChevronDown } from 'lucide-react';
import { fetchProducts } from '../utils/fetchProducts';

const ProductList: React.FC = () => {
    const allProducts = fetchProducts();
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', ...Array.from(new Set(allProducts.map(p => p.category).filter((c): c is string => c !== undefined)))];

    const filteredProducts = activeCategory === 'All'
        ? allProducts
        : allProducts.filter(p => p.category === activeCategory);

    return (
        <div className="bg-gray-50 min-h-screen pt-8 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Shop All Products</h1>
                    <p className="text-gray-500">Discover our curated collection of trendy fashion and clothing items.</p>
                </div>

                {/* Filters and Controls */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-gray-200 pb-6">
                    <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
                        {categories.map(category => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${activeCategory === category
                                        ? 'bg-gray-900 text-white'
                                        : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-900 hover:text-gray-900'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                        <button className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900">
                            <Filter className="w-4 h-4" />
                            Filter
                        </button>
                        <div className="relative group">
                            <button className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900 bg-white border border-gray-200 px-4 py-2 rounded-lg">
                                Sort by: Featured
                                <ChevronDown className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <div className="text-center py-20">
                        <h3 className="text-xl font-medium text-gray-900">No products found</h3>
                        <p className="text-gray-500 mt-2">Try changing your category or filters.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductList;
