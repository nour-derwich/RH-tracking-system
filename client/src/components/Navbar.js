import React, { useState, useContext, useEffect } from 'react'
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom'
import { LoginContext } from '../components/ContextProvider/Context.js';
import 'boxicons';
import logoURL from '../assets/img/logo.jpeg'

const employerNavItems = [
    { label: 'Home', path: '/' },
    { label: 'Post Job', path: '/post-job' },
    { label: 'Dashboard', path: '/all-jobs' },
    { label: 'Candidates', path: '/shortlist' },
    { label: 'Profile', path: '/profile' }
];
const coordinatorNavItems = [
    { label: 'Home', path: '/' },
    { label: 'Dashboard', path: '/coordinator/review' },
    { label: 'Candidates', path: '/shortlist' },
    { label: 'Assign Recruiter', path: '/assign-recruiter' },
    { label: 'Profile', path: '/profile' }
];
const recruiterNavItems = [
    { label: 'Home', path: '/' },
    { label: 'Dashboard', path: '/recruiter/review' },
    { label: 'Profile', path: '/profile' }
];
const candidateNavItems = [
    { label: 'Home', path: '/' },
    { label: 'All Jobs', path: '/all-posted-jobs' },
    { label: 'Dashboard', path: `/my-jobs` },
    { label: 'Profile', path: '/profile' }
];

