import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logoURL from '../assets/img/logo.jpeg';

export const AllPostedJobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [displayCount, setDisplayCount] = useState(6);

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
                console.log("API Response:", data);
                
                // Handle different response formats
                let jobsArray;
                if (Array.isArray(data)) {
                    jobsArray = data;
                } else if (data.jobs && Array.isArray(data.jobs)) {
                    jobsArray = data.jobs;
                } else if (data.data && Array.isArray(data.data)) {
                    jobsArray = data.data;
                } else {
                    console.error("Unexpected data format:", data);
                    jobsArray = [];
                }
                
                setJobs(jobsArray);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching jobs:", error);
                setError(error.message);
                setLoading(false);
            });
    }, []);

    const displayedJobs = jobs.slice(0, displayCount);
    const hasMoreJobs = jobs.length > displayCount;

    if (loading) {
        return (
            <div className="py-16 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-green-600 border-t-transparent"></div>
                        <p className="mt-4 text-lg text-gray-700 font-medium">Loading opportunities...</p>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="py-16 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Error Loading Jobs</h3>
                        <p className="text-gray-600">{error}</p>
                        <button 
                            onClick={() => window.location.reload()} 
                            className="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="py-16 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mb-4 shadow-lg">
                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Join Our Team
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Explore exciting career opportunities and take the next step in your professional journey
                    </p>
                    {jobs.length > 0 && (
                        <div className="mt-6 inline-flex items-center px-4 py-2 bg-white rounded-full shadow-md">
                            <svg className="w-5 h-5 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span className="text-gray-700 font-semibold">{jobs.length} Open Positions</span>
                        </div>
                    )}
                </div>

                {/* Jobs Grid */}
                {displayedJobs.length > 0 ? (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                            {displayedJobs.map((job, key) => (
                                <JobCard key={job._id || job.id || key} job={job} />
                            ))}
                        </div>
                        
                        {/* Load More Button */}
                        {hasMoreJobs && (
                            <div className="text-center">
                                <button
                                    onClick={() => setDisplayCount(prev => prev + 6)}
                                    className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-green-700 hover:to-blue-700 transition transform hover:scale-105 shadow-lg"
                                >
                                    <span>Load More Opportunities</span>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                <p className="mt-3 text-sm text-gray-600">
                                    Showing {displayedJobs.length} of {jobs.length} positions
                                </p>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
                        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">No Positions Available</h3>
                        <p className="text-gray-600 mb-8">
                            We don't have any open positions at the moment, but check back soon for new opportunities!
                        </p>
                        <button 
                            onClick={() => window.location.reload()} 
                            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
                        >
                            Refresh Page
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

function JobCard({ job }) {
    const [isHovered, setIsHovered] = useState(false);

    // Truncate description
    const truncateText = (text, maxLength = 100) => {
        if (!text) return 'No description available';
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
    };

    return (
        <div 
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 transform hover:-translate-y-2"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Gradient Top Border */}
            <div className="h-2 bg-gradient-to-r from-green-500 via-blue-500 to-purple-500"></div>
            
            <div className="p-6">
                {/* Company Logo & Header */}
                <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center flex-shrink-0 shadow-md">
                        <img 
                            src={logoURL} 
                            alt={job.companyName || 'Company'} 
                            className="w-12 h-12 rounded-lg object-cover"
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                            {job.jobTitle || 'Untitled Position'}
                        </h3>
                        {job.employmentType && (
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {job.employmentType}
                            </span>
                        )}
                    </div>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                    {truncateText(job.description)}
                </p>

                {/* Job Details */}
                <div className="space-y-2 mb-6">
                    {job.location && (
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                            <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span className="font-medium">{job.location}</span>
                        </div>
                    )}
                    {job.salary && (
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                            <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="font-semibold text-green-600">{job.salary}</span>
                        </div>
                    )}
                </div>

                {/* Apply Button */}
                <Link to={`/current-job/${job._id || job.id}`}>
                    <button className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold transition-all transform ${
                        isHovered 
                            ? 'bg-gradient-to-r from-green-600 to-blue-600 text-white shadow-lg scale-105' 
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}>
                        <span>{isHovered ? 'Apply Now' : 'View Details'}</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </button>
                </Link>
            </div>

            {/* Hiring Badge (optional) */}
            {job.urgent && (
                <div className="absolute top-4 right-4">
                    <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1 animate-pulse">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                        Urgent
                    </span>
                </div>
            )}
        </div>
    );
}