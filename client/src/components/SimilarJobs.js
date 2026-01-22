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
                
                // Handle the API response structure {success: true, data: [...]}
                let jobsArray = [];
                if (result.success && Array.isArray(result.data)) {
                    // Your API returns {success: true, data: [...]}
                    jobsArray = result.data;
                } else if (Array.isArray(result)) {
                    // Fallback: if API returns just an array
                    jobsArray = result;
                } else if (result.data && Array.isArray(result.data)) {
                    // Another possible structure
                    jobsArray = result.data;
                } else {
                    console.warn('Unexpected API response structure:', result);
                }
                
                console.log('Jobs array for SimilarJobs:', jobsArray);
                
                // Take first 6 jobs
                const newData = jobsArray.slice(0, 6);
                setJobs(newData);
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
            <div className='mt-8'>
                <h1 className='text-center text-xl md:text-2xl font-bold text-primary mb-6'>Similar Jobs</h1>
                <div className="text-center py-8">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-2 border-blue-600 border-t-transparent"></div>
                    <p className="mt-2 text-gray-600">Loading similar jobs...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className='mt-8'>
                <h1 className='text-center text-xl md:text-2xl font-bold text-primary mb-6'>Similar Jobs</h1>
                <div className="text-center py-8 text-red-600">
                    <p>Error loading similar jobs: {error}</p>
                </div>
            </div>
        );
    }

    if (jobs.length === 0) {
        return (
            <div className='mt-8'>
                <h1 className='text-center text-xl md:text-2xl font-bold text-primary mb-6'>Similar Jobs</h1>
                <div className="text-center py-8 text-gray-600">
                    <p>No similar jobs found</p>
                </div>
            </div>
        );
    }

    return (
        <div className='mt-8'>
            <h1 className='text-center text-xl md:text-2xl font-bold text-primary mb-6'>Similar Jobs</h1>
            <div className='w-full grid sm:grid-cols-2 md:grid-cols-3 gap-6'>
                {jobs.map((job, key) => (
                    <Card key={job.id || job._id || key} job={job} />
                ))}
            </div>
        </div>
    );
};

function Card({ job }) {
    // Truncate description
    const truncateDescription = (text, maxLength = 100) => {
        if (!text) return 'No description available';
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
    };

    return (
        <div className='border border-gray-200 shadow-lg rounded-xl p-4 hover:shadow-xl transition-shadow bg-white'>
            {/* Card Header */}
            <div className='flex items-start gap-3 mb-3'>
                <div className='flex-shrink-0'>
                    <img 
                        src={logoURL} 
                        alt={job.companyName || job.company || 'Company'} 
                        className='rounded-full w-12 h-12 object-cover border border-gray-300'
                    />
                </div>
                <div className='flex-1 min-w-0'>
                    <div className='flex items-center text-sm text-gray-600 mb-1'>
                        <span className='inline-flex items-center'>
                            <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {job.employmentType || 'Full-time'}
                        </span>
                    </div>
                    <h2 className='font-bold text-md lg:text-lg text-gray-900 truncate'>
                        {job.jobTitle || 'Untitled Position'}
                    </h2>
                    {job.company && (
                        <p className='text-sm text-gray-600 truncate'>{job.company}</p>
                    )}
                </div>
            </div>
            
            {/* Description */}
            <div className='mb-4'>
                <p className='text-sm text-gray-600 line-clamp-3'>
                    {truncateDescription(job.description)}
                </p>
            </div>
            
            {/* Footer - apply now and location */}
            <div className='flex justify-between items-center pt-3 border-t border-gray-100'>
                <div className='flex items-center text-sm text-gray-700'>
                    <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{job.location || 'Location not specified'}</span>
                </div>
                <Link to={`/current-job/${job.id || job._id}`}>
                    <button className='bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 px-4 rounded-md transition'>
                        View Details
                    </button>
                </Link>
            </div>
        </div>
    );
}

export default SimilarJobs;