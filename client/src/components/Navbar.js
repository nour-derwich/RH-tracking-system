import React, { useState, useEffect } from 'react'
import { Outlet, NavLink, Link, useNavigate, useLocation } from 'react-router-dom'
import logoURL from '../assets/img/logo.jpeg'

const employerNavItems = [
    { label: 'Home', path: '/', icon: '🏠' },
    { label: 'Post Job', path: '/post-job', icon: '📝' },
    { label: 'Dashboard', path: '/all-jobs', icon: '📊' },
    { label: 'Candidates', path: '/shortlist', icon: '👥' },
    { label: 'Profile', path: '/profile', icon: '👤' }
];

const coordinatorNavItems = [
    { label: 'Home', path: '/', icon: '🏠' },
    { label: 'Dashboard', path: '/coordinator/review', icon: '📊' },
    { label: 'Candidates', path: '/shortlist', icon: '👥' },
    { label: 'Assign', path: '/assign-recruiter', icon: '📋' },
    { label: 'Profile', path: '/profile', icon: '👤' }
];

const recruiterNavItems = [
    { label: 'Home', path: '/', icon: '🏠' },
    { label: 'Dashboard', path: '/recruiter/review', icon: '📊' },
    { label: 'Profile', path: '/profile', icon: '👤' }
];

const candidateNavItems = [
    { label: 'Home', path: '/', icon: '🏠' },
    { label: 'All Jobs', path: '/all-posted-jobs', icon: '🔍' },
    { label: 'Dashboard', path: '/my-jobs', icon: '📊' },
    { label: 'Profile', path: '/profile', icon: '👤' }
];

const publicNavItems = [
    { label: 'Home', path: '/', icon: '🏠' },
    { label: 'Jobs', path: '/all-posted-jobs', icon: '💼' },
    { label: 'Companies', path: '/companies', icon: '🏢' },
    { label: 'About', path: '/about', icon: 'ℹ️' }
];

