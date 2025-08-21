import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Book, BorrowingHistory } from 'types';

const UserDashboard = () => {
    const [books, setBooks] = useState<Book[]>([]);
    const [borrowingHistory, setBorrowingHistory] = useState<BorrowingHistory[]>([]);

    useEffect(() => {
        fetchBooks();
        fetchBorrowingHistory();
    }, []);

    const fetchBooks = async () => {
        try {
            const response = await axios.get('/api/books');
            setBooks(response.data);
        } catch (error) {
            console.error('Error fetching books:', error);
        }
    };

    const fetchBorrowingHistory = async () => {
        try {
            const response = await axios.get('/api/borrowing-history');
            setBorrowingHistory(response.data);
        } catch (error) {
            console.error('Error fetching borrowing history:', error);
        }
    };

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold">User Dashboard</h1>
            <h2 className="mt-4 text-xl">Available Books</h2>
            <ul className="list-disc pl-5">
                {books.map(book => (
                    <li key={book.id}>{book.title} by {book.author}</li>
                ))}
            </ul>
            <h2 className="mt-4 text-xl">Borrowing History</h2>
            <ul className="list-disc pl-5">
                {borrowingHistory.map(record => (
                    <li key={record.id}>{record.book.title} borrowed on {record.borrowedAt}</li>
                ))}
            </ul>
        </div>
    );
};

export default UserDashboard;

// 