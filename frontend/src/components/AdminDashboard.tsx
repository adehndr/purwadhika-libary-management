import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Book,User } from 'types'; // Import the Book interface

const AdminDashboard = () => {
    const [books, setBooks] = useState<Book[]>([]);
    const [users, setUsers] = useState<User[]>([]);

    useEffect(() => {
        fetchBooks();
        fetchUsers();
    }, []);

    const fetchBooks = async () => {
        try {
            const response = await axios.get('/api/books');
            setBooks(response.data);
        } catch (error) {
            console.error('Error fetching books:', error);
        }
    };

    const fetchUsers = async () => {
        try {
            const response = await axios.get('/api/users');
            setUsers(response.data);
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    };

    const handleDeleteBook = async (bookId: any) => {
        try {
            await axios.delete(`/api/books/${bookId}`);
            fetchBooks(); // Refresh the book list
        } catch (error) {
            console.error('Error deleting book:', error);
        }
    };

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <h2 className="mt-4 text-xl">Books</h2>
            <ul>
                {books.map((book) => (
                    <li key={book.id} className="flex justify-between items-center">
                        <span>{book.title}</span>
                        <button onClick={() => handleDeleteBook(book.id)} className="text-red-500">Delete</button>
                    </li>
                ))}
            </ul>
            <h2 className="mt-4 text-xl">Users</h2>
            <ul>
                {users.map((user) => (
                    <li key={user.id} className="flex justify-between items-center">
                        <span>{user.name}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default AdminDashboard;

// 