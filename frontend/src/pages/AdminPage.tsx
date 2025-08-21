import React from 'react';
import AdminDashboard from '../components/AdminDashboard';

const AdminPage: React.FC = () => {
    return (
        <div className="admin-page">
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <AdminDashboard />
        </div>
    );
};

export default AdminPage;

// 