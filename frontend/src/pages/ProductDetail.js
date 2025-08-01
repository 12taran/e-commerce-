import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);

  // Demo products for fallback
  const demoProducts = [
    {
      id: 1,
      name: "Gaming Mechanical Keyboard",
      description: "RGB backlit mechanical keyboard with Cherry MX switches. Perfect for gaming and productivity with tactile feedback and customizable lighting.",
      price: 129.99,
      category: "Keyboards",
      image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600",
      images: [
        "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600",
        "https://images.unsplash.com/photo-1595044426077-d36d9236d54a?w=600",
        "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?w=600"
      ],
      stock: 15,
      features: [
        "Cherry MX Red switches",
        "RGB backlighting",
        "Anti-ghosting technology",
        "Detachable USB-C cable",
        "Aluminum frame"
      ],
      specifications: {
        "Switch Type": "Cherry MX Red",
        "Layout": "Full Size (104 keys)",
        "Backlighting": "RGB",
        "Connection": "USB-C",
        "Dimensions": "440 × 135 × 35 mm"
      }
    },
    {
      id: 2,
      name: "Wireless Gaming Mouse",
      description: "High-precision wireless gaming mouse with RGB lighting and customizable DPI settings for competitive gaming.",
      price: 79.99,
      category: "Mice",
      image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600",
      images: [
        "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600",
        "https://images.unsplash.com/photo-1563297007-0686b7003af7?w=600"
      ],
      stock: 23,
      features: [
        "25,600 DPI sensor",
        "Wireless 2.4GHz connection",
        "RGB lighting zones",
        "Programmable buttons",
        "80-hour battery life"
      ],
      specifications: {
        "DPI": "Up to 25,600",
        "Connection": "2.4GHz Wireless",
        "Battery": "80 hours",
        "Weight": "85g",
        "Buttons": "8 programmable"
      }
    },
    {
      id: 3,
      name: "Gaming Headset",
      description: "7.1 surround sound gaming headset with noise cancellation and crystal-clear microphone.",
      price: 99.99,
      category: "Audio",
      image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=600",
      images: [
        "https://images.unsplash.com/photo-1599669454699-248893623440?w=600"
      ],
      stock: 18,
      features: [
        "7.1 surround sound",
        "Noise cancellation",
        "Detachable microphone",
        "Memory foam ear cups",
        "RGB lighting"
      ],
      specifications: {
        "Driver": "50mm",
        "Frequency": "20Hz - 20kHz",
        "Impedance": "32Ω",
        "Connection": "USB + 3.5mm",
        "Cable Length": "2m"
      }
    },
    {
      id: 4,
      name: "4K Gaming Monitor",
      description: "27-inch 4K gaming monitor with 144Hz refresh rate and HDR support for immersive gaming experience.",
      price: 399.99,
      category: "Monitors",
      image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600",
      images: [
        "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600"
      ],
      stock: 8,
      features: [
        "4K UHD resolution",
        "144Hz refresh rate",
        "HDR10 support",
        "1ms response time",
        "FreeSync Premium"
      ],
      specifications: {
        "Resolution": "3840 × 2160",
        "Refresh Rate": "144Hz",
        "Panel Type": "IPS",
        "Response Time": "1ms",
        "Brightness": "400 nits"
      }
    },
    {
      id: 5,
      name: "Gaming Chair",
      description: "Ergonomic gaming chair with lumbar support and RGB lighting for comfortable long gaming sessions.",
      price: 299.99,
      category: "Furniture",
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600",
      images: [
        "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600"
      ],
      stock: 12,
      features: [
        "Ergonomic design",
        "Lumbar support",
        "RGB lighting",
        "Height adjustment",
        "360° swivel"
      ],
      specifications: {
        "Material": "PU Leather",
        "Weight Capacity": "150kg",
        "Height Range": "120-130cm",
        "Armrests": "4D adjustable",
        "Warranty": "2 years"
      }
    },
    {
      id: 6,
      name: "Mechanical Switches",
      description: "Cherry MX Red mechanical switches for custom keyboards. Pack of 110 switches.",
      price: 49.99,
      category: "Components",
      image: "https://images.unsplash.com/photo-1595044426077-d36d9236d54a?w=600",
      images: [
        "https://images.unsplash.com/photo-1595044426077-d36d9236d54a?w=600"
      ],
      stock: 50,
      features: [
        "Cherry MX Red switches",
        "Linear actuation",
        "45g actuation force",
        "Gold-plated contacts",
        "110 switches included"
      ],
      specifications: {
        "Type": "Linear",
        "Actuation Force": "45g",
        "Travel Distance": "4mm",
        "Lifespan": "100 million clicks",
        "Quantity": "110 switches"
      }
    }
  ];

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      // Try to fetch from API first
      const response = await fetch(`http://localhost:5000/api/products/${id}`);
      
      if (response.ok) {
        const data = await response.json();
        setProduct(data);
      } else {
        throw new Error('API failed');
      }
    } catch (error) {
      console.error('Failed to fetch product from API, using demo data:', error);
      // Fallback to demo data
      const demoProduct = demoProducts.find(p => p.id === parseInt(id));
      if (demoProduct) {
        setProduct(demoProduct);
      } else {
        setError('Product not found');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        addToCart(product);
      }
      // Show success message or redirect
      navigate('/cart');
    }
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-royal-primary mb-4"></div>
          <p className="font-body text-text-secondary text-lg">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-6">😞</div>
          <h2 className="font-display text-3xl font-bold text-text-primary mb-4">Product Not Found</h2>
          <p className="font-body text-text-secondary text-lg mb-8">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <button
            onClick={() => navigate('/products')}
            className="btn-royal"
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  const productImages = product.images || [product.image];

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm font-body text-text-muted mb-8">
          <button onClick={() => navigate('/')} className="hover:text-royal-primary">Home</button>
          <span>/</span>
          <button onClick={() => navigate('/products')} className="hover:text-royal-primary">Products</button>
          <span>/</span>
          <span className="text-text-primary">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-light-secondary rounded-xl overflow-hidden">
              <img
                src={productImages[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {productImages.length > 1 && (
              <div className="flex space-x-4">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors duration-200 ${
                      selectedImage === index ? 'border-royal-primary' : 'border-gray-200'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <span className="bg-royal-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                  {product.category}
                </span>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${i < 4 ? 'text-royal-accent' : 'text-gray-300'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="font-body text-text-muted text-sm ml-2">(4.0)</span>
                </div>
              </div>
              <h1 className="font-display text-4xl font-bold text-text-primary mb-4">
                {product.name}
              </h1>
              <p className="font-body text-text-secondary text-lg leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="border-t border-b border-gray-200 py-6">
              <div className="font-display text-4xl font-bold text-royal-primary mb-2">
                ₹{product.price}
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  product.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                </span>
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <span className="font-body text-text-primary font-medium">Quantity:</span>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    className="w-10 h-10 bg-light-secondary border border-gray-300 rounded-lg text-text-primary hover:bg-royal-primary hover:text-white transition-colors duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                    </svg>
                  </button>
                  <span className="font-body text-text-primary font-semibold w-12 text-center text-lg">
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= product.stock}
                    className="w-10 h-10 bg-light-secondary border border-gray-300 rounded-lg text-text-primary hover:bg-royal-primary hover:text-white transition-colors duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className={`flex-1 font-semibold py-4 px-6 rounded-lg transition-all duration-300 ${
                    product.stock > 0
                      ? 'bg-royal-primary hover:bg-blue-800 text-white transform hover:scale-105 shadow-md hover:shadow-lg'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {product.stock > 0 ? (
                    <span className="flex items-center justify-center">
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                      </svg>
                      Add to Cart
                    </span>
                  ) : (
                    'Out of Stock'
                  )}
                </button>
                <button className="btn-royal-outline py-4 px-6">
                  <svg className="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  Wishlist
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button className="border-b-2 border-royal-primary text-royal-primary py-4 px-1 font-medium text-sm">
                Features
              </button>
              <button className="border-b-2 border-transparent text-text-muted hover:text-text-primary py-4 px-1 font-medium text-sm">
                Specifications
              </button>
              <button className="border-b-2 border-transparent text-text-muted hover:text-text-primary py-4 px-1 font-medium text-sm">
                Reviews
              </button>
            </nav>
          </div>

          <div className="py-8">
            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-display text-2xl font-bold text-text-primary mb-6">Key Features</h3>
                <ul className="space-y-3">
                  {product.features?.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <svg className="w-5 h-5 text-royal-primary mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="font-body text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold text-text-primary mb-6">Specifications</h3>
                <div className="space-y-3">
                  {product.specifications && Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-gray-100">
                      <span className="font-body text-text-muted font-medium">{key}:</span>
                      <span className="font-body text-text-primary">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
