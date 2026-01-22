import React, { createContext, useState } from 'react'

export const LoginContext = createContext("");

export const Context = ({children}) => {

    const [loginData, setLoginData] = useState(() => {
        // Initialize from localStorage
        const savedUser = localStorage.getItem('user');
        const savedToken = localStorage.getItem('token');
        
        return {
            user: savedUser ? JSON.parse(savedUser) : null,
            token: savedToken || null
        };
    });

    return (
    <div>
        <LoginContext.Provider value={{loginData, setLoginData}}>
            {children}
        </LoginContext.Provider>
    </div>
  )
}
