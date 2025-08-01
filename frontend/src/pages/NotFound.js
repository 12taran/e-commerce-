import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="font-display text-9xl font-bold text-royal-primary mb-4">404</h1>
          <div className="w-24 h-1 bg-royal-accent mx-auto mb-8"></div>
        </div>
        
        <h2 className="font-display text-4xl font-bold text-text-primary mb-4">
          Page Not Found
        </h2>
        <p className="font-body text-text-secondary text-lg mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved to a different location.
        </p>
        
        <div className="space-y-4">
          <Link
            to="/"
            className="btn-royal text-lg px-8 py-4 inline-block"
          >
            Go Home
          </Link>
          <div className="flex justify-center space-x-4">
            <Link
              to="/products"
              className="font-body text-royal-primary hover:text-royal-secondary transition-colors duration-200"
            >
              Browse Products
            </Link>
            <span className="text-text-muted">•</span>
            <Link
              to="/contact"
              className="font-body text-royal-primary hover:text-royal-secondary transition-colors duration-200"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
