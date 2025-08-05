// src/components/PrivateRoute/PrivateRoute.jsx
import React, { useEffect } from 'react'; // Import useEffect
import { useSelector } from 'react-redux';
import { Outlet, useNavigate } from 'react-router-dom'; // Import useNavigate
import { toast } from 'react-toastify';

const PrivateRoute = () => {
    const { userToken } = useSelector((state) => state.user);
    const navigate = useNavigate(); // Get the navigate hook

    // Use useEffect to handle side effects after render
    useEffect(() => {
        if (!userToken) {
            toast.warn('יש להתחבר כדי לגשת לדף זה.');
            navigate('/login', {replace: true}); // Use navigate function inside useEffect
        }
    }, [userToken, navigate]); // Depend on userToken and navigate

    // If there's no userToken, render nothing for a moment, or a loading spinner
    // The useEffect above will handle the redirection.
    if (!userToken) {
        return null; // Don't render Outlet if not authenticated, useEffect will redirect
    }

    // If userToken exists, render the nested routes
    return <Outlet />;
};

export default PrivateRoute;