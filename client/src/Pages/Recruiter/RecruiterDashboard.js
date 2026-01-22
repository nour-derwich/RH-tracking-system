import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export const RecruiterDashboard = () => {
    const [loginData, setLoginData] = useState(null);
    const [recruiterAssignments, setRecruiterAssignments] = useState([]);
    const [applications, setApplications] = useState([]);
    const [stats, setStats] = useState({
        totalAssignments: 0,
        pendingReviews: 0,
        completedReviews: 0
    });
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    // Get logged-in user data
    useEffect(() => {
        try {
            const token = localStorage.getItem("user");
            if (token) {
                const user = JSON.parse(token);
                setLoginData(Array.isArray(user) ? user[0] : user);
            }
        } catch (error) {
            console.error("Error parsing user data:", error);
            setError("Failed to load user data");
        }
    }, []);

    // Fetch recruiter assignments and applications
    useEffect(() => {
        const fetchRecruiterData = async () => {
            if (!loginData || !loginData.id && !loginData._id) return;

            try {
                setIsLoading(true);
                const recruiterId = loginData.id || loginData._id;

                // Fetch recruiter assignments
                const recruiterResponse = await fetch(
                    `http://localhost:8080/recruiters/all-recruiter?userId=${recruiterId}`
                );
                const recruiterResult = await recruiterResponse.json();
                const assignments = Array.isArray(recruiterResult) 
                    ? recruiterResult 
                    : (recruiterResult.data || []);

                setRecruiterAssignments(assignments);

                // Fetch applications for assigned jobs
                if (assignments.length > 0) {
                    const allApplications = [];
                    
                    for (const assignment of assignments) {
                        const jobId = assignment.jobId || assignment.job?.id;
                        if (jobId) {
                            try {
                                const appResponse = await fetch(
                                    `http://localhost:8080/applications/job/${jobId}?status=pending`
                                );
                                const appResult = await appResponse.json();
                                const apps = Array.isArray(appResult) 
                                    ? appResult 
                                    : (appResult.data || []);
                                
                                allApplications.push(...apps);
                            } catch (err) {
                                console.error(`Error fetching applications for job ${jobId}:`, err);
                            }
                        }
                    }

                    setApplications(allApplications);

                    // Calculate stats
                    setStats({
                        totalAssignments: assignments.length,
                        pendingReviews: allApplications.length,
                        completedReviews: 0 // You can calculate this based on reviewed applications
                    });
                }

                setIsLoading(false);
            } catch (error) {
                console.error('Error fetching recruiter data:', error);
                setError('Failed to load dashboard data');
                setIsLoading(false);
            }
        };

        fetchRecruiterData();
    }, [loginData]);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-indigo-600 border-t-transparent"></div>
                    <p className="mt-4 text-lg text-gray-700 font-medium">Loading your dashboard...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center px-4">
                <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Oops! Something went wrong</h3>
                    <p className="text-gray-600">{error}</p>
                    <button 
                        onClick={() => window.location.reload()} 
                        className="mt-6 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="mb-12">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                            {loginData?.userName?.charAt(0).toUpperCase() || 'R'}
                        </div>
                        <div>
                            <h1 className="text-4xl font-bold text-gray-900">
                                Welcome back, {loginData?.userName || 'Recruiter'}!
                            </h1>
                            <p className="text-lg text-gray-600 mt-1">
                                Here's what needs your attention today
                            </p>
                        </div>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 transform hover:scale-105 transition">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 font-medium">Assigned Jobs</p>
                                <p className="text-3xl font-bold text-gray-900">{stats.totalAssignments}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 transform hover:scale-105 transition">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 font-medium">Pending Reviews</p>
                                <p className="text-3xl font-bold text-gray-900">{stats.pendingReviews}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 transform hover:scale-105 transition">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 font-medium">Completed</p>
                                <p className="text-3xl font-bold text-gray-900">{stats.completedReviews}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Assigned Jobs */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                    </svg>
                                </div>
                                <h2 className="text-xl font-bold text-gray-900">Your Assignments</h2>
                            </div>

                            <div className="space-y-3 max-h-96 overflow-y-auto">
                                {recruiterAssignments.length === 0 ? (
                                    <div className="text-center py-8">
                                        <p className="text-gray-500">No assignments yet</p>
                                    </div>
                                ) : (
                                    recruiterAssignments.map((assignment, index) => (
                                        <div 
                                            key={assignment.id || index} 
                                            className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-100 hover:shadow-md transition"
                                        >
                                            <h3 className="font-bold text-gray-900 mb-1">
                                                {assignment.job?.jobTitle || 'Unknown Position'}
                                            </h3>
                                            <p className="text-sm text-gray-600 flex items-center gap-1">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                </svg>
                                                {assignment.job?.location || 'N/A'}
                                            </p>
                                            <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${
                                                assignment.isActive 
                                                    ? 'bg-green-100 text-green-800' 
                                                    : 'bg-gray-100 text-gray-800'
                                            }`}>
                                                {assignment.isActive ? 'Active' : 'Inactive'}
                                            </span>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Candidates to Review */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
                            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4">
                                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                    Candidates Awaiting Review
                                </h2>
                            </div>

                            {applications.length === 0 ? (
                                <div className="p-12 text-center">
                                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">All caught up!</h3>
                                    <p className="text-gray-600">No pending candidate reviews at the moment.</p>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    {/* Desktop Table */}
                                    <table className="w-full hidden md:table">
                                        <thead className="bg-gray-50 border-b border-gray-200">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">
                                                    Candidate
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">
                                                    Position
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase">
                                                    Applied
                                                </th>
                                                <th className="px-6 py-3 text-center text-xs font-bold text-gray-700 uppercase">
                                                    Action
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-200">
                                            {applications.map((application, index) => (
                                                <CandidateRow 
                                                    key={application.id || application._id || index} 
                                                    application={application} 
                                                />
                                            ))}
                                        </tbody>
                                    </table>

                                    {/* Mobile Cards */}
                                    <div className="md:hidden divide-y divide-gray-200">
                                        {applications.map((application, index) => (
                                            <CandidateMobileCard 
                                                key={application.id || application._id || index} 
                                                application={application} 
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Desktop row component
function CandidateRow({ application }) {
    const candidate = application.candidate || {};
    const job = application.job || {};
    const candidateId = candidate.id || candidate._id;
    const appliedDate = application.appliedAt || application.createdAt;

    return (
        <tr className="hover:bg-indigo-50 transition-colors">
            <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full flex items-center justify-center text-white font-bold">
                        {candidate.userName?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <div>
                        <p className="text-sm font-bold text-gray-900">
                            {candidate.userName || 'Unknown Candidate'}
                        </p>
                        <p className="text-xs text-gray-500">{candidate.userEmail || 'N/A'}</p>
                    </div>
                </div>
            </td>
            <td className="px-6 py-4">
                <p className="text-sm font-semibold text-gray-900">{job.jobTitle || 'N/A'}</p>
                <p className="text-xs text-gray-500">{job.location || ''}</p>
            </td>
            <td className="px-6 py-4">
                <p className="text-sm text-gray-700">
                    {appliedDate ? new Date(appliedDate).toLocaleDateString() : 'N/A'}
                </p>
            </td>
            <td className="px-6 py-4 text-center">
                <Link to={`/candidate/${candidateId}`}>
                    <button className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-indigo-700 hover:to-purple-700 transition transform hover:scale-105">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        Review
                    </button>
                </Link>
            </td>
        </tr>
    );
}

// Mobile card component
function CandidateMobileCard({ application }) {
    const candidate = application.candidate || {};
    const job = application.job || {};
    const candidateId = candidate.id || candidate._id;
    const appliedDate = application.appliedAt || application.createdAt;

    return (
        <div className="p-6 hover:bg-indigo-50 transition-colors">
            <div className="flex items-start gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    {candidate.userName?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                        {candidate.userName || 'Unknown Candidate'}
                    </h3>
                    <p className="text-sm text-gray-600 truncate">{candidate.userEmail || 'N/A'}</p>
                </div>
            </div>
            
            <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="font-semibold text-gray-700">{job.jobTitle || 'N/A'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>Applied: {appliedDate ? new Date(appliedDate).toLocaleDateString() : 'N/A'}</span>
                </div>
            </div>
            
            <Link to={`/candidate/${candidateId}`}>
                <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    Review Candidate
                </button>
            </Link>
        </div>
    );
}