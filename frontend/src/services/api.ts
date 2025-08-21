import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
});

// User authentication
export const login = async (credentials: any) => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

export const register = async (userData: any) => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};

// Book operations
export const fetchBooks = async () => {
  const response = await api.get('/books');
  return response.data;
};

export const borrowBook = async (bookId: any) => {
  const response = await api.post(`/books/borrow/${bookId}`);
  return response.data;
};

// Admin operations
export const createBook = async (bookData: any) => {
  const response = await api.post('/admin/books', bookData);
  return response.data;
};

export const deleteBook = async (bookId: any) => {
  const response = await api.delete(`/admin/books/${bookId}`);
  return response.data;
};

export const updateBook = async (bookId: any, bookData: any) => {
  const response = await api.put(`/admin/books/${bookId}`, bookData);
  return response.data;
};

export default api;

// 