import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const OrderSuccess = () => {
  const location = useLocation();
  const { orderId, paymentId } = location.state || {};

  return (
    <div className="min-h-screen bg-light-secondary flex items-center justify-center py-12">
      <div className="max-w-md w-full">
        <div className="card-royal p-8 text-center">
          {/* Success Icon */}
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          {/* Success Message */}
          <h1 className="font-display text-3xl font-bold text-text-primary mb-4">
            Order Successful! 🎉
          </h1>
          <p className="font-body text-text-secondary text-lg mb-6">
            Thank you for your purchase. Your order has been confirmed and will be processed shortly.
          </p>

          {/* Order Details */}
          {orderId && (
            <div className="bg-light-secondary rounded-lg p-4 mb-6">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-body text-text-muted">Order ID:</span>
                  <span className="font-body font-semibold text-text-primary">#{orderId}</span>
                </div>
                {paymentId && (
                  <div className="flex justify-between">
                    <span className="font-body text-text-muted">Payment ID:</span>
                    <span className="font-body font-semibold text-text-primary">{paymentId}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="font-body text-text-muted">Status:</span>
                  <span className="font-body font-semibold text-green-600">Confirmed</span>
                </div>
              </div>
            </div>
          )}

          {/* What's Next */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <h3 className="font-body text-blue-800 font-semibold text-sm mb-2">What's Next?</h3>
            <ul className="font-body text-blue-700 text-sm space-y-1 text-left">
              <li>• You'll receive an order confirmation email shortly</li>
              <li>• We'll notify you when your order ships</li>
              <li>• Track your order in the Orders section</li>
              <li>• Estimated delivery: 3-5 business days</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Link
              to="/orders"
              className="w-full btn-royal"
            >
              View Order Details
            </Link>
            <Link
              to="/products"
              className="w-full btn-royal-outline"
            >
              Continue Shopping
            </Link>
          </div>

          {/* Support */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="font-body text-text-muted text-sm mb-2">
              Need help with your order?
            </p>
            <Link
              to="/contact"
              className="font-body text-royal-primary hover:text-royal-secondary font-medium text-sm"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
