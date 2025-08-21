import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Book } from 'types';

const BookList: React.FC = () => {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await axios.get('/api/books');
                setBooks(response.data);
            } catch (err) {
                setError('Failed to fetch books');
            } finally {
                setLoading(false);
            }
        };

        fetchBooks();
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Available Books</h1>
            <ul>
                {books.map((book) => (
                    <li key={book.id} className="border-b py-2">
                        <h2 className="text-xl">{book.title}</h2>
                        <p className="text-gray-600">Author: {book.author}</p>
                        <p className="text-gray-600">Status: {book.status}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default BookList;

// 