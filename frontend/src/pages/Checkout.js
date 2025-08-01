import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [shippingInfo, setShippingInfo] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India'
  });

  const handleInputChange = (e) => {
    setShippingInfo({
      ...shippingInfo,
      [e.target.name]: e.target.value
    });
  };

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setLoading(true);

    try {
      // Load Razorpay script
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        alert('Razorpay SDK failed to load. Please check your internet connection.');
        setLoading(false);
        return;
      }

      // Create order on backend
      const orderResponse = await fetch('http://localhost:5000/api/payment/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          amount: getTotalPrice(),
          currency: 'INR',
          receipt: `receipt_${Date.now()}`
        })
      });

      const orderData = await orderResponse.json();

      if (!orderData.success) {
        throw new Error('Failed to create payment order');
      }

      // Razorpay options
      const options = {
        key: orderData.key,
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        name: 'TechVault',
        description: 'Gaming & Tech Equipment Purchase',
        image: '/logo192.png',
        order_id: orderData.order.id,
        handler: async function (response) {
          try {
            // Verify payment on backend
            const verifyResponse = await fetch('http://localhost:5000/api/payment/verify', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
              },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                orderData: {
                  totalAmount: getTotalPrice(),
                  shippingAddress: shippingInfo,
                  items: cartItems.map(item => ({
                    productId: item.id,
                    quantity: item.quantity,
                    price: item.price
                  }))
                }
              })
            });

            const verifyData = await verifyResponse.json();

            if (verifyData.success) {
              // Save order to localStorage as fallback
              const demoOrders = JSON.parse(localStorage.getItem('demoOrders') || '[]');
              const newOrder = {
                id: verifyData.order.id || Date.now(),
                totalAmount: getTotalPrice(),
                paymentId: response.razorpay_payment_id,
                paymentStatus: 'COMPLETED',
                status: 'CONFIRMED',
                createdAt: new Date().toISOString(),
                shippingAddress: shippingInfo,
                orderItems: cartItems.map(item => ({
                  productId: item.id,
                  quantity: item.quantity,
                  price: item.price,
                  product: {
                    id: item.id,
                    name: item.name,
                    image: item.image,
                    category: item.category
                  }
                }))
              };
              demoOrders.unshift(newOrder);
              localStorage.setItem('demoOrders', JSON.stringify(demoOrders));
              
              clearCart();
              navigate('/order-success', { 
                state: { 
                  orderId: verifyData.order.id || newOrder.id,
                  paymentId: response.razorpay_payment_id 
                }
              });
            } else {
              alert('Payment verification failed. Please contact support.');
            }
          } catch (error) {
            console.error('Payment verification error:', error);
            alert('Payment verification failed. Please contact support.');
          }
        },
        prefill: {
          name: shippingInfo.name,
          email: shippingInfo.email,
          contact: shippingInfo.phone
        },
        notes: {
          address: `${shippingInfo.address}, ${shippingInfo.city}, ${shippingInfo.state} - ${shippingInfo.pincode}`
        },
        theme: {
          color: '#1e40af'
        },
        modal: {
          ondismiss: function() {
            setLoading(false);
          }
        }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();

    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment failed. Please try again.');
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold text-text-primary mb-4">Your cart is empty</h2>
          <p className="font-body text-text-secondary mb-6">Add some products to proceed with checkout</p>
          <button
            onClick={() => navigate('/products')}
            className="btn-royal"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light-secondary py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl font-bold text-text-primary mb-4">
            Checkout
          </h1>
          <p className="font-body text-text-secondary text-lg">
            Complete your purchase securely
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Shipping Information */}
          <div className="card-royal p-8">
            <h2 className="font-display text-2xl font-bold text-text-primary mb-6">
              Shipping Information
            </h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-body text-text-primary font-medium mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={shippingInfo.name}
                    onChange={handleInputChange}
                    required
                    className="input-royal"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block font-body text-text-primary font-medium mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={shippingInfo.email}
                    onChange={handleInputChange}
                    required
                    className="input-royal"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block font-body text-text-primary font-medium mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={shippingInfo.phone}
                  onChange={handleInputChange}
                  required
                  className="input-royal"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label className="block font-body text-text-primary font-medium mb-2">
                  Address *
                </label>
                <textarea
                  name="address"
                  value={shippingInfo.address}
                  onChange={handleInputChange}
                  required
                  rows={3}
                  className="input-royal resize-none"
                  placeholder="Street address, apartment, suite, etc."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block font-body text-text-primary font-medium mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={shippingInfo.city}
                    onChange={handleInputChange}
                    required
                    className="input-royal"
                    placeholder="City"
                  />
                </div>
                <div>
                  <label className="block font-body text-text-primary font-medium mb-2">
                    State *
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={shippingInfo.state}
                    onChange={handleInputChange}
                    required
                    className="input-royal"
                    placeholder="State"
                  />
                </div>
                <div>
                  <label className="block font-body text-text-primary font-medium mb-2">
                    PIN Code *
                  </label>
                  <input
                    type="text"
                    name="pincode"
                    value={shippingInfo.pincode}
                    onChange={handleInputChange}
                    required
                    className="input-royal"
                    placeholder="123456"
                  />
                </div>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="card-royal p-8">
            <h2 className="font-display text-2xl font-bold text-text-primary mb-6">
              Order Summary
            </h2>

            <div className="space-y-4 mb-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center space-x-4 py-4 border-b border-gray-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-body font-semibold text-text-primary">{item.name}</h3>
                    <p className="font-body text-text-muted text-sm">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-body font-semibold text-text-primary">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between font-body text-text-secondary">
                <span>Subtotal</span>
                <span>₹{getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-body text-text-secondary">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between font-body text-text-secondary">
                <span>Tax</span>
                <span>₹0.00</span>
              </div>
              <div className="border-t border-gray-200 pt-3">
                <div className="flex justify-between font-display text-xl font-bold text-text-primary">
                  <span>Total</span>
                  <span>₹{getTotalPrice().toFixed(2)}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handlePayment}
              disabled={loading || !shippingInfo.name || !shippingInfo.email || !shippingInfo.phone || !shippingInfo.address}
              className={`w-full btn-royal text-lg py-4 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </span>
              ) : (
                <>
                  <svg className="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  Pay Securely with Razorpay
                </>
              )}
            </button>

            <div className="mt-4 text-center">
              <p className="font-body text-text-muted text-sm">
                🔒 Your payment information is secure and encrypted
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
