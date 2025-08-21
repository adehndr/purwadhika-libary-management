import { useState, useEffect } from 'react';
import axios, { AxiosError } from 'axios'; // Import AxiosError type

// Define a type for your user object if you haven't already
// This makes your code more robust and type-safe
interface User {
  id: number;
  name: string;
  email: string;
  // Add other user properties as per your backend API response
}

const useAuth = () => {
  // Initialize user state with null or the User type
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  // Initialize error state with string or null
  const [error, setError] = useState<string | null>(null);

  const login = async (email: string, password: string) => { // Add types for email and password
    try {
      setLoading(true); // Set loading before the request
      setError(null); // Clear previous errors
      const response = await axios.post('/api/auth/login', { email, password });
      setUser(response.data.user);
      localStorage.setItem('token', response.data.token);
    } catch (err: unknown) { // Explicitly catch as unknown
      // Type guard to check if it's an AxiosError
      if (axios.isAxiosError(err)) {
        // Now TypeScript knows 'err' is an AxiosError
        const axiosError = err as AxiosError<{ message: string }>; // Assert its type with data structure
        setError(axiosError.response?.data?.message || 'Login failed due to network error.');
        console.error('Login error:', axiosError.message, axiosError.response?.data);
      } else if (err instanceof Error) {
        // Handle generic JavaScript Error objects
        setError(err.message || 'An unexpected error occurred during login.');
        console.error('Login error:', err);
      } else {
        // Handle any other unknown error types
        setError('An unknown error occurred during login.');
        console.error('Login error: An unexpected non-Error object was thrown.', err);
      }
    } finally {
      setLoading(false); // Always stop loading, regardless of success or failure
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
    setError(null); // Clear errors on logout
  };

  const checkAuth = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        setLoading(true); // Set loading before validation
        setError(null); // Clear previous errors
        const response = await axios.get('/api/auth/validate', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(response.data.user);
      } catch (err: unknown) {
        // Similar type guarding for validation error
        if (axios.isAxiosError(err)) {
          const axiosError = err as AxiosError<{ message: string }>;
          // If token is invalid or expired, backend might return 401/403,
          // so we should log out.
          if (axiosError.response?.status === 401 || axiosError.response?.status === 403) {
            console.log('Token invalid or expired, logging out.');
            logout();
          } else {
            setError(axiosError.response?.data?.message || 'Authentication validation failed.');
            console.error('Auth validation error:', axiosError.message, axiosError.response?.data);
          }
        } else if (err instanceof Error) {
          setError(err.message || 'An unexpected error occurred during authentication validation.');
          console.error('Auth validation error:', err);
        } else {
          setError('An unknown error occurred during authentication validation.');
          console.error('Auth validation error: An unexpected non-Error object was thrown.', err);
        }
      }
    }
    setLoading(false); // Stop loading after checkAuth completes
  };

  useEffect(() => {
    checkAuth();
  }, []); // Empty dependency array means this runs once on component mount

  return { user, loading, error, login, logout };
};

export default useAuth;