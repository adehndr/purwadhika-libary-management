import React, { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import axios, { AxiosError } from 'axios';
import api from '../services/api'; // Adjust path based on your actual structure

const Login: React.FC = () => {
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const history = useHistory();

  useEffect(() => {
    console.log("render");
  }, []);

  // Changed 'e: React.FormEvent' to 'e?: React.MouseEvent' or '() => void'
  // since it's now triggered by a button click, not form submission.
  const handleLogin = async () => {
    console.log("Attempting login...");
    console.log("Password:", password);

    setLoading(true);
    setError(null);

    try {
      const response = await api.post('/api/auth/login', { password });
      localStorage.setItem('token', response.data.token);
      console.log('Login successful! Token stored.');
      history.push('/user');
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const axiosError = err as AxiosError<{ error?: string; message?: string }>;
        setError(axiosError.response?.data?.error || axiosError.response?.data?.message || 'Login failed. Please try again.');
        console.error('Login error (Axios):', axiosError.response?.data || axiosError.message);
      } else if (err instanceof Error) {
        setError(err.message || 'An unexpected error occurred.');
        console.error('Login error (General):', err);
      } else {
        setError('An unknown error occurred during login.');
        console.error('Login error (Unknown):', err);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      {/* Removed the <form> tag */}
      <div
        className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md border border-gray-200"
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Login</h2>
        {error && (
          <p className="bg-red-100 text-red-700 p-3 rounded-md mb-4 text-sm text-center border border-red-200">
            {error}
          </p>
        )}
        {/* Email field removed as per your commented code */}
        <div className="mb-4">
          <label htmlFor="email" className="block text-gray-700 text-sm font-semibold mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={""} // Since setEmail is commented out, value is fixed
            onChange={(e) => {
              console.log('Email input changed:', e.target.value);
            }}
            className="shadow-sm appearance-none border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
            disabled={loading}
          />
        </div>
        <div className="mb-6">
          <label htmlFor="password" className="block text-gray-700 text-sm font-semibold mb-2">
            Password
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => {
              console.log('Password input changed:', e.target.value);
              setPassword(e.target.value);
            }}
            className="shadow-sm appearance-none border rounded-lg w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
            disabled={loading}
          />
        </div>
        <button
          // Changed type to "button" or removed it, and attached onClick
          type="button" // Or you can just remove type="submit" if no form
          onClick={handleLogin} // Directly call handleLogin on click
          className={`
            w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg
            focus:outline-none focus:shadow-outline transition duration-200 ease-in-out
            ${loading ? 'opacity-50 cursor-not-allowed' : ''}
          `}
          disabled={loading}
        >
          {loading ? 'Logging In...' : 'Login'}
        </button>
      </div>
    </div>
  );
};

export default Login;