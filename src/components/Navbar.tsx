import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, X, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const { getTotalItems } = useCart();
    const { isAuthenticated, user, logout } = useAuth();

    const cartItemsCount = getTotalItems();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (isMobileMenuOpen) {
            setIsMobileMenuOpen(false);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.pathname]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Shop All', path: '/products' },
        { name: 'New Arrivals', path: '/products?category=new' },
        { name: 'Sale', path: '/products?category=sale' },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${isScrolled? 'bg-white/80 backdrop-blur-md shadow-sm py-4 border-b border-gray-100' : 'bg-white py-6'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <Link to="/" className="flex-shrink-0 flex items-center group">
                        <span className="text-3xl font-black tracking-tighter text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                            Pavan's Store
                        </span>
                    </Link>

                    <div className="hidden md:flex space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`text-sm font-medium transition-colors duration-200 hover:text-blue-600 ${location.pathname === link.path ? 'text-blue-600 font-semibold' : 'text-gray-600'}`}>
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    <div className="flex items-center space-x-5">
                        <button className="text-gray-500 hover:text-gray-900 transition-colors hidden sm:block">
                            <Search className="w-5 h-5" />
                        </button>
                        <Link to="/wishlist" className="text-gray-500 hover:text-gray-900 transition-colors hidden sm:block">
                            <Heart className="w-5 h-5" />
                        </Link>
                        {isAuthenticated ? (
                            <div className="relative group hidden sm:block">
                                <button className="text-gray-500 hover:text-gray-900 transition-colors flex items-center gap-1">
                                    <User className="w-5 h-5" />
                                    <span className="text-sm">{user?.name}</span>
                                </button>
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                    <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                                        Profile
                                    </Link>
                                    <Link to="/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                                        Order History
                                    </Link>
                                    <button onClick={logout} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                                        Logout
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <Link to="/login" className="text-gray-500 hover:text-gray-900 transition-colors hidden sm:block">
                                <User className="w-5 h-5" />
                            </Link>
                        )}
                        <Link to="/cart" className="relative text-gray-500 hover:text-gray-900 transition-colors group">
                            <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                            {cartItemsCount > 0 && (
                                <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white ring-2 ring-white">
                                    {cartItemsCount}
                                </span>
                            )}
                        </Link>

                        {/* Mobile menu button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden ml-2 text-gray-500 hover:text-gray-900 p-1"
                        >
                            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
