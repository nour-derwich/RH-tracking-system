import React, { useEffect, useState } from 'react'
import { Briefcase, MapPin, Clock, TrendingUp, FileText, CheckCircle, XCircle, AlertCircle, Search, Filter, Calendar, ExternalLink, Trash2 } from 'lucide-react';

export const MyJobs = () => {
    
    const [applications, setApplications] = useState([
        {
            id: 1,
            jobTitle: "Web Developer",
            companyName: "Tech Corp",
            employmentType: "Full Time",
            location: "Hyderabad",
            appliedDate: "2024-01-15",
            status: "Under Review",
            salary: "$60,000 - $80,000"
        },
        {
            id: 2,
            jobTitle: "Data Analyst",
            companyName: "Analytics Inc",
            employmentType: "Part Time",
            location: "Mumbai",
            appliedDate: "2024-01-10",
            status: "Interview Scheduled",
            salary: "$45,000 - $55,000"
        },
        {
            id: 3,
            jobTitle: "Full Stack Developer",
            companyName: "Innovation Labs",
            employmentType: "Full Time",
            location: "Delhi",
            appliedDate: "2024-01-05",
            status: "Accepted",
            salary: "$70,000 - $90,000"
        },
        {
            id: 4,
            jobTitle: "UI/UX Designer",
            companyName: "Creative Studio",
            employmentType: "Contract",
            location: "Bangalore",
            appliedDate: "2024-01-20",
            status: "Rejected",
            salary: "$50,000 - $65,000"
        },
        {
            id: 5,
            jobTitle: "Backend Engineer",
            companyName: "Cloud Systems",
            employmentType: "Full Time",
            location: "Pune",
            appliedDate: "2024-01-18",
            status: "Under Review",
            salary: "$65,000 - $85,000"
        }
    ]);

    const [loginData, setLoginData] = useState(null);
    const [filterStatus, setFilterStatus] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    
    useEffect(() => {
        let token = localStorage.getItem("user");
        if (token) {
            const user = JSON.parse(token);
            setLoginData(user[0]);
            console.log(user);
        }
    }, []);

    const getStatusColor = (status) => {
        switch(status.toLowerCase()) {
            case 'accepted':
                return 'bg-green-100 text-green-800 border-green-200';
            case 'rejected':
                return 'bg-red-100 text-red-800 border-red-200';
            case 'interview scheduled':
                return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'under review':
                return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    const getStatusIcon = (status) => {
        switch(status.toLowerCase()) {
            case 'accepted':
                return <CheckCircle className="w-4 h-4" />;
            case 'rejected':
                return <XCircle className="w-4 h-4" />;
            case 'interview scheduled':
                return <Calendar className="w-4 h-4" />;
            case 'under review':
                return <AlertCircle className="w-4 h-4" />;
            default:
                return <FileText className="w-4 h-4" />;
        }
    };

    const filteredApplications = applications.filter(app => {
        const matchesStatus = filterStatus === 'all' || app.status.toLowerCase() === filterStatus.toLowerCase();
        const matchesSearch = app.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            app.companyName.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesStatus && matchesSearch;
    });

    const stats = {
        total: applications.length,
        underReview: applications.filter(a => a.status === 'Under Review').length,
        interviews: applications.filter(a => a.status === 'Interview Scheduled').length,
        accepted: applications.filter(a => a.status === 'Accepted').length
    };

    const handleViewDetails = (id) => {
        console.log('View job details:', id);
        // In your actual app: navigate to `/job/${id}`
    };

    const handleWithdraw = (id) => {
        if (window.confirm('Are you sure you want to withdraw this application?')) {
            setApplications(prev => prev.filter(app => app.id !== id));
        }
    };

    return (
        <div className='min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                
                {/* Header Section */}
                <div className='mb-8'>
                    <div className='flex items-center gap-4 mb-6'>
                        <div className='w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg'>
                            <Briefcase className="w-7 h-7 text-white" />
                        </div>
                        <div>
                            <h1 className='text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent'>
                                My Applications
                            </h1>
                            <p className='text-gray-600 mt-1'>Track and manage all your job applications</p>
                        </div>
                    </div>

                    {/* Stats Cards */}
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8'>
                        <div className='bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition'>
                            <div className='flex items-center justify-between'>
                                <div>
                                    <p className='text-gray-600 text-sm font-medium'>Total Applications</p>
                                    <p className='text-3xl font-bold text-gray-800 mt-2'>{stats.total}</p>
                                </div>
                                <div className='w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center'>
                                    <FileText className="w-6 h-6 text-blue-600" />
                                </div>
                            </div>
                        </div>

                        <div className='bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition'>
                            <div className='flex items-center justify-between'>
                                <div>
                                    <p className='text-gray-600 text-sm font-medium'>Under Review</p>
                                    <p className='text-3xl font-bold text-yellow-600 mt-2'>{stats.underReview}</p>
                                </div>
                                <div className='w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center'>
                                    <AlertCircle className="w-6 h-6 text-yellow-600" />
                                </div>
                            </div>
                        </div>

                        <div className='bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition'>
                            <div className='flex items-center justify-between'>
                                <div>
                                    <p className='text-gray-600 text-sm font-medium'>Interviews</p>
                                    <p className='text-3xl font-bold text-blue-600 mt-2'>{stats.interviews}</p>
                                </div>
                                <div className='w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center'>
                                    <Calendar className="w-6 h-6 text-blue-600" />
                                </div>
                            </div>
                        </div>

                        <div className='bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition'>
                            <div className='flex items-center justify-between'>
                                <div>
                                    <p className='text-gray-600 text-sm font-medium'>Accepted</p>
                                    <p className='text-3xl font-bold text-green-600 mt-2'>{stats.accepted}</p>
                                </div>
                                <div className='w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center'>
                                    <CheckCircle className="w-6 h-6 text-green-600" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Search and Filter */}
                    <div className='bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-6'>
                        <div className='flex flex-col md:flex-row gap-4'>
                            <div className='flex-1 relative'>
                                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type='text'
                                    placeholder='Search jobs or companies...'
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className='w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition outline-none'
                                />
                            </div>
                            <div className='relative'>
                                <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <select
                                    value={filterStatus}
                                    onChange={(e) => setFilterStatus(e.target.value)}
                                    className='pl-12 pr-8 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition outline-none bg-white appearance-none cursor-pointer min-w-[200px]'
                                >
                                    <option value='all'>All Status</option>
                                    <option value='under review'>Under Review</option>
                                    <option value='interview scheduled'>Interview Scheduled</option>
                                    <option value='accepted'>Accepted</option>
                                    <option value='rejected'>Rejected</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Applications List */}
                <div className='space-y-4'>
                    {filteredApplications.length > 0 ? (
                        filteredApplications.map((application) => (
                            <ApplicationCard 
                                key={application.id} 
                                application={application} 
                                getStatusColor={getStatusColor} 
                                getStatusIcon={getStatusIcon}
                                onViewDetails={handleViewDetails}
                                onWithdraw={handleWithdraw}
                            />
                        ))
                    ) : (
                        <div className='bg-white rounded-2xl p-12 shadow-lg border border-gray-100 text-center'>
                            <div className='w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4'>
                                <FileText className="w-10 h-10 text-gray-400" />
                            </div>
                            <h3 className='text-xl font-bold text-gray-800 mb-2'>No Applications Found</h3>
                            <p className='text-gray-600 mb-6'>Try adjusting your search or filter criteria</p>
                            <button className='inline-block px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-lg transition'>
                                Browse Jobs
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

function ApplicationCard({ application, getStatusColor, getStatusIcon, onViewDetails, onWithdraw }) {
    return (
        <div className='bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-[1.01]'>
            <div className='flex flex-col lg:flex-row lg:items-center justify-between gap-6'>
                {/* Left Section - Job Info */}
                <div className='flex-1'>
                    <div className='flex items-start gap-4'>
                        <div className='w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md'>
                            <Briefcase className="w-7 h-7 text-white" />
                        </div>
                        <div className='flex-1'>
                            <h3 className='text-xl font-bold text-gray-800 mb-1 hover:text-blue-600 transition cursor-pointer'>
                                {application.jobTitle}
                            </h3>
                            <p className='text-gray-600 font-medium mb-3'>{application.companyName}</p>
                            
                            <div className='flex flex-wrap gap-3'>
                                <div className='flex items-center gap-1.5 text-gray-600 text-sm'>
                                    <Clock className="w-4 h-4 text-blue-600" />
                                    <span>{application.employmentType}</span>
                                </div>
                                <div className='flex items-center gap-1.5 text-gray-600 text-sm'>
                                    <MapPin className="w-4 h-4 text-blue-600" />
                                    <span>{application.location}</span>
                                </div>
                                <div className='flex items-center gap-1.5 text-gray-600 text-sm'>
                                    <TrendingUp className="w-4 h-4 text-blue-600" />
                                    <span>{application.salary}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Section - Status & Actions */}
                <div className='flex flex-col items-end gap-4'>
                    <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 font-semibold text-sm ${getStatusColor(application.status)}`}>
                        {getStatusIcon(application.status)}
                        <span>{application.status}</span>
                    </div>
                    
                    <div className='text-right'>
                        <p className='text-xs text-gray-500 mb-3'>Applied on {new Date(application.appliedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                        
                        <div className='flex gap-2'>
                            <button 
                                onClick={() => onViewDetails(application.id)}
                                className='flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 font-semibold rounded-xl hover:bg-blue-200 transition text-sm'
                            >
                                <ExternalLink className="w-4 h-4" />
                                View Details
                            </button>
                            <button 
                                onClick={() => onWithdraw(application.id)}
                                className='flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 font-semibold rounded-xl hover:bg-red-200 transition text-sm'
                            >
                                <Trash2 className="w-4 h-4" />
                                Withdraw
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}