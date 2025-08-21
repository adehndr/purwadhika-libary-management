import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios, { AxiosError } from 'axios'; // Import AxiosError for better error handling
import { Book } from '../types'; // Adjust the import path if 'types' is not at this level
import api from 'services/api';

// Define an interface for your route parameters (recommended for useParams)
interface BookPageParams {
  id: string;
}

const BookPage = () => {
  // Use the defined interface with useParams
  const { id } = useParams<BookPageParams>();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState<boolean>(true); // Explicitly type boolean
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBook = async () => {
      // Basic validation for id parameter
      if (!id) {
        setError('Book ID not provided in the URL.');
        setLoading(false);
        return; // Exit early if no ID
      }

      try {
        const response = await api.get<Book>(`/api/books/${id}`); // Type the expected response data
        setBook(response.data);
      } catch (err: unknown) { // Catch as unknown for type safety
        // Improved error handling based on previous discussion
        if (axios.isAxiosError(err)) {
          const axiosError = err as AxiosError<{ message?: string }>; // Assume backend sends { message: "..." }
          setError(axiosError.response?.data?.message || 'Error fetching book details.');
          console.error('API Error:', axiosError.response?.status, axiosError.response?.data);
        } else if (err instanceof Error) {
          setError(err.message || 'An unexpected error occurred.');
          console.error('General Error:', err);
        } else {
          setError('An unknown error occurred.');
          console.error('Unknown Error:', err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]); // Add 'id' to the dependency array, as the fetch depends on it

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-xl font-semibold text-gray-700">Loading book details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-xl font-semibold text-red-600">Error: {error}</div>
      </div>
    );
  }

  // !!! IMPORTANT FIX: Add a null check for 'book' here !!!
  if (!book) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-xl font-semibold text-gray-500">Book not found or data is unavailable.</div>
      </div>
    );
  }

  return (
    <div className="p-4 max-w-2xl mx-auto bg-white rounded-lg shadow-md mt-8">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-4">{book.title}</h1>
      <p className="text-lg text-gray-700 mb-2">
        <strong>Author:</strong> <span className="font-medium">{book.author}</span>
      </p>
      <p className="text-lg text-gray-700 mb-2">
        <strong>Status:</strong> <span className={`font-medium ${book.status === 'available' ? 'text-green-600' : 'text-yellow-600'}`}>{book.status}</span>
      </p>
      {book.borrower_id && (
        <p className="text-lg text-gray-700 mt-2">
          <strong>Borrowed by User ID:</strong> <span className="font-medium">{book.borrower_id}</span>
        </p>
      )}
      {/* Example of adding more details if available in your Book interface */}
      {/* <p className="mt-2 text-gray-600"><strong>Description:</strong> {book.description}</p> */}
    </div>
  );
};

export default BookPage;