import React, { useEffect, useState } from 'react'
import { User, Mail, MapPin, Briefcase, Award, Code, Globe, Github, Linkedin, FileText, Download, Upload, CheckCircle, TrendingUp, Calendar, Phone, Eye, Edit } from 'lucide-react'

export const UserProfile = () => {
    const [loading, setLoading] = useState(true)
    const [userData, setUserData] = useState(null)
    const [editing, setEditing] = useState(false)

    useEffect(() => {
        fetchUserProfile()
    }, [])

   const fetchUserProfile = async () => {
    try {
        const token = localStorage.getItem('token') || sessionStorage.getItem('token');
        
        if (!token) {
            console.error('No token found');
            setLoading(false);
            return;
        }

        const response = await fetch('http://localhost:8080/auth/profile', {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            credentials: 'include' // Important for cookies
        });
        
        if (response.status === 401) {
            // Token expired or invalid
            localStorage.removeItem('token');
            sessionStorage.removeItem('token');
            // Redirect to login
            window.location.href = '/login';
            return;
        }
        
        const data = await response.json();
        
        if (data.success) {
            setUserData(data.user);
        } else {
            console.error('Failed to fetch profile:', data.error);
        }
        setLoading(false);
    } catch (error) {
        console.error('Error fetching profile:', error);
        // Keep mock data for demo purposes
        setUserData({
            // ... your mock data ...
        });
        setLoading(false);
    }
}

    const getATSScoreColor = (score) => {
        if (score >= 80) return 'from-green-500 to-emerald-600'
        if (score >= 60) return 'from-yellow-500 to-orange-600'
        return 'from-red-500 to-pink-600'
    }

    const getATSScoreText = (score) => {
        if (score >= 80) return { text: 'Excellent', color: 'text-green-600' }
        if (score >= 60) return { text: 'Good', color: 'text-yellow-600' }
        return { text: 'Needs Improvement', color: 'text-red-600' }
    }

    if (loading) {
        return (
            <div className='min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center'>
                <div className='text-center'>
                    <div className='w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4'></div>
                    <p className='text-gray-600 font-medium'>Loading your profile...</p>
                </div>
            </div>
        )
    }

    if (!userData) {
        return (
            <div className='min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center'>
                <div className='text-center'>
                    <p className='text-gray-600 font-medium'>Failed to load profile</p>
                </div>
            </div>
        )
    }

    const scoreInfo = getATSScoreText(userData.atsScore)

    return (
        <div className='min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                
                {/* Header */}
                <div className='mb-8'>
                    <div className='flex items-center justify-between mb-6'>
                        <div className='flex items-center gap-4'>
                            <div className='w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg'>
                                <User className="w-7 h-7 text-white" />
                            </div>
                            <div>
                                <h1 className='text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent'>
                                    My Profile
                                </h1>
                                <p className='text-gray-600 mt-1'>Manage your personal information and resume</p>
                            </div>
                        </div>
                        <button 
                            onClick={() => setEditing(!editing)}
                            className='flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-lg transition'
                        >
                            <Edit className="w-5 h-5" />
                            Edit Profile
                        </button>
                    </div>
                </div>

                <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                    
                    {/* Left Column - Personal Info & ATS Score */}
                    <div className='lg:col-span-1 space-y-6'>
                        
                        {/* Profile Card */}
                        <div className='bg-white rounded-2xl p-8 shadow-lg border border-gray-100'>
                            <div className='text-center mb-6'>
                                <div className='w-24 h-24 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg'>
                                    <span className='text-3xl font-bold text-white'>
                                        {userData.userName.split(' ').map(n => n[0]).join('')}
                                    </span>
                                </div>
                                <h2 className='text-2xl font-bold text-gray-800'>{userData.userName}</h2>
                                <p className='text-gray-600 mt-1 capitalize'>{userData.role}</p>
                            </div>

                            <div className='space-y-4'>
                                <div className='flex items-center gap-3 text-gray-700'>
                                    <Mail className="w-5 h-5 text-blue-600" />
                                    <span className='text-sm'>{userData.userEmail}</span>
                                </div>
                                {userData.phone && (
                                    <div className='flex items-center gap-3 text-gray-700'>
                                        <Phone className="w-5 h-5 text-blue-600" />
                                        <span className='text-sm'>{userData.phone}</span>
                                    </div>
                                )}
                                <div className='flex items-start gap-3 text-gray-700'>
                                    <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
                                    <span className='text-sm'>{userData.address}</span>
                                </div>
                                <div className='flex items-center gap-3 text-gray-700'>
                                    <Briefcase className="w-5 h-5 text-blue-600" />
                                    <span className='text-sm'>{userData.experienceYears} years experience</span>
                                </div>
                            </div>

                            {/* Professional Links */}
                            <div className='mt-6 pt-6 border-t border-gray-200'>
                                <h3 className='text-sm font-semibold text-gray-800 mb-3'>Professional Links</h3>
                                <div className='space-y-2'>
                                    {userData.linkedinUrl && (
                                        <a href={userData.linkedinUrl} target='_blank' rel='noopener noreferrer' className='flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm'>
                                            <Linkedin className="w-4 h-4" />
                                            LinkedIn Profile
                                        </a>
                                    )}
                                    {userData.githubUrl && (
                                        <a href={userData.githubUrl} target='_blank' rel='noopener noreferrer' className='flex items-center gap-2 text-gray-700 hover:text-gray-900 text-sm'>
                                            <Github className="w-4 h-4" />
                                            GitHub Profile
                                        </a>
                                    )}
                                    {userData.portfolioUrl && (
                                        <a href={userData.portfolioUrl} target='_blank' rel='noopener noreferrer' className='flex items-center gap-2 text-purple-600 hover:text-purple-700 text-sm'>
                                            <Globe className="w-4 h-4" />
                                            Portfolio Website
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* ATS Score Card */}
                        <div className='bg-white rounded-2xl p-8 shadow-lg border border-gray-100'>
                            <div className='text-center'>
                                <h3 className='text-lg font-bold text-gray-800 mb-4'>ATS Compatibility Score</h3>
                                <div className='relative w-40 h-40 mx-auto'>
                                    <svg className='w-full h-full transform -rotate-90'>
                                        <circle
                                            cx='80'
                                            cy='80'
                                            r='70'
                                            stroke='#e5e7eb'
                                            strokeWidth='12'
                                            fill='none'
                                        />
                                        <circle
                                            cx='80'
                                            cy='80'
                                            r='70'
                                            stroke='url(#gradient)'
                                            strokeWidth='12'
                                            fill='none'
                                            strokeDasharray={`${(userData.atsScore / 100) * 440} 440`}
                                            strokeLinecap='round'
                                        />
                                        <defs>
                                            <linearGradient id='gradient' x1='0%' y1='0%' x2='100%' y2='0%'>
                                                <stop offset='0%' className={`${getATSScoreColor(userData.atsScore).includes('green') ? 'stop-green-500' : getATSScoreColor(userData.atsScore).includes('yellow') ? 'stop-yellow-500' : 'stop-red-500'}`} />
                                                <stop offset='100%' className={`${getATSScoreColor(userData.atsScore).includes('emerald') ? 'stop-emerald-600' : getATSScoreColor(userData.atsScore).includes('orange') ? 'stop-orange-600' : 'stop-pink-600'}`} />
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                    <div className='absolute inset-0 flex flex-col items-center justify-center'>
                                        <span className='text-4xl font-bold text-gray-800'>{userData.atsScore}</span>
                                        <span className='text-sm text-gray-600'>out of 100</span>
                                    </div>
                                </div>
                                <p className={`mt-4 text-lg font-semibold ${scoreInfo.color}`}>{scoreInfo.text}</p>
                                <p className='text-xs text-gray-500 mt-2'>Based on resume analysis by n8n AI</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Detailed Info */}
                    <div className='lg:col-span-2 space-y-6'>
                        
                        {/* CV/Resume Section */}
                        <div className='bg-white rounded-2xl p-8 shadow-lg border border-gray-100'>
                            <div className='flex items-center justify-between mb-6'>
                                <div className='flex items-center gap-3'>
                                    <div className='w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center'>
                                        <FileText className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <h3 className='text-xl font-bold text-gray-800'>Resume / CV</h3>
                                </div>
                                <button className='flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 font-semibold rounded-xl hover:bg-blue-200 transition text-sm'>
                                    <Upload className="w-4 h-4" />
                                    Update CV
                                </button>
                            </div>

                            {userData.cvUrl ? (
                                <div className='bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-200'>
                                    <div className='flex items-start gap-4'>
                                        <div className='w-16 h-16 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0'>
                                            <FileText className="w-8 h-8 text-red-600" />
                                        </div>
                                        <div className='flex-1'>
                                            <h4 className='font-bold text-gray-800 text-lg mb-1'>{userData.cvOriginalName}</h4>
                                            <div className='flex flex-wrap gap-4 text-sm text-gray-600 mb-4'>
                                                <span>Size: {(userData.cvSize / 1024 / 1024).toFixed(2)} MB</span>
                                                <span>•</span>
                                                <span>Type: PDF</span>
                                                <span>•</span>
                                                <span>Updated: {new Date(userData.lastCvUpdate).toLocaleDateString()}</span>
                                            </div>
                                            <div className='flex gap-3'>
                                                <a 
                                                    href={userData.cvUrl} 
                                                    target='_blank'
                                                    rel='noopener noreferrer'
                                                    className='flex items-center gap-2 px-4 py-2 bg-white text-blue-700 font-semibold rounded-lg hover:bg-gray-50 transition text-sm border border-blue-200'
                                                >
                                                    <Eye className="w-4 h-4" />
                                                    View CV
                                                </a>
                                                <a 
                                                    href={userData.cvUrl} 
                                                    download
                                                    className='flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition text-sm'
                                                >
                                                    <Download className="w-4 h-4" />
                                                    Download
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className='text-center py-8 border-2 border-dashed border-gray-300 rounded-xl'>
                                    <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                                    <p className='text-gray-600 mb-4'>No resume uploaded yet</p>
                                    <button className='px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-lg transition'>
                                        Upload Your Resume
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Skills Section */}
                        <div className='bg-white rounded-2xl p-8 shadow-lg border border-gray-100'>
                            <div className='flex items-center gap-3 mb-6'>
                                <div className='w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center'>
                                    <Code className="w-5 h-5 text-purple-600" />
                                </div>
                                <h3 className='text-xl font-bold text-gray-800'>Skills Extracted by AI</h3>
                            </div>
                            <div className='flex flex-wrap gap-3'>
                                {userData.skills.map((skill, idx) => (
                                    <span key={idx} className='px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 font-semibold rounded-xl border border-blue-200 text-sm'>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Education & Certifications */}
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                            <div className='bg-white rounded-2xl p-6 shadow-lg border border-gray-100'>
                                <div className='flex items-center gap-3 mb-4'>
                                    <div className='w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center'>
                                        <Award className="w-5 h-5 text-green-600" />
                                    </div>
                                    <h3 className='text-lg font-bold text-gray-800'>Education</h3>
                                </div>
                                <p className='text-gray-700 font-medium'>{userData.educationLevel}</p>
                            </div>

                            <div className='bg-white rounded-2xl p-6 shadow-lg border border-gray-100'>
                                <div className='flex items-center gap-3 mb-4'>
                                    <div className='w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center'>
                                        <CheckCircle className="w-5 h-5 text-yellow-600" />
                                    </div>
                                    <h3 className='text-lg font-bold text-gray-800'>Languages</h3>
                                </div>
                                <div className='flex flex-wrap gap-2'>
                                    {userData.languages.map((lang, idx) => (
                                        <span key={idx} className='px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium'>
                                            {lang}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Certifications */}
                        <div className='bg-white rounded-2xl p-8 shadow-lg border border-gray-100'>
                            <div className='flex items-center gap-3 mb-6'>
                                <div className='w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center'>
                                    <Award className="w-5 h-5 text-orange-600" />
                                </div>
                                <h3 className='text-xl font-bold text-gray-800'>Certifications</h3>
                            </div>
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                                {userData.certifications.map((cert, idx) => (
                                    <div key={idx} className='flex items-center gap-3 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl border border-orange-200'>
                                        <CheckCircle className="w-5 h-5 text-orange-600" />
                                        <span className='text-gray-800 font-medium'>{cert}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Work Experience from n8n Parsed Data */}
                        {userData.parsedResumeData?.workExperience && (
                            <div className='bg-white rounded-2xl p-8 shadow-lg border border-gray-100'>
                                <div className='flex items-center gap-3 mb-6'>
                                    <div className='w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center'>
                                        <Briefcase className="w-5 h-5 text-indigo-600" />
                                    </div>
                                    <h3 className='text-xl font-bold text-gray-800'>Work Experience</h3>
                                </div>
                                <div className='space-y-6'>
                                    {userData.parsedResumeData.workExperience.map((exp, idx) => (
                                        <div key={idx} className='border-l-4 border-blue-600 pl-6 pb-6'>
                                            <h4 className='text-lg font-bold text-gray-800'>{exp.position}</h4>
                                            <p className='text-blue-600 font-semibold mb-2'>{exp.company}</p>
                                            <p className='text-sm text-gray-600 mb-3 flex items-center gap-2'>
                                                <Calendar className="w-4 h-4" />
                                                {exp.duration}
                                            </p>
                                            <p className='text-gray-700'>{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
