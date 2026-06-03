import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';

const OrderSuccess: React.FC = () => {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center p-4 bg-gray-50">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="w-12 h-12" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Order Confirmed!</h1>
            <p className="text-gray-600 text-center max-w-md mb-8">
                Thank you for your purchase. Your order has been successfully placed and you'll receive a confirmation email shortly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
                <Link
                    to="/orders"
                    className="bg-gray-900 hover:bg-black text-white px-8 py-4 rounded-full font-medium transition-all shadow-md flex items-center justify-center gap-2"
                >
                    View Order History
                    <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                    to="/products"
                    className="bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 px-8 py-4 rounded-full font-medium transition-all shadow-md flex items-center justify-center gap-2"
                >
                    Continue Shopping
                </Link>
            </div>
        </div>
    );
};

export default OrderSuccess;