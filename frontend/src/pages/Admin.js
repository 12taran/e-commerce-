import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Admin = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalUsers: 0,
    totalProducts: 6
  });
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      // Try to fetch real data from API
      const token = localStorage.getItem('token');
      
      // For demo purposes, use mock data
      const demoOrders = JSON.parse(localStorage.getItem('demoOrders') || '[]');
      const demoStats = {
        totalOrders: demoOrders.length,
        totalRevenue: demoOrders.reduce((sum, order) => sum + (order.totalAmount || 0), 0),
        totalUsers: 150,
        totalProducts: 6
      };
      
      setStats(demoStats);
      setOrders(demoOrders.slice(0, 5)); // Show latest 5 orders
      setUsers([
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'USER', createdAt: '2024-01-15' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'USER', createdAt: '2024-01-20' },
        { id: 3, name: 'Admin User', email: 'admin@techvault.com', role: 'ADMIN', createdAt: '2024-01-01' }
      ]);
    } catch (error) {
      console.error('Failed to fetch admin data:', error);
    }
  };

  const StatCard = ({ title, value, icon, color }) => (
    <div className="card-royal p-6">
      <div className="flex items-center">
        <div className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center mr-4`}>
          {icon}
        </div>
        <div>
          <p className="font-body text-text-muted text-sm">{title}</p>
          <p className="font-display text-2xl font-bold text-text-primary">{value}</p>
        </div>
      </div>
    </div>
  );

  const TabButton = ({ id, label, isActive, onClick }) => (
    <button
      onClick={() => onClick(id)}
      className={`px-6 py-3 font-body font-medium rounded-lg transition-colors duration-200 ${
        isActive
          ? 'bg-royal-primary text-white'
          : 'text-text-secondary hover:text-royal-primary hover:bg-light-secondary'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-light-secondary py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Admin <span className="text-royal-accent">Dashboard</span>
          </h1>
          <p className="font-body text-text-secondary text-lg">
            Welcome back, {user?.name || 'Admin'}! Manage your TechVault store.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          <TabButton
            id="dashboard"
            label="Dashboard"
            isActive={activeTab === 'dashboard'}
            onClick={setActiveTab}
          />
          <TabButton
            id="orders"
            label="Orders"
            isActive={activeTab === 'orders'}
            onClick={setActiveTab}
          />
          <TabButton
            id="users"
            label="Users"
            isActive={activeTab === 'users'}
            onClick={setActiveTab}
          />
          <TabButton
            id="products"
            label="Products"
            isActive={activeTab === 'products'}
            onClick={setActiveTab}
          />
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Total Orders"
                value={stats.totalOrders}
                color="bg-blue-500"
                icon={
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                }
              />
              <StatCard
                title="Total Revenue"
                value={`₹${stats.totalRevenue.toFixed(2)}`}
                color="bg-green-500"
                icon={
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                }
              />
              <StatCard
                title="Total Users"
                value={stats.totalUsers}
                color="bg-purple-500"
                icon={
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                }
              />
              <StatCard
                title="Total Products"
                value={stats.totalProducts}
                color="bg-orange-500"
                icon={
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                }
              />
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="card-royal p-6">
                <h3 className="font-display text-xl font-bold text-text-primary mb-4">Recent Orders</h3>
                <div className="space-y-4">
                  {orders.length > 0 ? (
                    orders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-3 bg-light-secondary rounded-lg">
                        <div>
                          <p className="font-body font-semibold text-text-primary">Order #{order.id}</p>
                          <p className="font-body text-text-muted text-sm">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-body font-semibold text-royal-primary">₹{order.totalAmount?.toFixed(2)}</p>
                          <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                            {order.status}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="font-body text-text-muted text-center py-4">No orders yet</p>
                  )}
                </div>
              </div>

              <div className="card-royal p-6">
                <h3 className="font-display text-xl font-bold text-text-primary mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button className="w-full btn-royal-outline text-left">
                    <svg className="w-5 h-5 inline mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Add New Product
                  </button>
                  <button className="w-full btn-royal-outline text-left">
                    <svg className="w-5 h-5 inline mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    View Analytics
                  </button>
                  <button className="w-full btn-royal-outline text-left">
                    <svg className="w-5 h-5 inline mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Store Settings
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="card-royal p-8">
            <h3 className="font-display text-2xl font-bold text-text-primary mb-6">All Orders</h3>
            {orders.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left font-body font-semibold text-text-primary py-3">Order ID</th>
                      <th className="text-left font-body font-semibold text-text-primary py-3">Date</th>
                      <th className="text-left font-body font-semibold text-text-primary py-3">Amount</th>
                      <th className="text-left font-body font-semibold text-text-primary py-3">Status</th>
                      <th className="text-left font-body font-semibold text-text-primary py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b border-gray-100">
                        <td className="font-body text-text-primary py-4">#{order.id}</td>
                        <td className="font-body text-text-secondary py-4">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </td>
                        <td className="font-body text-royal-primary font-semibold py-4">
                          ₹{order.totalAmount?.toFixed(2)}
                        </td>
                        <td className="py-4">
                          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                            {order.status}
                          </span>
                        </td>
                        <td className="py-4">
                          <button className="text-royal-primary hover:text-royal-secondary font-medium text-sm">
                            View Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="font-body text-text-muted text-lg">No orders found</p>
              </div>
            )}
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="card-royal p-8">
            <h3 className="font-display text-2xl font-bold text-text-primary mb-6">All Users</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left font-body font-semibold text-text-primary py-3">Name</th>
                    <th className="text-left font-body font-semibold text-text-primary py-3">Email</th>
                    <th className="text-left font-body font-semibold text-text-primary py-3">Role</th>
                    <th className="text-left font-body font-semibold text-text-primary py-3">Joined</th>
                    <th className="text-left font-body font-semibold text-text-primary py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-b border-gray-100">
                      <td className="font-body text-text-primary py-4">{user.name}</td>
                      <td className="font-body text-text-secondary py-4">{user.email}</td>
                      <td className="py-4">
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          user.role === 'ADMIN' 
                            ? 'bg-royal-primary bg-opacity-20 text-royal-primary' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="font-body text-text-secondary py-4">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-4">
                        <button className="text-royal-primary hover:text-royal-secondary font-medium text-sm mr-4">
                          Edit
                        </button>
                        <button className="text-red-500 hover:text-red-700 font-medium text-sm">
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="card-royal p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display text-2xl font-bold text-text-primary">All Products</h3>
              <button className="btn-royal">
                <svg className="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Add Product
              </button>
            </div>
            <div className="text-center py-12">
              <p className="font-body text-text-muted text-lg">Product management coming soon...</p>
              <p className="font-body text-text-secondary text-sm mt-2">
                Currently showing {stats.totalProducts} products from the demo catalog
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
