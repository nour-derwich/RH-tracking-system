import React from 'react';
import logoURL from '../assets/img/logo.jpeg';

export const Footer = () => {
    const footerNav = [
        { name: "Jobs", icon: "💼", url: "/jobs" },
        { name: "Login", icon: "🔐", url: "/login" },
        { name: "Signup", icon: "📝", url: "/signup" },
        { name: "Post Job", icon: "✨", url: "/post-job" }
    ];

    const socialLinks = [
        { name: "Twitter", icon: "𝕏", url: "#" },
        { name: "LinkedIn", icon: "👔", url: "#" },
        { name: "GitHub", icon: "💻", url: "#" },
        { name: "Discord", icon: "💬", url: "#" }
    ];

    const usefulLinks = [
        { name: "About Us", url: "#" },
        { name: "Contact", url: "#" },
        { name: "Careers", url: "#" },
        { name: "Blog", url: "#" },
        { name: "Privacy Policy", url: "#" },
        { name: "Terms of Service", url: "#" },
        { name: "Cookie Policy", url: "#" },
        { name: "FAQ", url: "#" }
    ];

    return (
        <footer className="relative bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 border-t border-gray-100 dark:border-gray-800">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Section */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-lg opacity-50"></div>
                                <img 
                                    src={logoURL} 
                                    className="relative rounded-full h-20 w-20 border-4 border-white dark:border-gray-800 shadow-lg" 
                                    alt="TalentBridge Logo" 
                                />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                    TalentBridge™
                                </h2>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Connecting talent with opportunities
                                </p>
                            </div>
                        </div>
                        
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                            Your trusted partner in career growth and talent acquisition. 
                            We bridge the gap between exceptional talent and innovative companies.
                        </p>
                        
                        {/* Newsletter Subscription */}
                        <div className="space-y-3">
                            <p className="font-medium text-gray-800 dark:text-gray-200">Subscribe to our newsletter</p>
                            <div className="flex gap-2">
                                <input 
                                    type="email" 
                                    placeholder="Enter your email" 
                                    className="flex-1 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition shadow-lg">
                                    →
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                            <span className="text-blue-500">⚡</span>
                            Quick Links
                        </h3>
                        <ul className="space-y-3">
                            {footerNav.map((item, index) => (
                                <li key={index}>
                                    <a 
                                        href={item.url} 
                                        className="group flex items-center gap-3 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                    >
                                        <span className="group-hover:scale-110 transition-transform">{item.icon}</span>
                                        <span className="font-medium">{item.name}</span>
                                        <svg className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Useful Links */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                            <span className="text-purple-500">🔗</span>
                            Useful Links
                        </h3>
                        <div className="grid grid-cols-2 gap-3">
                            {usefulLinks.map((link, index) => (
                                <a 
                                    key={index}
                                    href={link.url} 
                                    className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors text-sm font-medium hover:underline"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Contact & Social */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                            <span className="text-pink-500">📞</span>
                            Connect With Us
                        </h3>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 flex items-center justify-center">
                                    <span className="text-blue-600 dark:text-blue-400">📍</span>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">123 Innovation Street</p>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">San Francisco, CA 94107</p>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 flex items-center justify-center">
                                    <span className="text-green-600 dark:text-green-400">✉️</span>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">hello@talentbridge.com</p>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">support@talentbridge.com</p>
                                </div>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="mt-6">
                            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Follow us</p>
                            <div className="flex gap-3">
                                {socialLinks.map((social, index) => (
                                    <a 
                                        key={index}
                                        href={social.url}
                                        className="w-10 h-10 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 flex items-center justify-center hover:scale-110 transition-transform shadow hover:shadow-lg"
                                        aria-label={social.name}
                                    >
                                        <span className="text-lg">{social.icon}</span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="relative py-6">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
                    </div>
                    <div className="relative flex justify-center">
                        <span className="px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold rounded-full py-1">
                            💫 Building Future Careers
                        </span>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center pt-6 border-t border-gray-200 dark:border-gray-800">
                    <div className="text-center md:text-left mb-4 md:mb-0">
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                            © {new Date().getFullYear()} <a href="/" className="hover:text-blue-600 dark:hover:text-blue-400 font-medium">TalentBridge™</a>. All Rights Reserved.
                        </span>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                            Made with ❤️ for job seekers and employers worldwide
                        </p>
                    </div>
                    
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                            <div className="flex">
                                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500 animate-pulse ml-1 delay-150"></div>
                                <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse ml-1 delay-300"></div>
                            </div>
                            <span className="text-xs text-gray-500">System Status: Operational</span>
                        </div>
                        
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                            <a href="#" className="hover:text-blue-600 hover:underline">Privacy Center</a>
                            <span className="mx-2">•</span>
                            <a href="#" className="hover:text-blue-600 hover:underline">Cookies</a>
                            <span className="mx-2">•</span>
                            <a href="#" className="hover:text-blue-600 hover:underline">Legal</a>
                        </div>
                    </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap justify-center gap-4 mt-8">
                    <div className="px-3 py-1 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 rounded-full text-xs font-medium text-green-800 dark:text-green-300">
                        🔒 SSL Secured
                    </div>
                    <div className="px-3 py-1 bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900/30 dark:to-cyan-900/30 rounded-full text-xs font-medium text-blue-800 dark:text-blue-300">
                        🏆 Trusted Partner
                    </div>
                    <div className="px-3 py-1 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 rounded-full text-xs font-medium text-purple-800 dark:text-purple-300">
                        ⭐ 4.9/5 Rating
                    </div>
                </div>
            </div>
        </footer>
    );
};