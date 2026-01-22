import React, { useEffect, useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from "react-hook-form"
import { ToastContainer, toast } from 'react-toastify';
import { LoginContext } from '../ContextProvider/Context';
import 'react-toastify/dist/ReactToastify.css';

// ✅ Change to default export
const Login = () => {
    const { loginData, setLoginData } = useContext(LoginContext);
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm()

  const onSubmit = async (data) => {
    console.log(data)
    
    try {
        const response = await fetch("http://localhost:8080/auth/login", {
            method: "POST",
            headers: { 
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        console.log(result);
        
        if (result.success) {
            // ✅ Store token with key "token" (not "usertoken")
            localStorage.setItem("token", result.token);
            localStorage.setItem("user", JSON.stringify(result.user));
            
            setLoginData(result.user);
            toast.success("Login successful");
            navigate('/'); 
        } else {
            toast.error(result.error || "Login failed");
        }
    } catch (err) {
        console.error(err);
        toast.error("An error occurred. Please try again.");
    }
};

    return (
        <div className='max-w-screen-2xl w-full md:w-4/6 lg:w-1/2 container mt-8 mx-auto xl:px-24 px-4'>
            <ToastContainer position="top-right" autoClose={3000} />
            
            <div className='bg-[#e7e7e7] mx-auto py-8 px-6 md:px-16 rounded-lg shadow-md'>
                <h1 className='text-2xl font-bold text-center mb-6'>Login to Your Account</h1>
                
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className='space-y-6'>
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-1'>
                                Email Address
                            </label>
                            <input 
                                type='email' 
                                required 
                                {...register("userEmail")} 
                                placeholder='example@gmail.com' 
                                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition'
                            />
                        </div>
                        
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-1'>
                                Password
                            </label>
                            <input 
                                type='password' 
                                required 
                                {...register("userPassword")} 
                                placeholder='Enter your password' 
                                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition'
                            />
                        </div>
                    </div>

                    <div className='flex justify-center mt-8'>
                        <button 
                            type='submit'
                            className='bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-12 rounded-lg transition duration-300'
                        >
                            Login
                        </button>
                    </div>
                </form>
                
                <div className='text-center mt-6'>
                    <p className='text-gray-600'>
                        New user?{' '}
                        <Link to='/signup' className='text-blue-600 hover:text-blue-800 hover:underline font-medium'>
                            Register here!
                        </Link>
                    </p>
                    <p className='text-gray-600 mt-2'>
                        <Link to='/' className='text-blue-600 hover:text-blue-800 hover:underline'>
                            ← Back to Home
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;