const Navbar = () => {
    const [loginData, setLoginData] = useState(null);
    const [navItems, setNavItems] = useState(publicNavItems);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMenuOpen(false);
        setUserMenuOpen(false);
    }, [location.pathname]);

    const isAuthenticated = () => {
        return !!localStorage.getItem('token');
    };

    const getUserData = () => {
        try {
            const userStr = localStorage.getItem('user');
            return userStr ? JSON.parse(userStr) : null;
        } catch (error) {
            console.error('Error parsing user data:', error);
            return null;
        }
    };

    useEffect(() => {
        if (isAuthenticated()) {
            const userData = getUserData();
            if (userData) {
                setLoginData(userData);
            }
        }
    }, []);

    useEffect(() => {
        if (loginData) {
            const role = loginData.role?.toLowerCase();
            
            if (role === "employer") {
                setNavItems(employerNavItems);
            } else if (role === "coordinator") {
                setNavItems(coordinatorNavItems);
            } else if (role === "recruiter") {
                setNavItems(recruiterNavItems);
            } else if (role === "candidate") {
                setNavItems(candidateNavItems);
            }
        } else {
            setNavItems(publicNavItems);
        }
    }, [loginData]);

    const logoutHandler = async () => {
        try {
            await fetch('http://localhost:8080/auth/logout', {
                method: "POST",
                credentials: 'include'
            });
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            setLoginData(null);
            navigate('/');
            window.location.reload();
        }
    };

    const getRoleBadge = (role) => {
        const colors = {
            employer: 'bg-purple-100 text-purple-800',
            coordinator: 'bg-blue-100 text-blue-800',
            recruiter: 'bg-green-100 text-green-800',
            candidate: 'bg-yellow-100 text-yellow-800'
        };
        
        const labels = {
            employer: 'Employer',
            coordinator: 'Coordinator',
            recruiter: 'Recruiter',
            candidate: 'Candidate'
        };
        
        return (
            <span className={`text-xs font-bold px-2 py-1 rounded-full ${colors[role] || 'bg-gray-100 text-gray-800'}`}>
                {labels[role] || role}
            </span>
        );
    };

    return (
        <div className="min-h-screen flex flex-col">
            {/* Sticky Header */}
            <header className={`sticky top-0 z-50 transition-all duration-300 ${
                isScrolled 
                    ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100' 
                    : 'bg-white'
            }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav className="flex justify-between items-center h-20">
                        {/* Logo */}
                        <Link to="/" className="flex items-center space-x-3 group">
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-lg opacity-50 group-hover:opacity-70 transition-opacity"></div>
                                <img 
                                    src={logoURL} 
                                    className="relative rounded-full h-12 w-12 border-4 border-white shadow-lg"
                                    alt="TalentBridge Logo"
                                />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                    TalentBridge
                                </h1>
                                <p className="text-xs text-gray-500">Connect. Grow. Succeed.</p>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center space-x-8">
                            <ul className="flex items-center space-x-1">
                                {navItems.map(({ label, path, icon }) => (
                                    <li key={path}>
                                        <NavLink
                                            to={path}
                                            className={({ isActive }) => `
                                                flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200
                                                ${isActive 
                                                    ? 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 border border-blue-100 shadow-sm' 
                                                    : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                                                }
                                            `}
                                        >
                                            <span>{icon}</span>
                                            <span>{label}</span>
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>

                            {/* Auth Section */}
                            {isAuthenticated() && loginData ? (
                                <div className="relative">
                                    <button
                                        onClick={() => setUserMenuOpen(!userMenuOpen)}
                                        className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-gray-50 transition group"
                                    >
                                        <div className="relative">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                                                {loginData.userName?.charAt(0) || 'U'}
                                            </div>
                                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                                        </div>
                                        <div className="text-left">
                                            <p className="font-semibold text-gray-900 text-sm">
                                                {loginData.userName || 'User'}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                {getRoleBadge(loginData.role)}
                                            </p>
                                        </div>
                                        <svg className={`w-4 h-4 text-gray-400 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} 
                                            fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>

                                    {/* User Dropdown Menu */}
                                    {userMenuOpen && (
                                        <>
                                            <div className="fixed inset-0" onClick={() => setUserMenuOpen(false)}></div>
                                            <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 animate-fadeIn">
                                                <div className="px-4 py-3 border-b border-gray-100">
                                                    <p className="text-sm font-semibold text-gray-900">{loginData.userName}</p>
                                                    <p className="text-xs text-gray-500">{loginData.userEmail}</p>
                                                </div>
                                                
                                                <Link to="/profile" className="flex items-center px-4 py-3 hover:bg-gray-50 text-gray-700">
                                                    <span className="mr-3">👤</span>
                                                    <span>Profile Settings</span>
                                                </Link>
                                                
                                                <Link to="/my-jobs" className="flex items-center px-4 py-3 hover:bg-gray-50 text-gray-700">
                                                    <span className="mr-3">📊</span>
                                                    <span>My Dashboard</span>
                                                </Link>
                                                
                                                <Link to="/settings" className="flex items-center px-4 py-3 hover:bg-gray-50 text-gray-700">
                                                    <span className="mr-3">⚙️</span>
                                                    <span>Account Settings</span>
                                                </Link>
                                                
                                                <div className="border-t border-gray-100 my-2"></div>
                                                
                                                <button
                                                    onClick={logoutHandler}
                                                    className="flex items-center w-full px-4 py-3 hover:bg-red-50 text-red-600"
                                                >
                                                    <span className="mr-3">🚪</span>
                                                    <span>Sign Out</span>
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            ) : (
                                <div className="flex items-center space-x-4">
                                    <Link 
                                        to="/login" 
                                        className="px-6 py-2.5 rounded-lg font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition"
                                    >
                                        Sign In
                                    </Link>
                                    <Link 
                                        to="/signup" 
                                        className="px-6 py-2.5 rounded-lg font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all"
                                    >
                                        Get Started
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="lg:hidden">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="p-2 rounded-lg hover:bg-gray-100 transition"
                                aria-label="Toggle menu"
                            >
                                {isMenuOpen ? (
                                    <span className="text-2xl">✕</span>
                                ) : (
                                    <span className="text-2xl">☰</span>
                                )}
                            </button>
                        </div>
                    </nav>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="lg:hidden absolute top-20 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-2xl animate-slideIn">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                            <ul className="space-y-2">
                                {navItems.map(({ label, path, icon }) => (
                                    <li key={path}>
                                        <NavLink
                                            to={path}
                                            className={({ isActive }) => `
                                                flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-all
                                                ${isActive 
                                                    ? 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 border border-blue-100' 
                                                    : 'text-gray-700 hover:bg-gray-50'
                                                }
                                            `}
                                        >
                                            <span className="text-xl">{icon}</span>
                                            <span>{label}</span>
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>

                            {/* Mobile Auth Section */}
                            <div className="mt-6 pt-6 border-t border-gray-100">
                                {isAuthenticated() && loginData ? (
                                    <div className="space-y-4">
                                        <div className="flex items-center space-x-3 px-4 py-3 bg-gray-50 rounded-xl">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                                                {loginData.userName?.charAt(0) || 'U'}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-900">{loginData.userName}</p>
                                                <div className="flex items-center space-x-2">
                                                    {getRoleBadge(loginData.role)}
                                                    <span className="text-xs text-gray-500">{loginData.userEmail}</span>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="grid grid-cols-2 gap-2">
                                            <Link to="/profile" className="flex items-center justify-center px-4 py-2.5 bg-gray-100 rounded-lg hover:bg-gray-200 transition">
                                                <span className="mr-2">👤</span>
                                                Profile
                                            </Link>
                                            <button
                                                onClick={logoutHandler}
                                                className="flex items-center justify-center px-4 py-2.5 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition"
                                            >
                                                <span className="mr-2">🚪</span>
                                                Sign Out
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-2 gap-4">
                                        <Link 
                                            to="/login" 
                                            className="flex items-center justify-center px-6 py-3 rounded-lg border border-gray-300 hover:bg-gray-50 transition"
                                        >
                                            Sign In
                                        </Link>
                                        <Link 
                                            to="/signup" 
                                            className="flex items-center justify-center px-6 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 transition shadow-lg"
                                        >
                                            Sign Up
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </header>

            {/* Main Content */}
            <main className="flex-1">
                <Outlet />
            </main>
        </div>
    );
};

export default Navbar;