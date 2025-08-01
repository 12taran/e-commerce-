import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Demo featured products
  const demoFeaturedProducts = [
    {
      id: 1,
      name: "Gaming Mechanical Keyboard",
      description: "RGB backlit mechanical keyboard with Cherry MX switches",
      price: 129.99,
      category: "Keyboards",
      image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400",
      stock: 15
    },
    {
      id: 2,
      name: "Wireless Gaming Mouse",
      description: "High-precision wireless gaming mouse with RGB lighting",
      price: 79.99,
      category: "Mice",
      image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
      stock: 23
    },
    {
      id: 4,
      name: "4K Gaming Monitor",
      description: "27-inch 4K gaming monitor with 144Hz refresh rate",
      price: 399.99,
      category: "Monitors",
      image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400",
      stock: 8
    }
  ];

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      // Try to fetch from API first
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/products/featured`);
      
      if (response.ok) {
        const data = await response.json();
        setFeaturedProducts(data.products || data);
      } else {
        throw new Error('API failed');
      }
    } catch (error) {
      console.error('Failed to fetch featured products from API, using demo data:', error);
      // Fallback to demo data
      setFeaturedProducts(demoFeaturedProducts);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-royal-gradient py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white opacity-5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-royal-accent opacity-10 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <h1 className="font-display text-6xl md:text-8xl font-bold text-white mb-6">
              <span className="text-royal-accent">Tech</span>Vault
            </h1>
            <p className="font-body text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto font-light">
              Your ultimate destination for premium gaming and tech equipment
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/products"
                className="btn-royal-accent text-lg px-8 py-4"
              >
                Explore Collection
              </Link>
              <Link
                to="/products"
                className="border-2 border-white text-white hover:bg-white hover:text-royal-primary font-semibold py-4 px-8 rounded-lg transition-all duration-300 text-lg"
              >
                Browse Catalog
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-light-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-6">
              Why Choose <span className="text-royal-primary">TechVault</span>?
            </h2>
            <p className="font-body text-text-secondary text-xl max-w-2xl mx-auto">
              We provide premium tech equipment trusted by professionals worldwide
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card-royal p-8 text-center group hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 bg-royal-gradient rounded-full flex items-center justify-center mx-auto mb-6 group-hover:animate-pulse-royal">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-display text-2xl font-semibold text-text-primary mb-4">Lightning Performance</h3>
              <p className="font-body text-text-secondary leading-relaxed">
                Ultra-responsive gaming gear engineered for zero-lag performance and competitive advantage
              </p>
            </div>
            <div className="card-royal p-8 text-center group hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 bg-royal-gradient rounded-full flex items-center justify-center mx-auto mb-6 group-hover:animate-pulse-royal">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-display text-2xl font-semibold text-text-primary mb-4">Premium Quality</h3>
              <p className="font-body text-text-secondary leading-relaxed">
                Every product undergoes rigorous testing and quality assurance for lasting durability
              </p>
            </div>
            <div className="card-royal p-8 text-center group hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 bg-royal-gradient rounded-full flex items-center justify-center mx-auto mb-6 group-hover:animate-pulse-royal">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="font-display text-2xl font-semibold text-text-primary mb-4">Pro Endorsed</h3>
              <p className="font-body text-text-secondary leading-relaxed">
                Tournament-grade equipment used and endorsed by esports professionals globally
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-6">
              Featured <span className="text-royal-accent">Products</span>
            </h2>
            <p className="font-body text-text-secondary text-xl max-w-2xl mx-auto">
              Discover our most popular and highly-rated gaming equipment
            </p>
          </div>
          
          {loading ? (
            <div className="text-center py-16">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-royal-primary"></div>
              <p className="font-body text-text-secondary mt-4 text-lg">Loading featured products...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          
          <div className="text-center mt-16">
            <Link
              to="/products"
              className="btn-royal text-lg px-8 py-4"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-royal-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="text-white">
              <div className="font-display text-4xl md:text-5xl font-bold mb-2">50K+</div>
              <div className="font-body text-blue-100 text-lg">Happy Gamers</div>
            </div>
            <div className="text-white">
              <div className="font-display text-4xl md:text-5xl font-bold mb-2">1000+</div>
              <div className="font-body text-blue-100 text-lg">Premium Products</div>
            </div>
            <div className="text-white">
              <div className="font-display text-4xl md:text-5xl font-bold mb-2">24/7</div>
              <div className="font-body text-blue-100 text-lg">Expert Support</div>
            </div>
            <div className="text-white">
              <div className="font-display text-4xl md:text-5xl font-bold mb-2">99%</div>
              <div className="font-body text-blue-100 text-lg">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-light-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-6">
            Stay <span className="text-royal-purple">Connected</span>
          </h2>
          <p className="font-body text-text-secondary text-xl mb-10 max-w-2xl mx-auto">
            Get exclusive access to new products, gaming tips, and special offers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="input-royal flex-1 text-lg"
            />
            <button className="btn-royal-accent text-lg px-8 py-3">
              Subscribe Now
            </button>
          </div>
          <p className="font-body text-text-muted text-sm mt-4">
            No spam, unsubscribe at any time
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
