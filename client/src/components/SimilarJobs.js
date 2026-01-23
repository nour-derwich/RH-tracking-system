import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logoURL from '../assets/img/logo.jpeg';

const SimilarJobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                setLoading(true);
                const response = await fetch("http://localhost:8080/jobs/all-jobs");
                
                if (!response.ok) {
                    throw new Error('Failed to fetch jobs');
                }
                
                const result = await response.json();
                console.log('Similar jobs API response:', result);
                
                // Handle the API response structure
                let jobsArray = [];
                if (result.success && Array.isArray(result.data)) {
                    jobsArray = result.data;
                } else if (Array.isArray(result)) {
                    jobsArray = result;
                } else if (result.data && Array.isArray(result.data)) {
                    jobsArray = result.data;
                } else {
                    console.warn('Unexpected API response structure:', result);
                }
                
                // Take first 6 jobs for similar jobs
                const similarJobs = jobsArray.slice(0, 6);
                setJobs(similarJobs);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching similar jobs:', error);
                setError(error.message);
                setLoading(false);
            }
        };

        fetchJobs();
    }, []);

    if (loading) {
        return (
            <div className='mt-16 py-12 bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl'>
                <h2 className='text-center text-3xl md:text-4xl font-bold text-gray-900 mb-8'>
                    Similar Opportunities
                </h2>
                <div className="text-center py-8">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
                    <p className="mt-4 text-gray-600 font-medium">Loading similar positions...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className='mt-16 py-12 bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl'>
                <h2 className='text-center text-3xl md:text-4xl font-bold text-gray-900 mb-8'>
                    Similar Opportunities
                </h2>
                <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-8 text-center">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </div>
                    <p className="text-red-600 font-medium">{error}</p>
                </div>
            </div>
        );
    }

    if (jobs.length === 0) {
        return (
            <div className='mt-16 py-12 bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl'>
                <h2 className='text-center text-3xl md:text-4xl font-bold text-gray-900 mb-8'>
                    Similar Opportunities
                </h2>
                <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-8 text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <p className="text-gray-600">No similar jobs available at this time</p>
                </div>
            </div>
        );
    }

    return (
        <div className='mt-16 py-12 bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl px-4 sm:px-6 lg:px-8'>
            {/* Section Header */}
            <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-4 shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                </div>
                <h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-3'>
                    Similar Opportunities
                </h2>
                <p className="text-lg text-gray-600">
                    Explore more positions that might interest you
                </p>
            </div>

            {/* Jobs Grid */}
            <div className='w-full grid sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                {jobs.map((job, key) => (
                    <JobCard key={job.id || job._id || key} job={job} />
                ))}
            </div>

            {/* View All Link */}
            <div className="text-center mt-8">
                <Link to="/jobs">
                    <button className="inline-flex items-center gap-2 bg-white text-blue-600 border-2 border-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-blue-600 hover:text-white transition transform hover:scale-105 shadow-md">
                        <span>View All Positions</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </button>
                </Link>
            </div>
        </div>
    );
};

function JobCard({ job }) {
    const [isHovered, setIsHovered] = useState(false);

    // Truncate description
    const truncateDescription = (text, maxLength = 100) => {
        if (!text) return 'No description available';
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
    };

    return (
        <div 
            className='bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 transform hover:-translate-y-2'
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Gradient Top Border */}
            <div className="h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
            
            <div className="p-6">
                {/* Card Header */}
                <div className='flex items-start gap-4 mb-4'>
                    <div className='w-14 h-14 rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center flex-shrink-0 shadow-md'>
                        <img 
                            src={logoURL} 
                            alt={job.companyName || job.company || 'Company'} 
                            className='w-12 h-12 rounded-lg object-cover'
                        />
                    </div>
                    <div className='flex-1 min-w-0'>
                        <h3 className='text-xl font-bold text-gray-900 mb-1 line-clamp-2'>
                            {job.jobTitle || 'Untitled Position'}
                        </h3>
                        {job.employmentType && (
                            <span className='inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800'>
                                <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {job.employmentType}
                            </span>
                        )}
                    </div>
                </div>
                
                {/* Description */}
                <p className='text-sm text-gray-600 mb-4 line-clamp-3'>
                    {truncateDescription(job.description)}
                </p>
                
                {/* Job Details */}
                <div className="space-y-2 mb-6">
                    {job.location && (
                        <div className='flex items-center gap-2 text-sm text-gray-700'>
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span className="font-medium">{job.location}</span>
                        </div>
                    )}
                    {job.salary && (
                        <div className='flex items-center gap-2 text-sm text-gray-700'>
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="font-semibold text-green-600">{job.salary}</span>
                        </div>
                    )}
                </div>

                {/* Action Button */}
                <Link to={`/current-job/${job.id || job._id}`}>
                    <button className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold transition-all transform ${
                        isHovered 
                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105' 
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}>
                        <span>View Details</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </button>
                </Link>
            </div>
        </div>
    );
}

export default SimilarJobs;