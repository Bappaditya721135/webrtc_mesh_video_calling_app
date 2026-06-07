import React, { createContext, useContext, useEffect, useState } from 'react'
import { getCurrentUser, logoutUser } from '../services/authService';
import { useToast } from 'toast-23';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
}

export const AuthProvider = ({ children }) => {
  const toast = useToast();
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      setAuthLoading(true);
      try {
        const res = await getCurrentUser();
        setUser(res.user);
      } catch (error) {
        setUser(null);
      } finally {
        setAuthLoading(false);
      }
    }

    initAuth();
  }, [])


  // logout 
  const logout = async () => {
    try {
      await logoutUser();
    } catch (err) {
      toast.error(err?.message || "Something went wrong")
    } finally {
      setUser(null);
    }
  };

  const contextValue = {
    user,
    setUser,
    authLoading,
    logout
  };
  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext


