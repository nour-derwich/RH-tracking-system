import React, { useState, useEffect } from 'react';
import { useForm } from "react-hook-form";
import { useParams, useNavigate } from 'react-router-dom';

export const ApplicationForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [job, setJob] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [user, setUser] = useState(null);

    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            jobID: id,
            applicationStatus: "pending",
            applicationForm: []
        }
    });

    // Get logged in user from localStorage
    useEffect(() => {
        const getCurrentUser = () => {
            try {
                const token = localStorage.getItem("user");
                if (token) {
                    const user = JSON.parse(token);
                    const userData = Array.isArray(user) ? user[0] : user;
                    setUser(userData);
                    return userData;
                }
            } catch (error) {
                console.error("Error parsing user data:", error);
            }
            return null;
        };
        getCurrentUser();
    }, []);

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

            if (!response.ok) {
                throw new Error(result.message || 'Failed to submit application');
            }

            if (result.success) {
                // Show success animation before redirect
                const successBtn = document.querySelector('.success-animation');
                if (successBtn) {
                    successBtn.classList.add('animate-pulse', 'bg-green-600');
                    setTimeout(() => {
                        navigate('/my-jobs');
                    }, 1500);
                }
            } else {
                throw new Error(result.message || 'Application failed');
            }
        } catch (error) {
            console.error('Error submitting application:', error);
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    if (error && !job.id) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Application Error</h3>
                    <p className="text-gray-600 mb-6">{error}</p>
                    <div className="flex gap-3 justify-center">
                        <button 
                            onClick={() => window.history.back()} 
                            className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg transition"
                        >
                            Go Back
                        </button>
                        <button 
                            onClick={() => navigate('/jobs')} 
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
                        >
                            Browse Jobs
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
                {/* Header Card */}
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 mb-8">
                    <div className="h-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
                    
                    <div className="p-8">
                        <div className="text-center mb-8">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-lg mb-4">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">
                                Application Form
                            </h1>
                            <p className="text-lg text-gray-600">
                                {job.jobTitle || 'Loading Position...'}
                            </p>
                            <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mt-4">
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                                {job.company || 'Humgrow.com'}
                            </div>
                        </div>

                        {/* User Info */}
                        {user && (
                            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-6 border border-blue-200">
                                <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    Applicant Information
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Full Name</p>
                                        <p className="font-semibold text-gray-900">{user.name || user.username}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Email</p>
                                        <p className="font-semibold text-gray-900">{user.email}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Instructions */}
                        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-8">
                            <div className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <div>
                                    <h3 className="font-bold text-yellow-800 mb-1">Important Instructions</h3>
                                    <p className="text-sm text-yellow-700">
                                        Please answer all questions truthfully. Your responses will be evaluated along with your resume.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Application Questions Card */}
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                    <div className="h-3 bg-gradient-to-r from-green-500 to-blue-500"></div>
                    
                    <form onSubmit={handleSubmit(onSubmit)} className="p-8">
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Application Questions
                            </h2>

                            {job.applicationFormQuestions && job.applicationFormQuestions.length > 0 ? (
                                <>
                                    <p className="text-gray-600 mb-6 italic">
                                        Please answer the following questions to complete your application:
                                    </p>
                                    
                                    <div className="space-y-6">
                                        {job.applicationFormQuestions.map((question, index) => (
                                            <div key={index} className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition border border-gray-200">
                                                <div className="flex items-start gap-4">
                                                    <div className="flex-shrink-0">
                                                        <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                                            {index + 1}
                                                        </div>
                                                    </div>
                                                    <div className="flex-1">
                                                        <label className="block text-lg font-semibold text-gray-900 mb-4">
                                                            {question}
                                                        </label>
                                                        
                                                        <div className="flex flex-col sm:flex-row gap-4">
                                                            <label className={`flex-1 cursor-pointer ${errors.applicationForm?.[index]?.answer ? 'border-red-300' : ''}`}>
                                                                <input 
                                                                    {...register(`applicationForm.${index}.answer`, { 
                                                                        required: "Please select an answer" 
                                                                    })}
                                                                    type="radio" 
                                                                    value="Yes" 
                                                                    className="hidden peer"
                                                                />
                                                                <div className="bg-white border-2 border-gray-300 rounded-xl p-4 text-center hover:border-green-500 hover:bg-green-50 peer-checked:border-green-500 peer-checked:bg-green-50 peer-checked:shadow-sm transition">
                                                                    <div className="flex items-center justify-center gap-3">
                                                                        <div className={`w-5 h-5 rounded-full border-2 border-gray-300 peer-checked:border-green-500 peer-checked:bg-green-500 flex items-center justify-center`}>
                                                                            <svg className="w-3 h-3 text-white hidden peer-checked:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                                                            </svg>
                                                                        </div>
                                                                        <span className="font-medium text-gray-900 peer-checked:text-green-700">Yes</span>
                                                                    </div>
                                                                </div>
                                                            </label>
                                                            
                                                            <label className={`flex-1 cursor-pointer ${errors.applicationForm?.[index]?.answer ? 'border-red-300' : ''}`}>
                                                                <input 
                                                                    {...register(`applicationForm.${index}.answer`, { 
                                                                        required: "Please select an answer" 
                                                                    })}
                                                                    type="radio" 
                                                                    value="No" 
                                                                    className="hidden peer"
                                                                />
                                                                <div className="bg-white border-2 border-gray-300 rounded-xl p-4 text-center hover:border-red-500 hover:bg-red-50 peer-checked:border-red-500 peer-checked:bg-red-50 peer-checked:shadow-sm transition">
                                                                    <div className="flex items-center justify-center gap-3">
                                                                        <div className={`w-5 h-5 rounded-full border-2 border-gray-300 peer-checked:border-red-500 peer-checked:bg-red-500 flex items-center justify-center`}>
                                                                            <svg className="w-3 h-3 text-white hidden peer-checked:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
                                                                            </svg>
                                                                        </div>
                                                                        <span className="font-medium text-gray-900 peer-checked:text-red-700">No</span>
                                                                    </div>
                                                                </div>
                                                            </label>
                                                        </div>
                                                        
                                                        {errors.applicationForm?.[index]?.answer && (
                                                            <div className="flex items-center gap-2 text-red-600 text-sm mt-3">
                                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                                </svg>
                                                                <span>{errors.applicationForm[index].answer.message}</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <div className="text-center py-12">
                                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">No Questions Required</h3>
                                    <p className="text-gray-600">
                                        You can submit your application directly. The employer may contact you for further information.
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
                            <button
                                type="button"
                                onClick={() => navigate(-1)}
                                disabled={isLoading}
                                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-4 px-6 rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                </svg>
                                Go Back
                            </button>
                            
                            <button 
                                type="submit" 
                                disabled={isLoading}
                                className="success-animation flex-1 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-bold py-4 px-6 rounded-xl transition transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
                            >
                                {isLoading ? (
                                    <>
                                        <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                                        Submitting...
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                        </svg>
                                        Submit Application
                                    </>
                                )}
                            </button>
                        </div>

                        {error && (
                            <div className="mt-6 bg-red-50 border border-red-200 rounded-xl p-4">
                                <div className="flex items-center gap-3">
                                    <svg className="w-5 h-5 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <p className="text-red-700 font-medium">{error}</p>
                                </div>
                            </div>
                        )}

                        {/* Terms and Conditions */}
                        <div className="mt-6 text-center">
                            <p className="text-xs text-gray-500">
                                By submitting this application, you agree to our{' '}
                                <a href="/terms" className="text-blue-600 hover:underline font-medium">Terms of Service</a>
                                {' '}and{' '}
                                <a href="/privacy" className="text-blue-600 hover:underline font-medium">Privacy Policy</a>.
                            </p>
                        </div>
                    </form>
                </div>

                {/* Success Toast (hidden by default) */}
                <div id="successToast" className="fixed bottom-4 right-4 bg-green-600 text-white p-4 rounded-xl shadow-2xl transform translate-y-full transition-transform duration-300">
                    <div className="flex items-center gap-3">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <div>
                            <p className="font-bold">Application Submitted!</p>
                            <p className="text-sm opacity-90">Redirecting to your applications...</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ApplicationForm;