// ✅ Change to default export
const Navbar = () => {
    const [loginData, setLoginData] = useState(null);
    const [navItems, setNavItems] = useState([
        { label: 'Home', path: '/' },
        { label: 'All Jobs', path: '/all-posted-jobs' },
    ]);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();

    const handlerIsMenuOpen = () => setIsMenuOpen(!isMenuOpen);

    // Function to check authentication
    const isAuthenticated = () => {
        // Check for token in multiple possible locations
        const token = localStorage.getItem('token') || 
                     localStorage.getItem('usertoken') || // Check old key too
                     sessionStorage.getItem('token');
        return !!token;
    };

    // Function to get user data from storage
    const getUserData = () => {
        try {
            const userStr = localStorage.getItem('user');
            if (userStr) {
                return JSON.parse(userStr);
            }
        } catch (error) {
            console.error('Error parsing user data:', error);
        }
        return null;
    };

    useEffect(() => {
        // Check authentication on component mount
        if (isAuthenticated()) {
            const userData = getUserData();
            if (userData) {
                setLoginData(userData);
            } else {
                // If we have token but no user data, fetch it
                fetchUserProfile();
            }
        }
    }, []);

    // Fetch user profile if we have token but no user data
    const fetchUserProfile = async () => {
        try {
            const token = localStorage.getItem('token') || localStorage.getItem('usertoken');
            
            if (!token) return;

            const response = await fetch('http://localhost:8080/auth/profile', {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });
            
            if (response.ok) {
                const data = await response.json();
                if (data.success) {
                    setLoginData(data.user);
                    localStorage.setItem('user', JSON.stringify(data.user));
                }
            }
        } catch (error) {
            console.error('Error fetching user profile:', error);
        }
    };

    useEffect(() => {
        if (loginData) {
            const role = loginData.role;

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
            // Default navigation for non-logged in users
            setNavItems([
                { label: 'Home', path: '/' },
                { label: 'All Jobs', path: '/all-posted-jobs' },
            ]);
        }
    }, [loginData]);

    const logoutHandler = async () => {
        try {
            const response = await fetch('http://localhost:8080/auth/logout', {
                method: "POST",
                credentials: 'include'
            });
            
            const result = await response.json();
            
            if (result.success) {
                // Clear ALL authentication data
                localStorage.removeItem('token');
                localStorage.removeItem('usertoken'); // Clear old key too
                localStorage.removeItem('user');
                sessionStorage.removeItem('token');
                
                setLoginData(null);
                navigate('/');
                window.location.reload(); // Refresh to update UI
            }
        } catch (error) {
            console.error('Logout error:', error);
            // Still clear local data even if API call fails
            localStorage.removeItem('token');
            localStorage.removeItem('usertoken');
            localStorage.removeItem('user');
            setLoginData(null);
            navigate('/');
        }
    };

    return (
        <div className='max-w-screen container mx-auto xl:px-24 px-4'>
            <nav className='flex justify-between items-center py-6'>
                {/* BRAND - FIXED: Remove nested <a> tag */}
                <div className='flex items-center gap-2 text-2xl text-[#087658]'>
                    <Link 
                        to="/" 
                        className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse"
                    >
                        <img 
                            src={logoURL} 
                            className="rounded-full h-12 md:h-16" 
                            alt="HumGrow Logo" 
                        />
                        <span className='font-extrabold text-xl md:text-3xl'>humgrow.com</span>
                    </Link>
                </div>

                {/* MAIN MENU - Lg device */}
                <ul className="hidden md:flex gap-12 font-bold">
                    {navItems.map(({ label, path }) => (
                        <li key={path} className='text-base text-primary'>
                            <NavLink
                                to={path}
                                className={({ isActive }) => 
                                    isActive 
                                    ? "text-blue-600 font-bold border-b-2 border-blue-600 pb-1" 
                                    : "text-gray-700 hover:text-blue-600 transition"
                                }
                            >
                                {label}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                <div>
                    {isAuthenticated() && loginData ? (
                        <div className='hidden md:flex items-center gap-4'>
                            <span className='text-gray-700 font-medium'>
                                Hello, {loginData.userName || 'User'}
                            </span>
                            <button 
                                onClick={logoutHandler}
                                className='py-2 px-5 border-2 border-gray-300 bg-white hover:bg-gray-50 cursor-pointer rounded-lg transition duration-300'
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <div className='text-base text-primary font-medium space-x-5 hidden md:flex'>
                            <Link 
                                to="/login" 
                                className='py-2 px-5 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition'
                            >
                                Login
                            </Link>
                            <Link 
                                to="/signup" 
                                className='bg-[#087658] text-white py-2 px-5 border rounded-lg hover:bg-[#07654d] transition'
                            >
                                Sign Up
                            </Link>
                        </div>
                    )}
                </div>

                {/* HAMBURGER MENU - FIXED: Remove boxicons dependency issues */}
                <div className="text-primary md:hidden flex justify-end items-center gap-2">
                    <button 
                        onClick={handlerIsMenuOpen}
                        className="text-gray-700 focus:outline-none p-2"
                        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    >
                        {isMenuOpen ? (
                            <span className="text-2xl">✕</span>
                        ) : (
                            <span className="text-2xl">☰</span>
                        )}
                    </button>
                </div>
            </nav>

            {/* MOBILE MENU */}
            <div className={`${isMenuOpen ? "block" : "hidden"} md:hidden font-bold px-4 bg-gray-100 py-5 rounded-lg mt-4 shadow-md`}>
                <ul className="flex flex-col space-y-3">
                    {navItems.map(({ label, path }) => (
                        <li key={path}>
                            <NavLink
                                to={path}
                                className={({ isActive }) => 
                                    `block py-3 px-4 rounded-lg ${isActive 
                                        ? 'bg-blue-100 text-blue-700 font-bold' 
                                        : 'text-gray-700 hover:bg-gray-200'
                                    }`
                                }
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {label}
                            </NavLink>
                        </li>
                    ))}
                    
                    {/* Auth buttons for mobile */}
                    {isAuthenticated() && loginData ? (
                        <>
                            <li className="py-3 px-4 text-gray-700 border-t border-gray-300 mt-2">
                                <span className="font-medium">Hello, {loginData.userName || 'User'}</span>
                            </li>
                            <li>
                                <button 
                                    onClick={() => {
                                        logoutHandler();
                                        setIsMenuOpen(false);
                                    }}
                                    className='w-full text-left py-3 px-4 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition'
                                >
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li>
                                <Link 
                                    to="/login" 
                                    className='block py-3 px-4 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition text-center'
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Login
                                </Link>
                            </li>
                            <li>
                                <Link 
                                    to="/signup" 
                                    className='block py-3 px-4 border rounded-lg bg-[#087658] text-white hover:bg-[#07654d] transition text-center'
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Sign Up
                                </Link>
                            </li>
                        </>
                    )}
                </ul>
            </div>

            <Outlet />
        </div>
    );
};

// ✅ Export as default
export default Navbar;