import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    minPrice: '',
    maxPrice: '',
    search: ''
  });
  const [categories, setCategories] = useState([]);

  // Demo products data
  const demoProducts = [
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
      id: 3,
      name: "Gaming Headset",
      description: "7.1 surround sound gaming headset with noise cancellation",
      price: 99.99,
      category: "Audio",
      image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=400",
      stock: 18
    },
    {
      id: 4,
      name: "4K Gaming Monitor",
      description: "27-inch 4K gaming monitor with 144Hz refresh rate",
      price: 399.99,
      category: "Monitors",
      image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400",
      stock: 8
    },
    {
      id: 5,
      name: "Gaming Chair",
      description: "Ergonomic gaming chair with lumbar support and RGB lighting",
      price: 299.99,
      category: "Furniture",
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400",
      stock: 12
    },
    {
      id: 6,
      name: "Mechanical Switches",
      description: "Cherry MX Red mechanical switches for custom keyboards",
      price: 49.99,
      category: "Components",
      image: "https://images.unsplash.com/photo-1595044426077-d36d9236d54a?w=400",
      stock: 50
    }
  ];

  const demoCategories = ["Keyboards", "Mice", "Audio", "Monitors", "Furniture", "Components"];

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      // Try to fetch from API first
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/products?${new URLSearchParams(filters)}`);
      
      if (response.ok) {
        const data = await response.json();
        setProducts(data.products || data);
        setCategories(data.categories || demoCategories);
      } else {
        throw new Error('API failed');
      }
    } catch (error) {
      console.error('Failed to fetch products from API, using demo data:', error);
      
      // Fallback to demo data
      let filteredProducts = demoProducts;

      // Apply filters
      if (filters.category) {
        filteredProducts = filteredProducts.filter(p => p.category === filters.category);
      }
      if (filters.search) {
        filteredProducts = filteredProducts.filter(p => 
          p.name.toLowerCase().includes(filters.search.toLowerCase()) ||
          p.description.toLowerCase().includes(filters.search.toLowerCase())
        );
      }
      if (filters.minPrice) {
        filteredProducts = filteredProducts.filter(p => p.price >= parseFloat(filters.minPrice));
      }
      if (filters.maxPrice) {
        filteredProducts = filteredProducts.filter(p => p.price <= parseFloat(filters.maxPrice));
      }

      setProducts(filteredProducts);
      setCategories(demoCategories);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      minPrice: '',
      maxPrice: '',
      search: ''
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-royal-primary mb-4"></div>
          <p className="font-body text-text-secondary text-lg">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <section className="bg-royal-gradient py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-4">
            Gaming <span className="text-royal-accent">Products</span>
          </h1>
          <p className="font-body text-blue-100 text-xl max-w-2xl mx-auto">
            Discover our premium collection of professional gaming equipment
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters Section */}
        <div className="card-royal p-8 mb-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
            <h2 className="font-display text-2xl font-semibold text-text-primary mb-4 lg:mb-0">
              Filter Products
            </h2>
            <button
              onClick={clearFilters}
              className="text-royal-primary hover:text-royal-secondary font-medium transition-colors duration-200 self-start lg:self-auto"
            >
              Clear All Filters
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="block font-body text-text-primary font-medium mb-2">Search Products</label>
              <div className="relative">
                <input
                  type="text"
                  name="search"
                  value={filters.search}
                  onChange={handleFilterChange}
                  placeholder="Search by name or description..."
                  className="input-royal pl-10"
                />
                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            
            <div>
              <label className="block font-body text-text-primary font-medium mb-2">Category</label>
              <select
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
                className="input-royal"
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block font-body text-text-primary font-medium mb-2">Min Price</label>
              <div className="relative">
                <input
                  type="number"
                  name="minPrice"
                  value={filters.minPrice}
                  onChange={handleFilterChange}
                  placeholder="0"
                  className="input-royal pl-8"
                />
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted">$</span>
              </div>
            </div>
            
            <div>
              <label className="block font-body text-text-primary font-medium mb-2">Max Price</label>
              <div className="relative">
                <input
                  type="number"
                  name="maxPrice"
                  value={filters.maxPrice}
                  onChange={handleFilterChange}
                  placeholder="999"
                  className="input-royal pl-8"
                />
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted">$</span>
              </div>
            </div>
          </div>
        </div>

        {/* Results Summary */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <p className="font-body text-text-secondary mb-4 sm:mb-0">
            Showing <span className="font-semibold text-text-primary">{products.length}</span> products
          </p>
          <div className="flex items-center space-x-4">
            <label className="font-body text-text-secondary">Sort by:</label>
            <select className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-royal-primary focus:border-transparent">
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Name: A to Z</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-light-secondary rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.5-1.01-6-2.709M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </div>
            <h3 className="font-display text-2xl font-semibold text-text-primary mb-4">No Products Found</h3>
            <p className="font-body text-text-secondary text-lg mb-6 max-w-md mx-auto">
              We couldn't find any products matching your criteria. Try adjusting your filters.
            </p>
            <button
              onClick={clearFilters}
              className="btn-royal"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
