import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import LogoURL from '../../assets/img/logo.jpeg';
import { useForm } from 'react-hook-form';
import SimilarJobs from '../SimilarJobs';

const JobDetails = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { id } = useParams();
    
    const [job, setJob] = useState(null);
    const [file, setFile] = useState(null);
    const [loginData, setLoginData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [hasApplied, setHasApplied] = useState(false);
    
    // Match score states
    const [matchScore, setMatchScore] = useState(null);
    const [isCalculatingMatch, setIsCalculatingMatch] = useState(false);
    const [showMatchDetails, setShowMatchDetails] = useState(false);

    // Get logged-in user
    useEffect(() => {
        try {
            const token = localStorage.getItem("user");
            if (token) {
                const user = JSON.parse(token);
                setLoginData(Array.isArray(user) ? user[0] : user);
            }
        } catch (error) {
            console.error("Error parsing user data:", error);
        }
    }, []);

    // Fetch job details
    useEffect(() => {
        const fetchJobDetails = async () => {
            try {
                setIsLoading(true);
                const response = await fetch(`http://localhost:8080/jobs/current-job/${id}`);
                
                if (!response.ok) throw new Error('Job not found');
                
                const result = await response.json();
                
                if (result.success && result.data) {
                    setJob(result.data);
                } else {
                    throw new Error(result.message || 'Failed to load job');
                }
                
                setIsLoading(false);
            } catch (error) {
                console.error('Error fetching job:', error);
                setError(error.message || 'Failed to load job details');
                setIsLoading(false);
            }
        };

        if (id) fetchJobDetails();
    }, [id]);

    // Check if user has already applied
    useEffect(() => {
        const checkApplication = async () => {
            if (!job || !loginData) return;

            try {
                const userId = loginData.id || loginData._id;
                const jobId = job.id;
                
                if (!jobId) return;

                const response = await fetch(
                    `http://localhost:8080/applications/candidate/${userId}?jobId=${jobId}`
                );
                
                if (response.ok) {
                    const result = await response.json();
                    let applications = Array.isArray(result) ? result : 
                                      Array.isArray(result.data) ? result.data : [];
                    
                    setHasApplied(applications.length > 0);
                }
            } catch (error) {
                console.error('Error checking application:', error);
            }
        };

        checkApplication();
    }, [job, loginData]);

    // Calculate match score
    useEffect(() => {
        const calculateMatch = async () => {
            if (!job || !loginData || !loginData.id) return;

            try {
                setIsCalculatingMatch(true);
                const response = await fetch('http://localhost:8080/jobs/calculate-match', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        jobId: job.id,
                        candidateId: loginData.id
                    })
                });

                if (response.ok) {
                    const result = await response.json();
                    if (result.success) {
                        setMatchScore(result.data);
                    }
                }
            } catch (error) {
                console.error('Error calculating match:', error);
            } finally {
                setIsCalculatingMatch(false);
            }
        };

        calculateMatch();
    }, [job, loginData]);

    const handleFileUpload = async (e) => {
        const selectedFile = e.target.files[0];
        if (!selectedFile) return;

        setFile(selectedFile);
        const formData = new FormData();
        formData.append("resume", selectedFile);

        try {
            const userId = loginData?.id || loginData?._id;
            const response = await fetch(`http://localhost:8080/files/uploads/resume/${userId}`, {
                method: "POST",
                body: formData,
            });

            const result = await response.json();
            
            if (response.ok) {
                console.log("Resume uploaded:", result);
            } else {
                alert("Failed to upload resume");
            }
        } catch (error) {
            console.error("Error uploading resume:", error);
            alert("Error uploading resume");
        }
    };

    const onSubmit = async (data) => {
        if (!file) {
            alert("Please upload your resume first");
            return;
        }

        if (job && job.id) {
            window.location.href = `/application-form/${job.id}`;
        } else {
            alert("Job information not available");
        }
    };

    const getMatchColor = (percentage) => {
        if (percentage >= 75) return 'text-green-600 bg-green-100 border-green-300';
        if (percentage >= 50) return 'text-yellow-600 bg-yellow-100 border-yellow-300';
        return 'text-red-600 bg-red-100 border-red-300';
    };

    const getAcceptanceColor = (probability) => {
        if (probability >= 70) return 'from-green-500 to-green-600';
        if (probability >= 40) return 'from-yellow-500 to-orange-500';
        return 'from-red-500 to-red-600';
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent"></div>
                    <p className="mt-4 text-lg text-gray-700 font-medium">Loading job details...</p>
                </div>
            </div>
        );
    }

    if (error || !job) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center px-4">
                <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Job Not Found</h3>
                    <p className="text-gray-600 mb-6">{error || 'The job you are looking for does not exist.'}</p>
                    <Link to="/jobs" className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                        Browse All Jobs
                    </Link>
                </div>
            </div>
        );
    }

    const postedDate = job.createdAt ? new Date(job.createdAt).toLocaleDateString() : 'Recently';

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Match Score Card */}
                {matchScore && (
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 mb-8">
                        <div className={`h-3 bg-gradient-to-r ${getAcceptanceColor(matchScore.acceptanceProbability)}`}></div>
                        
                        <div className="p-8">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                                    <svg className="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                    </svg>
                                    Your Match Analysis
                                </h2>
                                
                                {isCalculatingMatch && (
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <div className="animate-spin h-4 w-4 border-2 border-blue-600 border-t-transparent rounded-full"></div>
                                        Analyzing...
                                    </div>
                                )}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                {/* Match Percentage */}
                                <div className={`border-2 rounded-xl p-6 ${getMatchColor(matchScore.matchPercentage)}`}>
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-sm font-semibold">Job Match</span>
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <div className="text-4xl font-bold mb-2">{matchScore.matchPercentage}%</div>
                                    <div className="w-full bg-white bg-opacity-50 rounded-full h-2">
                                        <div 
                                            className="h-2 rounded-full transition-all duration-1000"
                                            style={{ 
                                                width: `${matchScore.matchPercentage}%`,
                                                backgroundColor: 'currentColor'
                                            }}
                                        ></div>
                                    </div>
                                </div>

                                {/* Acceptance Probability */}
                                <div className="border-2 border-purple-300 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-sm font-semibold text-purple-900">Acceptance Probability</span>
                                        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                    </div>
                                    <div className="text-4xl font-bold text-purple-900 mb-2">{matchScore.acceptanceProbability}%</div>
                                    <div className="w-full bg-white bg-opacity-50 rounded-full h-2">
                                        <div 
                                            className={`h-2 rounded-full bg-gradient-to-r ${getAcceptanceColor(matchScore.acceptanceProbability)} transition-all duration-1000`}
                                            style={{ width: `${matchScore.acceptanceProbability}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>

                            {/* Toggle Details Button */}
                            <button
                                onClick={() => setShowMatchDetails(!showMatchDetails)}
                                className="w-full py-3 px-4 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium text-gray-700 transition flex items-center justify-center gap-2"
                            >
                                {showMatchDetails ? 'Hide' : 'Show'} Detailed Analysis
                                <svg 
                                    className={`w-5 h-5 transition-transform ${showMatchDetails ? 'rotate-180' : ''}`} 
                                    fill="none" 
                                    stroke="currentColor" 
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {/* Detailed Analysis */}
                            {showMatchDetails && (
                                <div className="mt-6 space-y-6 pt-6 border-t border-gray-200">
                                    {/* Skills Match */}
                                    <div className="bg-blue-50 rounded-xl p-5">
                                        <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                            </svg>
                                            Skills Match ({matchScore.skillsMatch.matchPercentage}%)
                                        </h3>
                                        {matchScore.skillsMatch.matchingSkills.length > 0 ? (
                                            <div className="flex flex-wrap gap-2">
                                                {matchScore.skillsMatch.matchingSkills.map((skill, index) => (
                                                    <span key={index} className="px-3 py-1 bg-blue-600 text-white rounded-full text-sm font-medium">
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-gray-600 text-sm">No matching skills found. Consider building relevant skills.</p>
                                        )}
                                    </div>

                                    {/* Strength Areas */}
                                    {matchScore.strengthAreas.length > 0 && (
                                        <div className="bg-green-50 rounded-xl p-5">
                                            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                Your Strengths
                                            </h3>
                                            <ul className="space-y-2">
                                                {matchScore.strengthAreas.map((area, index) => (
                                                    <li key={index} className="flex items-start gap-2 text-gray-700">
                                                        <span className="text-green-600 mt-1">✓</span>
                                                        <span>{area}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Improvement Areas */}
                                    {matchScore.improvementAreas.length > 0 && (
                                        <div className="bg-yellow-50 rounded-xl p-5">
                                            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                                <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                                </svg>
                                                Areas for Improvement
                                            </h3>
                                            <ul className="space-y-2">
                                                {matchScore.improvementAreas.map((area, index) => (
                                                    <li key={index} className="flex items-start gap-2 text-gray-700">
                                                        <span className="text-yellow-600 mt-1">⚠</span>
                                                        <span>{area}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Recommendations */}
                                    {matchScore.recommendations.length > 0 && (
                                        <div className="bg-purple-50 rounded-xl p-5">
                                            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                                </svg>
                                                Recommendations
                                            </h3>
                                            <ul className="space-y-2">
                                                {matchScore.recommendations.map((rec, index) => (
                                                    <li key={index} className="flex items-start gap-2 text-gray-700">
                                                        <span className="text-purple-600 mt-1">💡</span>
                                                        <span>{rec}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Main Job Card */}
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 mb-12">
                    <div className="h-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
                    
                    <div className="p-8 md:p-12">
                        {/* Company & Job Header */}
                        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8">
                            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center shadow-lg flex-shrink-0">
                                <img src={LogoURL} alt="Company Logo" className="w-20 h-20 rounded-xl object-cover" />
                            </div>
                            
                            <div className="flex-1 text-center md:text-left">
                                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                                    {job.jobTitle || 'Untitled Position'}
                                </h1>
                                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-3">
                                    <span className="inline-flex items-center text-lg text-gray-600 font-medium">
                                        <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                        {job.company || 'Humgrow.com'}
                                    </span>
                                    <span className="text-gray-400">•</span>
                                    <span className="inline-flex items-center text-sm text-gray-500">
                                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        Posted {postedDate}
                                    </span>
                                </div>
                                
                                {hasApplied && (
                                    <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        Already Applied
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Job Stats Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 text-center border border-blue-200 transform hover:scale-105 transition">
                                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <h3 className="text-xs font-semibold text-gray-600 mb-1">Job Type</h3>
                                <p className="text-lg font-bold text-gray-900">{job.employmentType || 'Not specified'}</p>
                            </div>

                            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 text-center border border-green-200 transform hover:scale-105 transition">
                                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-xs font-semibold text-gray-600 mb-1">Salary</h3>
                                <p className="text-lg font-bold text-gray-900">{job.salary || 'Not specified'}</p>
                            </div>

                            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 text-center border border-purple-200 transform hover:scale-105 transition">
                                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-xs font-semibold text-gray-600 mb-1">Location</h3>
                                <p className="text-lg font-bold text-gray-900">{job.location || 'Not specified'}</p>
                            </div>

                            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 text-center border border-orange-200 transform hover:scale-105 transition">
                                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-xs font-semibold text-gray-600 mb-1">Applicants</h3>
                                <p className="text-lg font-bold text-gray-900">{job.applicants?.length || 0}</p>
                            </div>
                        </div>

                        {/* Job Description */}
                        <div className="bg-gray-50 rounded-2xl p-8 mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                Job Description
                            </h2>
                            <p className="text-gray-700 leading-relaxed text-justify whitespace-pre-line">
                                {job.description || 'No description provided.'}
                            </p>
                        </div>

                        {/* Requirements Section */}
                        {job.requirements && (
                            <div className="bg-blue-50 rounded-2xl p-8 mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                                    </svg>
                                    Requirements
                                </h2>
                                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                                    {job.requirements}
                                </p>
                            </div>
                        )}

                        {/* Benefits Section */}
                        {job.benefits && (
                            <div className="bg-green-50 rounded-2xl p-8 mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                                    </svg>
                                    Benefits & Perks
                                </h2>
                                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                                    {job.benefits}
                                </p>
                            </div>
                        )}

                        {/* Application Form */}
                        {!hasApplied && (
                            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border-2 border-blue-200">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                    </svg>
                                    Apply for this Position
                                </h2>

                                <div className="space-y-6">
                                    {/* File Upload */}
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-3">
                                            Upload Your Resume <span className="text-red-600">*</span>
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="file"
                                                onChange={handleFileUpload}
                                                accept=".pdf,.doc,.docx"
                                                className="block w-full text-sm text-gray-700 file:mr-4 file:py-3 file:px-6 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-gradient-to-r file:from-blue-600 file:to-purple-600 file:text-white hover:file:from-blue-700 hover:file:to-purple-700 file:cursor-pointer border-2 border-dashed border-blue-300 rounded-lg p-4 bg-white cursor-pointer hover:border-blue-400 transition"
                                            />
                                        </div>
                                        
                                        {file && (
                                            <div className="mt-3 flex items-center gap-2 text-sm text-green-700 bg-green-50 px-4 py-2 rounded-lg">
                                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                                <span className="font-medium">{file.name}</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Submit Button */}
                                    <button
                                        onClick={handleSubmit(onSubmit)}
                                        disabled={!file}
                                        className="w-full md:w-auto px-12 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg rounded-xl hover:from-blue-700 hover:to-purple-700 transition transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg flex items-center justify-center gap-2"
                                    >
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        Apply Now
                                    </button>

                                    <p className="text-xs text-gray-600 text-center">
                                        By applying to this job, you agree to our{' '}
                                        <Link to="/terms" className="text-blue-600 hover:underline">terms and conditions</Link>.
                                    </p>
                                </div>
                            </div>
                        )}

                        {hasApplied && (
                            <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-8 text-center">
                                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">Application Submitted!</h3>
                                <p className="text-gray-600">
                                    You have already applied for this position. We'll review your application and get back to you soon.
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Similar Jobs */}
                <SimilarJobs />
            </div>
        </div>
    );
};

export default JobDetails;