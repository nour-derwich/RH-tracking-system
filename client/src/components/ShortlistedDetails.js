import React from 'react'
import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'

export const ShortlistedDetails = () => {
    const { candidate_id, job_id } = useParams();
    const [candidate, setCandidate] = useState(null);
    const [application, setApplication] = useState(null);
    const [job, setJob] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            setError(null);
            
            try {
                // Fetch candidate data
                const candidateRes = await fetch(`http://localhost:8080/users/user/${candidate_id}`);
                const candidateData = await candidateRes.json();
                
                if (candidateRes.ok) {
                    setCandidate(Array.isArray(candidateData) ? candidateData[0] : candidateData.data || candidateData);
                } else {
                    throw new Error('Failed to fetch candidate');
                }

                // Fetch job data
                const jobRes = await fetch(`http://localhost:8080/jobs/current-job/${job_id}`);
                const jobData = await jobRes.json();
                
                if (jobRes.ok) {
                    setJob(jobData.data || jobData);
                } else {
                    throw new Error('Failed to fetch job');
                }

                // Fetch applications data
                const appRes = await fetch(`http://localhost:8080/applications/all-application/`);
                const appData = await appRes.json();
                
                if (appRes.ok) {
                    // Handle different response structures
                    let applications = [];
                    
                    if (Array.isArray(appData)) {
                        applications = appData;
                    } else if (appData.data && Array.isArray(appData.data)) {
                        applications = appData.data;
                    } else if (appData.applications && Array.isArray(appData.applications)) {
                        applications = appData.applications;
                    } else if (typeof appData === 'object') {
                        // If it's a single object, wrap it in an array
                        applications = [appData];
                    }
                    
                    // Filter applications
                    const filteredData = applications.filter(item => 
                        (item.candidateID === candidate_id || 
                         item.candidateId === candidate_id || 
                         item.candidate?.id === candidate_id) && 
                        (item.jobID === job_id || 
                         item.jobId === job_id || 
                         item.job?.id === job_id)
                    );
                    
                    setApplication(filteredData[0] || null);
                } else {
                    throw new Error('Failed to fetch applications');
                }
                
            } catch (error) {
                console.error('Error fetching data:', error);
                setError(error.message);
            } finally {
                setIsLoading(false);
            }
        };

        if (candidate_id && job_id) {
            fetchData();
        }
    }, [candidate_id, job_id]);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent"></div>
                    <p className="mt-4 text-lg text-gray-700 font-medium">Loading candidate details...</p>
                </div>
            </div>
        );
    }

    if (error || !candidate || !job) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center px-4">
                <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Unable to Load Details</h3>
                    <p className="text-gray-600 mb-6">{error || 'Candidate or job information not found'}</p>
                    <Link 
                        to="/shortlist" 
                        className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                        ← Back to Shortlist
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                    {/* Header with Gradient Bar */}
                    <div className="h-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
                    
                    <div className="p-8">
                        {/* Back Button */}
                        <div className="mb-8">
                            <Link 
                                to="/shortlist" 
                                className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 transition"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                </svg>
                                Back to Shortlist
                            </Link>
                        </div>

                        <div className="flex flex-col lg:flex-row gap-8">
                            {/* Left Column - Candidate Details */}
                            <div className="lg:w-1/2">
                                {/* Candidate Card */}
                                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200 mb-6">
                                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                        Applicant Details
                                    </h2>
                                    
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                                                {candidate.userName?.charAt(0) || 'U'}
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-900">{candidate.userName}</h3>
                                                <p className="text-gray-600">{candidate.userEmail}</p>
                                            </div>
                                        </div>
                                        
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="bg-white rounded-xl p-4 border border-gray-200">
                                                <p className="text-sm text-gray-500 mb-1">Gender</p>
                                                <p className="font-medium text-gray-900">{candidate.gender || 'Not specified'}</p>
                                            </div>
                                            <div className="bg-white rounded-xl p-4 border border-gray-200">
                                                <p className="text-sm text-gray-500 mb-1">Location</p>
                                                <p className="font-medium text-gray-900">{candidate.address || 'Not specified'}</p>
                                            </div>
                                        </div>
                                        
                                        {candidate.skills && (
                                            <div className="bg-white rounded-xl p-4 border border-gray-200">
                                                <p className="text-sm text-gray-500 mb-2">Skills</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {Array.isArray(candidate.skills) ? 
                                                        candidate.skills.map((skill, index) => (
                                                            <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                                                                {skill}
                                                            </span>
                                                        ))
                                                        :
                                                        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                                                            {candidate.skills}
                                                        </span>
                                                    }
                                                </div>
                                            </div>
                                        )}
                                        
                                        {candidate.resume && (
                                            <div className="bg-white rounded-xl p-4 border border-gray-200">
                                                <p className="text-sm text-gray-500 mb-2">Resume</p>
                                                <a 
                                                    href={candidate.resume} 
                                                    target="_blank" 
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 hover:underline"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                    </svg>
                                                    View Resume
                                                </a>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                
                                {/* Application Status */}
                                {application && (
                                    <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-6 border border-green-200">
                                        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            Application Status
                                        </h3>
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm text-gray-600">Current Status</p>
                                                <p className="text-lg font-bold text-green-700 capitalize">
                                                    {application.applicationStatus || 'Pending'}
                                                </p>
                                            </div>
                                            {application.appliedAt && (
                                                <div className="text-right">
                                                    <p className="text-sm text-gray-600">Applied on</p>
                                                    <p className="text-sm font-medium text-gray-900">
                                                        {new Date(application.appliedAt).toLocaleDateString()}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Right Column - Job Details & Feedback */}
                            <div className="lg:w-1/2">
                                {/* Job Card */}
                                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border border-purple-200 mb-6">
                                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                        Job Role Details
                                    </h2>
                                    
                                    <div className="space-y-4">
                                        <div className="bg-white rounded-xl p-4 border border-gray-200">
                                            <h3 className="text-xl font-bold text-gray-900 mb-2">{job.jobTitle}</h3>
                                            <p className="text-gray-600">{job.company || 'Company not specified'}</p>
                                        </div>
                                        
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="bg-white rounded-xl p-4 border border-gray-200">
                                                <p className="text-sm text-gray-500 mb-1">Location</p>
                                                <p className="font-medium text-gray-900">{job.location}</p>
                                            </div>
                                            <div className="bg-white rounded-xl p-4 border border-gray-200">
                                                <p className="text-sm text-gray-500 mb-1">Employment Type</p>
                                                <p className="font-medium text-gray-900">{job.employmentType}</p>
                                            </div>
                                            <div className="bg-white rounded-xl p-4 border border-gray-200">
                                                <p className="text-sm text-gray-500 mb-1">Salary</p>
                                                <p className="font-medium text-green-600">{job.salary}</p>
                                            </div>
                                            <div className="bg-white rounded-xl p-4 border border-gray-200">
                                                <p className="text-sm text-gray-500 mb-1">Posted</p>
                                                <p className="font-medium text-gray-900">
                                                    {job.createdAt ? new Date(job.createdAt).toLocaleDateString() : 'Recently'}
                                                </p>
                                            </div>
                                        </div>
                                        
                                        {job.description && (
                                            <div className="bg-white rounded-xl p-4 border border-gray-200">
                                                <p className="text-sm text-gray-500 mb-2">Job Description</p>
                                                <p className="text-gray-700">{job.description}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                
                                {/* Candidate Feedback */}
                                {application && application.candidateFeedback && (
                                    <div className="bg-gradient-to-br from-yellow-50 to-orange-100 rounded-2xl p-6 border border-yellow-200">
                                        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                            <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                                            </svg>
                                            Candidate Feedback
                                        </h3>
                                        
                                        {Array.isArray(application.candidateFeedback) && application.candidateFeedback.length > 0 ? (
                                            <div className="space-y-4">
                                                {application.candidateFeedback.map((feedback, index) => (
                                                    <div key={index} className="bg-white rounded-xl p-4 border border-gray-200">
                                                        {feedback.question && (
                                                            <p className="font-medium text-gray-900 mb-2">
                                                                {index + 1}. {feedback.question}
                                                            </p>
                                                        )}
                                                        {feedback.answer && (
                                                            <div className="flex items-center gap-2">
                                                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                                    feedback.answer === 'Yes' 
                                                                        ? 'bg-green-100 text-green-800'
                                                                        : 'bg-red-100 text-red-800'
                                                                }`}>
                                                                    {feedback.answer}
                                                                </span>
                                                                {feedback.answer === 'Yes' ? (
                                                                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                                                    </svg>
                                                                ) : (
                                                                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                                                    </svg>
                                                                )}
                                                            </div>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-gray-600 text-center py-4">
                                                No feedback available from the candidate.
                                            </p>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition shadow-lg">
                                Schedule Interview
                            </button>
                            <button className="px-8 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition shadow-lg">
                                Mark as Hired
                            </button>
                            <button className="px-8 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition">
                                Send Message
                            </button>
                            <button className="px-8 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition shadow-lg">
                                Reject Application
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};