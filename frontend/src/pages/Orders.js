import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/orders', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setOrders(data.orders || []);
      } else {
        // Fallback to demo orders if API fails
        const demoOrders = JSON.parse(localStorage.getItem('demoOrders') || '[]');
        setOrders(demoOrders);
      }
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      // Fallback to demo orders
      const demoOrders = JSON.parse(localStorage.getItem('demoOrders') || '[]');
      setOrders(demoOrders);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'DELIVERED':
        return 'bg-green-100 text-green-800';
      case 'SHIPPED':
        return 'bg-blue-100 text-blue-800';
      case 'CONFIRMED':
        return 'bg-royal-accent bg-opacity-20 text-royal-accent';
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      case 'CANCELLED':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'DELIVERED':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        );
      case 'SHIPPED':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'CONFIRMED':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-light-secondary flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-royal-primary mb-4"></div>
          <p className="font-body text-text-secondary text-lg">Loading your orders...</p>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-light-secondary py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="card-royal p-12">
            <div className="w-24 h-24 bg-royal-gradient rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h2 className="font-display text-4xl font-bold text-text-primary mb-4">
              No Orders Yet
            </h2>
            <p className="font-body text-text-secondary text-lg mb-8 max-w-md mx-auto">
              You haven't placed any orders yet. Start shopping to see your order history here!
            </p>
            <Link
              to="/products"
              className="btn-royal text-lg px-8 py-4"
            >
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light-secondary py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Your <span className="text-royal-accent">Orders</span>
          </h1>
          <p className="font-body text-text-secondary text-lg">
            Track and manage your TechVault purchases
          </p>
        </div>

        <div className="space-y-8">
          {orders.map((order) => (
            <div key={order.id} className="card-royal p-8">
              {/* Order Header */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 pb-6 border-b border-gray-200">
                <div className="mb-4 lg:mb-0">
                  <h3 className="font-display text-2xl font-bold text-text-primary mb-2">
                    Order #{order.id}
                  </h3>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 text-text-secondary">
                    <p className="font-body">
                      <span className="font-medium">Placed:</span> {new Date(order.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                    {order.paymentId && (
                      <p className="font-body">
                        <span className="font-medium">Payment ID:</span> {order.paymentId}
                      </p>
                    )}
                  </div>
                </div>
                <div className="text-left lg:text-right">
                  <div className="font-display text-3xl font-bold text-royal-primary mb-3">
                    ₹{order.totalAmount?.toFixed(2) || '0.00'}
                  </div>
                  <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                    {getStatusIcon(order.status)}
                    <span>{order.status || 'PENDING'}</span>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              {order.orderItems && order.orderItems.length > 0 ? (
                <div className="space-y-6 mb-8">
                  <h4 className="font-display text-xl font-semibold text-text-primary">Order Items</h4>
                  {order.orderItems.map((item, index) => (
                    <div key={index} className="flex items-center space-x-6 p-4 bg-light-secondary rounded-lg">
                      <img
                        src={item.product?.image || 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=100'}
                        alt={item.product?.name || 'Product'}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h5 className="font-body text-lg font-semibold text-text-primary">
                          {item.product?.name || 'Product Name'}
                        </h5>
                        <p className="font-body text-text-muted text-sm mb-1">
                          {item.product?.category || 'Category'}
                        </p>
                        <p className="font-body text-text-secondary">
                          <span className="font-medium">Quantity:</span> {item.quantity}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-body text-text-muted text-sm">Unit Price</p>
                        <p className="font-display text-lg font-semibold text-text-primary">
                          ₹{item.price?.toFixed(2) || '0.00'}
                        </p>
                        <p className="font-body text-text-muted text-sm mt-1">
                          Total: ₹{((item.price || 0) * (item.quantity || 1)).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mb-8 p-6 bg-light-secondary rounded-lg text-center">
                  <p className="font-body text-text-muted">Order items information not available</p>
                </div>
              )}

              {/* Shipping Address */}
              {order.shippingAddress && (
                <div className="mb-8">
                  <h4 className="font-display text-xl font-semibold text-text-primary mb-4">Shipping Address</h4>
                  <div className="bg-light-secondary p-4 rounded-lg">
                    <p className="font-body text-text-primary font-medium">{order.shippingAddress.name}</p>
                    <p className="font-body text-text-secondary">{order.shippingAddress.address}</p>
                    <p className="font-body text-text-secondary">
                      {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
                    </p>
                    <p className="font-body text-text-secondary">{order.shippingAddress.phone}</p>
                  </div>
                </div>
              )}

              {/* Order Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-royal-outline flex-1 sm:flex-none">
                  <svg className="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  Track Order
                </button>
                <Link
                  to="/contact"
                  className="btn-royal-outline flex-1 sm:flex-none text-center"
                >
                  <svg className="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  Contact Support
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Continue Shopping */}
        <div className="text-center mt-12">
          <Link
            to="/products"
            className="btn-royal text-lg px-8 py-4"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Orders;
