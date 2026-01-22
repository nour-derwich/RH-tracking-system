import React from 'react'
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logoURL from '../assets/img/logo.jpeg'

export const AllPostedJobs = () => {

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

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
                console.log("API Response:", data); // Debug line
                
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
                
                const newData = jobsArray.slice(0, 6);
                setJobs(newData);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching jobs:", error);
                setError(error.message);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className='text-center mt-8'>Loading jobs...</div>;
    }

    if (error) {
        return <div className='text-center mt-8 text-red-500'>Error: {error}</div>;
    }

    return (
        <div className=''>
            <h1 className='text-center text-xl md:text-2xl font-bold text-primary mt-8 md:mt-6'>Join Our Team</h1>
            <div className='w-full grid sm:grid-cols-2 md:grid-cols-3 gap-4'>
                {jobs.length > 0 ? (
                    jobs.map((job, key) => <Card key={job._id || key} job={job} />)
                ) : (
                    <p className='text-center col-span-full'>No jobs available</p>
                )}
            </div>
        </div>
    )
}

function Card({ job }) {
    return (
        <div className='border shadow-lg card p-4'>
            {/* Card Header */}
            <div className='flex items-center gap-3'>
                <div>
                    {/* company image */}
                    <img src={logoURL} alt={job.companyName} className='rounded-full w-12' />
                </div>
                <div>
                    <div className='flex items-center'>
                        <box-icon size='18px' name='time'></box-icon>
                        <span className='pl-1'>{job.employmentType} </span>
                    </div>
                    <h1 className='font-bold text-md lg:text-lg'>{job.jobTitle}</h1>
                </div>
            </div>
            <div>
                <p className='text-sm py-4'>{job.description}</p>
            </div>
            {/* Footer - apply now and location */}
            <div className='flex justify-between items-center'>
                <div className='flex justify-center items-center'>
                    <box-icon size='19px' name='pin'></box-icon>
                    <span className='pl-2'>{job.location} </span>
                </div>
                <Link to={`/current-job/${job._id}`}>
                    <button className='hidden lg:block bg-primary text-white text-sm py-1 px-4 rounded-md'>Apply Now</button>
                </Link>
            </div>
        </div>
    )
}