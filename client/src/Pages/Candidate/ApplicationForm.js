import React, { useState, useEffect } from 'react';
import { useForm } from "react-hook-form";
import { useParams, useNavigate } from 'react-router-dom';

export const ApplicationForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [job, setJob] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            jobID: id,
            applicationStatus: "pending",
            applicationForm: []
        }
    });

    // Get logged in user from localStorage
    const getCurrentUser = () => {
        try {
            const token = localStorage.getItem("user");
            if (token) {
                const user = JSON.parse(token);
                return Array.isArray(user) ? user[0] : user;
            }
        } catch (error) {
            console.error("Error parsing user data:", error);
        }
        return null;
    };

    // Fetch job details
    useEffect(() => {
        const fetchJobDetails = async () => {
            try {
                const response = await fetch(`http://localhost:8080/jobs/current-job/${id}`);
                if (!response.ok) throw new Error('Job not found');
                
                const result = await response.json();
                if (result.success) {
                    setJob(result.data);
                } else {
                    throw new Error(result.message || 'Failed to load job');
                }
            } catch (error) {
                console.error('Error fetching job:', error);
                setError(error.message);
            }
        };

        if (id) {
            fetchJobDetails();
        }
    }, [id]);

    const onSubmit = async (data) => {
        setIsLoading(true);
        setError(null);
        
        try {
            const user = getCurrentUser();
            if (!user || !user.id) {
                throw new Error('Please login to apply');
            }

            // Prepare application data
            const applicationData = {
                jobId: id,
                candidateId: user.id,
                applicationStatus: 'pending',
                applicationForm: data.applicationForm || []
            };

            console.log('Submitting application:', applicationData);

            // Submit application
            const response = await fetch("http://localhost:8080/applications/post-application", {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem('token') || ''}`
                },
                body: JSON.stringify(applicationData),
            });

            const result = await response.json();
            console.log('Application response:', result);

            if (!response.ok) {
                throw new Error(result.message || 'Failed to submit application');
            }

            if (result.success) {
                alert('Application submitted successfully!');
                navigate('/my-jobs'); // Redirect to my jobs page
            } else {
                throw new Error(result.message || 'Application failed');
            }
        } catch (error) {
            console.error('Error submitting application:', error);
            setError(error.message);
            alert(`Error: ${error.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    if (error && !job.id) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="text-red-600 text-xl mb-4">Error: {error}</div>
                    <button 
                        onClick={() => window.history.back()} 
                        className="bg-blue-600 text-white px-6 py-2 rounded"
                    >
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className='max-w-screen-2xl w-full md:w-4/6 lg:w-1/2 container mt-2 mx-auto xl:px-24 px-4'>
            <div className='bg-[#e7e7e7] mx-auto py-6 px-6 md:px-16 rounded-lg'>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className='flex flex-col lg:flex-row gap-8'>
                        <div className='w-full'>
                            <div>
                                <h1 className='text-xl my-1 font-bold text-center'>Application Form</h1>
                                <h1 className='text-md mb-2 font-bold text-center text-gray-700'>
                                    {job.jobTitle || 'Loading...'} Role
                                </h1>
                            </div>
                            
                            {job.applicationFormQuestions && job.applicationFormQuestions.length > 0 ? (
                                <>
                                    <h1 className='text-sm italic mt-4'>Answer below questions to proceed</h1>
                                    {job.applicationFormQuestions.map((question, index) => (
                                        <div key={index} className='grid grid-cols-1 md:grid-cols-2 items-center pt-2 md:my-0'>
                                            <label className='block mt-2 m-1 text-sm'>
                                                {index + 1}. {question}
                                            </label>
                                            <div className='grid grid-cols-2 items-center justify-items-center'>
                                                <div className='flex'>
                                                    <input 
                                                        {...register(`applicationForm.${index}.answer`, { required: true })}
                                                        type="radio" 
                                                        value="Yes" 
                                                        className='mx-2' 
                                                    />
                                                    <p>Yes</p>
                                                </div>
                                                <div className='flex'>
                                                    <input 
                                                        {...register(`applicationForm.${index}.answer`, { required: true })}
                                                        type="radio" 
                                                        value="No" 
                                                        className='mx-2' 
                                                    />
                                                    <p>No</p>
                                                </div>
                                            </div>
                                            {errors.applicationForm?.[index]?.answer && (
                                                <span className="text-red-500 text-sm">This question is required</span>
                                            )}
                                        </div>
                                    ))}
                                </>
                            ) : (
                                <p className="text-gray-600 text-center mt-4">
                                    No specific application questions for this job.
                                </p>
                            )}
                        </div>
                    </div>

                    <div className='flex justify-center my-8'>
                        <button 
                            type="submit" 
                            disabled={isLoading}
                            className='submit submit-btn block bg-primary text-white text-md py-3 px-16 rounded-md disabled:opacity-50'
                        >
                            {isLoading ? 'Submitting...' : 'Submit Application'}
                        </button>
                    </div>
                    
                    {error && (
                        <div className="text-center text-red-600 mb-4">
                            {error}
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
};

export default ApplicationForm;