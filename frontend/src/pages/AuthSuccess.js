import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const AuthSuccess = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { setUserFromToken } = useAuth();

  useEffect(() => {
    const token = searchParams.get('token');
    
    if (token) {
      // Store token and decode user info
      localStorage.setItem('token', token);
      
      // Decode JWT to get user info (simple decode, not verification)
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const user = {
          id: payload.userId,
          email: payload.email,
          role: payload.role,
          name: payload.name
        };
        
        // Update auth context
        if (setUserFromToken) {
          setUserFromToken(user);
        }
        
        // Redirect to home
        navigate('/', { replace: true });
      } catch (error) {
        console.error('Error processing OAuth token:', error);
        navigate('/login', { replace: true });
      }
    } else {
      navigate('/login', { replace: true });
    }
  }, [searchParams, navigate, setUserFromToken]);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-royal-primary mb-4"></div>
        <p className="font-body text-text-secondary text-lg">Completing authentication...</p>
      </div>
    </div>
  );
};

export default AuthSuccess;
