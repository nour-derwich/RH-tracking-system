import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import logoURL from '../../assets/img/logo.jpeg';

const FeaturedJobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('newest');
    const [visibleJobs, setVisibleJobs] = useState(6);
    const containerRef = useRef(null);

    useEffect(() => {
        setLoading(true);
        fetch("http://localhost:8080/jobs/all-jobs")
            .then(res => {
                if (!res.ok) {
                    throw new Error('Network response was not ok');
                }
                return res.json();
            })
            .then(data => {
                console.log("Fetched data:", data);
                
                let jobsArray = [];
                if (Array.isArray(data)) {
                    jobsArray = data;
                } else if (data.jobs && Array.isArray(data.jobs)) {
                    jobsArray = data.jobs;
                } else if (data.data && Array.isArray(data.data)) {
                    jobsArray = data.data;
                }
                
                // Add enhanced data for demo
                const enhancedJobs = jobsArray.map(job => ({
                    ...job,
                    featured: job.featured || Math.random() > 0.7,
                    rating: job.rating || (Math.random() * 2 + 3).toFixed(1),
                    skills: job.skills || ['React', 'Node.js', 'MongoDB', 'AWS'].slice(0, Math.floor(Math.random() * 3) + 1),
                    postedDays: Math.floor(Math.random() * 30) + 1
                }));
                
                setJobs(enhancedJobs);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching jobs:", error);
                setError(error.message);
                setLoading(false);
            });
    }, []);

    // Filter and sort jobs
    const filteredAndSortedJobs = jobs
        .filter(job => {
            const matchesFilter = filter === 'all' || job.employmentType?.toLowerCase() === filter.toLowerCase();
            const matchesSearch = searchTerm === '' || 
                job.jobTitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                job.companyName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                job.location?.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesFilter && matchesSearch;
        })
        .sort((a, b) => {
            switch(sortBy) {
                case 'newest':
                    return new Date(b.createdAt || b.postedAt) - new Date(a.createdAt || a.postedAt);
                case 'salary':
                    return parseSalary(b.salary) - parseSalary(a.salary);
                case 'rating':
                    return (b.rating || 0) - (a.rating || 0);
                default:
                    return 0;
            }
        });

    function parseSalary(salary) {
        if (!salary) return 0;
        const match = salary.match(/\$?(\d+)/);
        return match ? parseInt(match[1]) : 0;
    }

    const employmentTypes = ['all', ...new Set(jobs.map(job => job.employmentType).filter(Boolean))];
    const visibleJobsList = filteredAndSortedJobs.slice(0, visibleJobs);

    const loadMoreJobs = () => {
        setVisibleJobs(prev => prev + 3);
    };

    if (loading) {
        return (
            <div className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <div className="relative inline-block mb-4">
                            <div className="w-24 h-24 rounded-full border-4 border-blue-600/20 border-t-blue-600 animate-spin"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                        </div>
                        <p className="mt-4 text-lg text-gray-700 font-medium animate-pulse">
                            Finding amazing opportunities for you...
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-2xl p-12 text-center">
                        <div className="relative inline-block mb-6">
                            <div className="w-24 h-24 bg-gradient-to-r from-red-100 to-pink-100 rounded-full flex items-center justify-center">
                                <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div className="absolute -top-2 -right-2 w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                !
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">Connection Issue</h3>
                        <p className="text-gray-600 mb-6 max-w-md mx-auto">{error}</p>
                        <button 
                            onClick={() => window.location.reload()} 
                            className="group relative px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition shadow-lg"
                        >
                            <span className="flex items-center gap-2">
                                <svg className="w-5 h-5 group-hover:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                                Retry Connection
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50" ref={containerRef}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Enhanced Header */}
                <div className="text-center mb-16">
                    <div className="relative inline-block mb-8">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-2xl opacity-30 animate-pulse"></div>
                        <div className="relative w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-2xl">
                            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                            Discover Your Dream Job
                        </span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                        Browse through {jobs.length} handpicked opportunities from top companies worldwide
                    </p>
                    
                    {/* Search and Sort Bar */}
                    <div className="max-w-4xl mx-auto">
                        <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-8">
                            <div className="relative flex-1 max-w-lg">
                                <input
                                    type="text"
                                    placeholder="Search jobs, companies, or locations..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-12 pr-4 py-4 bg-white rounded-xl shadow-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                                <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="px-6 py-4 bg-white rounded-xl shadow-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="newest">Newest First</option>
                                <option value="salary">Highest Salary</option>
                                <option value="rating">Top Rated</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Enhanced Filter Pills */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {employmentTypes.map((type) => (
                        <button
                            key={type}
                            onClick={() => setFilter(type)}
                            className={`group relative px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                                filter === type
                                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xl'
                                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow-lg hover:shadow-xl'
                            }`}
                        >
                            <span className="flex items-center gap-2">
                                {type === 'all' ? '🎯' : '💼'}
                                {type === 'all' ? 'All Jobs' : type}
                            </span>
                            {filter === type && (
                                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
                            )}
                        </button>
                    ))}
                </div>

                {/* Stats Bar */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                    <div className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
                        <div className="text-3xl font-bold text-blue-600">{jobs.length}</div>
                        <div className="text-sm text-gray-600">Total Jobs</div>
                    </div>
                    <div className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
                        <div className="text-3xl font-bold text-purple-600">
                            {jobs.filter(j => j.featured).length}
                        </div>
                        <div className="text-sm text-gray-600">Featured</div>
                    </div>
                    <div className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
                        <div className="text-3xl font-bold text-green-600">
                            {Array.from(new Set(jobs.map(j => j.companyName).filter(Boolean))).length}
                        </div>
                        <div className="text-sm text-gray-600">Companies</div>
                    </div>
                    <div className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
                        <div className="text-3xl font-bold text-pink-600">
                            {jobs.filter(j => j.employmentType === 'Remote').length}
                        </div>
                        <div className="text-sm text-gray-600">Remote Jobs</div>
                    </div>
                </div>

                {/* Enhanced Jobs Grid */}
                {visibleJobsList.length > 0 ? (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                            {visibleJobsList.map((job, key) => (
                                <EnhancedJobCard key={job._id || job.id || key} job={job} />
                            ))}
                        </div>
                        
                        {visibleJobs < filteredAndSortedJobs.length && (
                            <div className="text-center">
                                <button
                                    onClick={loadMoreJobs}
                                    className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg"
                                >
                                    <span className="flex items-center gap-2">
                                        Load More Jobs ({filteredAndSortedJobs.length - visibleJobs} remaining)
                                        <svg className="w-5 h-5 group-hover:translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                                        </svg>
                                    </span>
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-2xl p-16 text-center">
                        <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
                            <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">No Matching Jobs Found</h3>
                        <p className="text-gray-600 mb-8 max-w-md mx-auto">
                            We couldn't find any jobs matching your criteria. Try adjusting your filters or search terms.
                        </p>
                        <div className="flex gap-4 justify-center">
                            <button 
                                onClick={() => { setSearchTerm(''); setFilter('all'); }}
                                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium"
                            >
                                Reset Filters
                            </button>
                            <button 
                                onClick={() => document.querySelector('input[type="text"]')?.focus()}
                                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200"
                            >
                                Search Again
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

function EnhancedJobCard({ job }) {
    const [isHovered, setIsHovered] = useState(false);

    const truncateText = (text, maxLength = 100) => {
        if (!text) return 'No description available';
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
    };

    return (
        <div 
            className="relative bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 transform hover:-translate-y-3"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Animated Gradient Border */}
            <div className={`absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 transition-opacity duration-500 ${
                isHovered ? 'opacity-20' : ''
            }`}></div>
            
            {/* Top Gradient Bar */}
            <div className="h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
            
            {/* Urgent Badge */}
            {job.postedDays <= 3 && (
                <div className="absolute top-4 left-4 z-10">
                    <span className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1 animate-pulse">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                        URGENT
                    </span>
                </div>
            )}
            
            <div className="relative p-6">
                {/* Header with Company Info */}
                <div className="flex items-start gap-4 mb-6">
                    <div className="relative flex-shrink-0">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-xl blur-lg opacity-50"></div>
                        <div className="relative w-16 h-16 rounded-xl bg-white border-4 border-white shadow-lg overflow-hidden">
                            <img 
                                src={logoURL} 
                                alt={job.companyName || 'Company'} 
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="text-xl font-bold text-gray-900 line-clamp-2">
                                {job.jobTitle || 'Untitled Position'}
                            </h3>
                            {job.rating && (
                                <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
                                    <span className="text-yellow-600 font-bold">{job.rating}</span>
                                    <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                </div>
                            )}
                        </div>
                        <div className="flex items-center gap-2 mb-3">
                            <span className="text-gray-600 font-medium">{job.companyName || 'Unknown Company'}</span>
                            <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                            <span className="text-sm text-gray-500">{job.postedDays}d ago</span>
                        </div>
                    </div>
                </div>

                {/* Job Details */}
                <div className="space-y-3 mb-6">
                    <div className="flex flex-wrap gap-2">
                        {job.employmentType && (
                            <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-blue-50 text-blue-700 border border-blue-200">
                                <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {job.employmentType}
                            </span>
                        )}
                        {job.location && (
                            <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-green-50 text-green-700 border border-green-200">
                                <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                {job.location}
                            </span>
                        )}
                    </div>

                    {/* Salary */}
                    {job.salary && (
                        <div className="flex items-center gap-2 bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded-xl">
                            <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <div className="text-sm text-gray-600">Salary</div>
                                <div className="text-lg font-bold text-gray-900">{job.salary}</div>
                            </div>
                        </div>
                    )}

                    {/* Skills */}
                    {job.skills && job.skills.length > 0 && (
                        <div>
                            <div className="text-sm text-gray-600 mb-2">Required Skills:</div>
                            <div className="flex flex-wrap gap-2">
                                {job.skills.slice(0, 3).map((skill, idx) => (
                                    <span key={idx} className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                                        {skill}
                                    </span>
                                ))}
                                {job.skills.length > 3 && (
                                    <span className="px-3 py-1.5 bg-gray-100 text-gray-500 rounded-lg text-sm font-medium">
                                        +{job.skills.length - 3} more
                                    </span>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                    <Link to={`/current-job/${job._id || job.id}`} className="flex-1">
                        <button className={`w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-semibold transition-all duration-300 ${
                            isHovered 
                                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg' 
                                : 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 hover:shadow-lg'
                        }`}>
                            <span>View Details</span>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </button>
                    </Link>
                    
                    <button className={`w-12 flex items-center justify-center rounded-xl transition-all duration-300 ${
                        isHovered 
                            ? 'bg-red-50 text-red-600 hover:bg-red-100' 
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}>
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default FeaturedJobs;