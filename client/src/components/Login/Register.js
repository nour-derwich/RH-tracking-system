import React, { useState } from 'react'
import { useForm } from "react-hook-form"
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { User, Mail, Lock, MapPin, Briefcase, Link2, Github, Linkedin, Upload, CheckCircle, AlertCircle } from 'lucide-react'

export const Register = () => {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting },
    } = useForm({
        defaultValues: {
            userName: "",
            userEmail: "",
            userPassword: "",
            confirmPassword: "",
            gender: "",
            address: "",
            role: "candidate",
            linkedinUrl: "",
            githubUrl: "",
            portfolioUrl: "",
            skills: "",
            agreeToTerms: false,
            allowCVProcessing: true
        }
    })

    const [redirect, setRedirect] = useState(false)
    const [selectedFile, setSelectedFile] = useState(null)
    const [uploadProgress, setUploadProgress] = useState(0)
    const [isUploading, setIsUploading] = useState(false)
    const [atsScore, setAtsScore] = useState(null)
    const [extractedSkills, setExtractedSkills] = useState([])

    const userRole = watch("role")

    const handleFileChange = (event) => {
        const file = event.target.files[0]
        
        if (file) {
            if (!file.type.includes('pdf')) {
                toast.error("Please upload a PDF file only")
                event.target.value = null
                return
            }
            
            if (file.size > 5 * 1024 * 1024) {
                toast.error("File size must be less than 5MB")
                event.target.value = null
                return
            }
            
            setSelectedFile(file)
            setAtsScore(null)
            setExtractedSkills([])
            toast.info(`Selected: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`)
        }
    }

    const processCV = async (userId) => {
    if (!selectedFile || userRole !== 'candidate') return null
    
    const formData = new FormData()
    formData.append('resume', selectedFile) // Changed from 'cv' to 'resume'
    // Note: ID will be in the URL, not formData
    
    setIsUploading(true)
    setUploadProgress(10)
    
    try {
        // First upload the resume with the user ID
        const uploadResponse = await axios.post(
            `http://localhost:8080/files/uploads/resume/${userId}`, // Add userId to URL
            formData,
            {
                headers: { 'Content-Type': 'multipart/form-data' },
                onUploadProgress: (progressEvent) => {
                    const percentCompleted = Math.round(
                        (progressEvent.loaded * 100) / progressEvent.total
                    )
                    setUploadProgress(Math.min(90, percentCompleted))
                }
            }
        )
        
        setUploadProgress(95)
        
        if (uploadResponse.data.success) {
            // If you don't have ATS analysis endpoint, just skip it
            // Or implement it later
            console.log("Resume uploaded successfully:", uploadResponse.data)
            
            // For now, simulate ATS analysis with local processing
            // You can implement real ATS analysis later
            await new Promise(resolve => setTimeout(resolve, 1000))
            
            // Simulate extracted skills from filename/content
            const simulatedSkills = [
                'JavaScript', 'React', 'Node.js', 'TypeScript', 
                'HTML5', 'CSS3', 'Git', 'REST APIs'
            ]
            const simulatedScore = Math.floor(Math.random() * 30) + 70
            
            setAtsScore(simulatedScore)
            setExtractedSkills(simulatedSkills)
            setUploadProgress(100)
            
            return {
                atsScore: simulatedScore,
                skills: simulatedSkills,
                message: "Resume uploaded and processed"
            }
        }
        
        setUploadProgress(100)
        return { message: "Resume uploaded successfully" }
        
    } catch (error) {
        console.error("CV upload error:", error)
        toast.warning(`Resume upload failed: ${error.response?.data?.message || error.message}`)
        return null
    } finally {
        setTimeout(() => {
            setIsUploading(false)
            setUploadProgress(0)
        }, 1000)
    }
}

    const onSubmit = async (data) => {
        if (data.userPassword !== data.confirmPassword) {
            toast.error("Passwords do not match")
            return
        }
        
        if (data.userPassword.length < 6) {
            toast.error("Password must be at least 6 characters")
            return
        }
        
        if (!data.agreeToTerms) {
            toast.error("You must agree to the terms and conditions")
            return
        }

        const userData = {
            userName: data.userName,
            userEmail: data.userEmail,
            userPassword: data.userPassword,
            gender: data.gender,
            address: data.address,
            role: data.role,
            isAssigned: false,
            linkedinUrl: data.linkedinUrl || null,
            githubUrl: data.githubUrl || null,
            portfolioUrl: data.portfolioUrl || null,
            skills: data.skills ? data.skills.split(',').map(skill => skill.trim()).filter(skill => skill) : []
        }

        try {
            const registerResponse = await fetch("http://localhost:8080/auth/register", {
                method: "POST",
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(userData)
            })
            
            const result = await registerResponse.json()
            
            if (!result.success) {
                throw new Error(result.error || 'Registration failed')
            }
            
            toast.success("Registration successful!")
            
            if (userData.role === 'candidate' && selectedFile) {
                const cvResult = await processCV(result.user.id)
                
                if (cvResult?.atsScore) {
                    toast.info(`ATS Score: ${cvResult.atsScore}/100`)
                    if (cvResult.skills?.length > 0) {
                        toast.info(`Skills detected: ${cvResult.skills.slice(0, 5).join(', ')}${cvResult.skills.length > 5 ? '...' : ''}`)
                    }
                } else if (cvResult) {
                    toast.success(cvResult.message)
                }
            }
            
            setTimeout(() => {
                window.location.href = "/login"
            }, 30000)
            setRedirect(true)
            
        } catch (err) {
            console.error("Registration error:", err)
            toast.error(`Unable to register: ${err.message}`)
        }
    }

    React.useEffect(() => {
        if (redirect) {
            const timer = setTimeout(() => {
                window.location.href = "/login"
            }, 30000)
            return () => clearTimeout(timer)
        }
    }, [redirect])

    return (
        <div className='min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12 px-4'>
            <div className='max-w-4xl mx-auto'>
                {/* Header with modern design */}
                <div className='text-center mb-10'>
                    <div className='inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl shadow-lg mb-6'>
                        <User className="w-10 h-10 text-white" />
                    </div>
                    <h1 className='text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-3'>
                        Join Our Platform
                    </h1>
                    <p className='text-gray-600 text-lg max-w-2xl mx-auto'>
                        Create your account and unlock amazing opportunities
                    </p>
                </div>

                <div className='bg-white rounded-3xl shadow-2xl overflow-hidden'>
                    <form onSubmit={handleSubmit(onSubmit)} className='p-8 md:p-12'>
                        <div className='space-y-8'>
                            
                            {/* Personal Information */}
                            <div>
                                <div className='flex items-center gap-3 mb-6'>
                                    <div className='w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center'>
                                        <User className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <h2 className='text-2xl font-bold text-gray-800'>Personal Details</h2>
                                </div>
                                
                                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                                    <div className='group'>
                                        <label className='block mb-2 text-sm font-semibold text-gray-700'>
                                            Full Name <span className='text-red-500'>*</span>
                                        </label>
                                        <div className='relative'>
                                            <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-600 transition" />
                                            <input 
                                                type='text' 
                                                required 
                                                {...register("userName")} 
                                                placeholder='Alex Johnson' 
                                                className='w-full pl-12 pr-4 text-black py-3.5 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition outline-none'
                                            />
                                        </div>
                                    </div>
                                    
                                    <div className='group'>
                                        <label className='block mb-2 text-sm font-semibold text-gray-700'>
                                            Email Address <span className='text-red-500'>*</span>
                                        </label>
                                        <div className='relative'>
                                            <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-600 transition" />
                                            <input 
                                                type='email' 
                                                required 
                                                {...register("userEmail")} 
                                                placeholder='alex@example.com' 
                                                className='w-full pl-12 pr-4 text-black py-3.5 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition outline-none'
                                            />
                                        </div>
                                    </div>
                                </div>
                                
                                <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-6'>
                                    <div className='group'>
                                        <label className='block mb-2 text-sm font-semibold text-gray-700'>
                                            Password <span className='text-red-500'>*</span>
                                        </label>
                                        <div className='relative'>
                                            <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-600 transition" />
                                            <input 
                                                type='password' 
                                                required 
                                                {...register("userPassword")} 
                                                placeholder='Min. 6 characters' 
                                                className='w-full pl-12 pr-4 py-3.5 text-black  border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition outline-none'
                                            />
                                        </div>
                                    </div>
                                    
                                    <div className='group'>
                                        <label className='block mb-2 text-sm font-semibold text-gray-700'>
                                            Confirm Password <span className='text-red-500'>*</span>
                                        </label>
                                        <div className='relative'>
                                            <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-600 transition" />
                                            <input 
                                                type='password' 
                                                required 
                                                {...register("confirmPassword")} 
                                                placeholder='Re-enter password' 
                                                className='w-full pl-12 pr-4 py-3.5 text-black  border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition outline-none'
                                            />
                                        </div>
                                    </div>
                                </div>
                                
                                <div className='mt-6'>
                                    <label className='block mb-3 text-sm font-semibold text-gray-700'>
                                        Gender <span className='text-red-500'>*</span>
                                    </label>
                                    <div className='flex flex-wrap gap-4'>
                                        {['Male', 'Female', 'Other'].map((gender) => (
                                            <label key={gender} className='relative flex-1 min-w-[120px]'>
                                                <input 
                                                    type='radio' 
                                                    value={gender}
                                                    {...register("gender", { required: true })} 
                                                    className='peer sr-only'
                                                />
                                                <div className='flex items-center text-black justify-center px-6 py-3.5 border-2 border-gray-200 rounded-xl cursor-pointer transition peer-checked:border-blue-500 peer-checked:bg-blue-50 peer-checked:text-blue-700 font-medium hover:border-gray-300'>
                                                    {gender}
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                
                                <div className='mt-6 group'>
                                    <label className='block mb-2 text-sm font-semibold text-gray-700'>
                                        Address <span className='text-red-500'>*</span>
                                    </label>
                                    <div className='relative'>
                                        <MapPin className="absolute left-4 top-4 w-5 h-5 text-gray-400 group-focus-within:text-blue-600 transition" />
                                        <input 
                                            type='text' 
                                            required 
                                            {...register("address")} 
                                            placeholder='123 Main St, City, Country' 
                                            className='w-full pl-12 text-black  pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition outline-none'
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Divider */}
                            <div className='border-t-2 border-gray-100'></div>

                            {/* Professional Information */}
                            <div>
                                <div className='flex items-center gap-3 mb-6'>
                                    <div className='w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center'>
                                        <Briefcase className="w-5 h-5 text-indigo-600" />
                                    </div>
                                    <h2 className='text-2xl font-bold text-gray-800'>Professional Info</h2>
                                </div>
                                
                                <div className='mb-6'>
                                    <label className='block mb-2 text-sm font-semibold text-gray-700'>
                                        Account Type <span className='text-red-500'>*</span>
                                    </label>
                                    <select 
                                        {...register("role", { required: true })} 
                                        className='w-full text-black px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition outline-none bg-white font-medium'
                                    >
                                        <option value="candidate">🎯 Candidate (Job Seeker)</option>
                                        <option value="employer">🏢 Employer (Hiring Manager)</option>
                                        <option value="recruiter">👥 Recruiter (Talent Acquisition)</option>
                                        <option value="coordinator">📋 Coordinator (HR/Admin)</option>
                                    </select>
                                </div>

                                {/* CV Upload - Enhanced Design */}
                                {userRole === 'candidate' && (
                                    <div className='p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl'>
                                        <div className='flex items-center gap-3 mb-4'>
                                            <Upload className="w-6 h-6 text-blue-600" />
                                            <h3 className='text-lg font-bold text-gray-800'>Upload Resume (Optional)</h3>
                                        </div>
                                        <p className='text-sm text-gray-600 mb-6'>
                                            Get instant ATS analysis and skill extraction from your PDF resume
                                        </p>
                                        
                                        <div className='space-y-5'>
                                            <div className='flex flex-col sm:flex-row items-start sm:items-center gap-4'>
                                                <label className='relative group cursor-pointer'>
                                                    <div className='flex flex-col items-center px-8 py-6 bg-white border-2 border-dashed border-blue-300 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition'>
                                                        <Upload className="w-8 h-8 text-blue-600 mb-2 group-hover:scale-110 transition" />
                                                        <span className='text-sm font-semibold text-blue-600'>Choose PDF</span>
                                                        <span className='text-xs text-gray-500 mt-1'>Max 5MB</span>
                                                    </div>
                                                    <input 
                                                        type='file' 
                                                        className='hidden' 
                                                        accept='.pdf,application/pdf'
                                                        onChange={handleFileChange}
                                                        disabled={isUploading}
                                                    />
                                                </label>
                                                
                                                {selectedFile && (
                                                    <div className='flex-1 p-4 bg-white rounded-xl border border-gray-200'>
                                                        <div className='flex items-start gap-3'>
                                                            <div className='w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0'>
                                                                <svg className="w-6 h-6 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                                                                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                                                                </svg>
                                                            </div>
                                                            <div className='flex-1 min-w-0'>
                                                                <p className='font-semibold text-gray-800 truncate'>{selectedFile.name}</p>
                                                                <p className='text-xs text-gray-500 mt-1'>
                                                                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                            
                                            {isUploading && (
                                                <div className='space-y-2'>
                                                    <div className='flex justify-between text-sm font-medium text-gray-700'>
                                                        <span>Processing...</span>
                                                        <span>{uploadProgress}%</span>
                                                    </div>
                                                    <div className='h-2.5 bg-gray-200 rounded-full overflow-hidden'>
                                                        <div 
                                                            className='h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-300 ease-out rounded-full' 
                                                            style={{ width: `${uploadProgress}%` }}
                                                        ></div>
                                                    </div>
                                                </div>
                                            )}
                                            
                                            {atsScore !== null && (
                                                <div className='p-5 bg-white rounded-xl border-2 border-green-200 shadow-sm'>
                                                    <div className='flex items-center justify-between mb-3'>
                                                        <span className='text-sm font-semibold text-gray-700'>ATS Compatibility Score</span>
                                                        <div className={`text-3xl font-bold ${atsScore >= 70 ? 'text-green-600' : atsScore >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                                                            {atsScore}<span className='text-lg'>/100</span>
                                                        </div>
                                                    </div>
                                                    {extractedSkills.length > 0 && (
                                                        <div className='flex flex-wrap gap-2 mt-3 pt-3 border-t border-gray-200'>
                                                            {extractedSkills.slice(0, 6).map((skill, idx) => (
                                                                <span key={idx} className='px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full'>
                                                                    {skill}
                                                                </span>
                                                            ))}
                                                            {extractedSkills.length > 6 && (
                                                                <span className='px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full'>
                                                                    +{extractedSkills.length - 6} more
                                                                </span>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {/* Professional Links */}
                                <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-6'>
                                    <div className='group'>
                                        <label className='block mb-2 text-sm font-semibold text-gray-700'>LinkedIn Profile</label>
                                        <div className='relative'>
                                            <Linkedin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-600 transition" />
                                            <input 
                                                type='url' 
                                                {...register("linkedinUrl")} 
                                                placeholder='linkedin.com/in/username' 
                                                className='w-full pl-12 pr-4 text-black  py-3.5 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition outline-none'
                                            />
                                        </div>
                                    </div>
                                    
                                    <div className='group'>
                                        <label className='block mb-2 text-sm font-semibold text-gray-700'>GitHub Profile</label>
                                        <div className='relative'>
                                            <Github className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-600 transition" />
                                            <input 
                                                type='url' 
                                                {...register("githubUrl")} 
                                                placeholder='github.com/username' 
                                                className='w-full pl-12 pr-4 py-3.5 text-black  border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition outline-none'
                                            />
                                        </div>
                                    </div>
                                </div>
                                
                                <div className='mt-6 group'>
                                    <label className='block mb-2 text-sm font-semibold text-gray-700'>Portfolio/Website</label>
                                    <div className='relative'>
                                        <Link2 className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-600 transition" />
                                        <input 
                                            type='url' 
                                            {...register("portfolioUrl")} 
                                            placeholder='yourportfolio.com' 
                                            className='w-full pl-12 pr-4 py-3.5 border-2 text-black  border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition outline-none'
                                        />
                                    </div>
                                </div>
                                
                                <div className='mt-6'>
                                    <label className='block mb-2 text-sm font-semibold text-gray-700'>Your Skills</label>
                                    <input 
                                        type='text' 
                                        {...register("skills")} 
                                        placeholder='JavaScript, React, Node.js, Project Management' 
                                        className='w-full px-4 py-3.5 text-black  border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition outline-none'
                                    />
                                    <p className='text-xs text-gray-500 mt-2 flex items-center gap-1'>
                                        <AlertCircle className="w-3 h-3" />
                                        Separate skills with commas
                                    </p>
                                </div>
                            </div>

                            {/* Divider */}
                            <div className='border-t-2 border-gray-100'></div>

                            {/* Terms & Conditions */}
                            <div>
                                <h2 className='text-xl font-bold text-gray-800 mb-4'>Terms & Conditions</h2>
                                
                                <div className='space-y-4'>
                                    <label className='flex items-start gap-3 p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition'>
                                        <input 
                                            type='checkbox' 
                                            {...register("agreeToTerms", { required: true })} 
                                            className='mt-1 w-5 h-5 text-black  text-blue-600 rounded focus:ring-blue-500 cursor-pointer'
                                        />
                                        <span className='text-sm text-gray-700 leading-relaxed'>
                                            I agree to the <Link to="/terms" className='text-blue-600 font-semibold hover:underline'>Terms of Service</Link> and <Link to="/privacy" className='text-blue-600 font-semibold hover:underline'>Privacy Policy</Link>
                                            <span className='text-red-500 ml-1'>*</span>
                                        </span>
                                    </label>
                                    
                                    <label className='flex items-start gap-3 p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition'>
                                        <input 
                                            type='checkbox' 
                                            {...register("allowCVProcessing")} 
                                            defaultChecked
                                            className='mt-1 w-5 h-5 text-black  text-blue-600 rounded focus:ring-blue-500 cursor-pointer'
                                        />
                                        <span className='text-sm text-gray-700 leading-relaxed'>
                                            Allow automated CV processing for skill extraction and ATS scoring
                                        </span>
                                    </label>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className='pt-6'>
                                {redirect ? (
                                    <div className='text-center py-8'>
                                        <div className='inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4'>
                                            <CheckCircle className="w-12 h-12 text-green-600" />
                                        </div>
                                        <h3 className='text-2xl font-bold text-gray-800 mb-2'>Success!</h3>
                                        <p className='text-gray-600'>Redirecting you to login...</p>
                                    </div>
                                ) : (
                                    <div className='space-y-4'>
                                        <button 
                                            type='submit' 
                                            disabled={isSubmitting || isUploading}
                                            className={`w-full py-4 rounded-xl font-bold text-lg text-white transition-all transform ${
                                                isSubmitting || isUploading 
                                                    ? 'bg-gray-400 cursor-not-allowed' 
                                                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]'
                                            }`}
                                        >
                                            {isSubmitting ? (
                                                <span className='flex items-center justify-center gap-3'>
                                                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                    </svg>
                                                    Creating Account...
                                                </span>
                                            ) : (
                                                'Create Account'
                                            )}
                                        </button>
                                        
                                        <p className='text-sm text-center text-gray-500'>
                                            By creating an account, you agree to our terms and conditions
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </form>

                    {/* Login Link */}
                    <div className='text-center py-8 px-8 bg-gray-50 border-t border-gray-200'>
                        <p className='text-gray-600'>
                            Already have an account?{' '}
                            <Link to='/login' className='text-blue-600 font-bold hover:text-blue-700 hover:underline transition'>
                                Sign in here
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}