const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const FacebookStrategy = require('passport-facebook').Strategy;
const session = require('express-session');
const Razorpay = require('razorpay');
const crypto = require('node:crypto');
const responseTime = require('response-time');
const client = require('prom-client');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_demo_key',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'demo_secret_key'
});

// Prometheus Metrics Setup
const register = new client.Registry();
client.collectDefaultMetrics({ register });

// Custom Metrics
const httpRequestDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.1, 0.5, 1, 2, 5]
});

const httpRequestsTotal = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status_code']
});

const activeUsersGauge = new client.Gauge({
  name: 'active_users_total',
  help: 'Number of active users'
});

const ordersTotal = new client.Counter({
  name: 'orders_total',
  help: 'Total number of orders placed',
  labelNames: ['status']
});

const revenueGauge = new client.Gauge({
  name: 'revenue_total',
  help: 'Total revenue generated'
});

// Register metrics
register.registerMetric(httpRequestDuration);
register.registerMetric(httpRequestsTotal);
register.registerMetric(activeUsersGauge);
register.registerMetric(ordersTotal);
register.registerMetric(revenueGauge);

// Metrics middleware
const metricsMiddleware = (req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = (Date.now() - start) / 1000;
    const route = req.route ? req.route.path : req.path;
    
    httpRequestDuration
      .labels(req.method, route, res.statusCode)
      .observe(duration);
    
    httpRequestsTotal
      .labels(req.method, route, res.statusCode)
      .inc();
  });
  
  next();
};

// Middleware
app.use(helmet());
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:8080', 'http://localhost:80'],
  credentials: true
}));
app.use(express.json());
app.use(responseTime());
app.use(metricsMiddleware);
app.use(session({
  secret: process.env.SESSION_SECRET || 'techvault-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 }
}));
app.use(passport.initialize());
app.use(passport.session());

// Metrics endpoint
app.get('/metrics', async (req, res) => {
  try {
    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
  } catch (error) {
    res.status(500).end(error);
  }
});

// Update active users count periodically
setInterval(() => {
  const activeUsers = Math.floor(Math.random() * 100) + 50;
  activeUsersGauge.set(activeUsers);
}, 30000);

// Passport configuration
passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await prisma.user.findUnique({ where: { id } });
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

// Auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'techvault-secret', (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Demo products data
const demoProducts = [
  {
    id: 1,
    name: "Gaming Mechanical Keyboard",
    description: "RGB backlit mechanical keyboard with Cherry MX switches",
    price: 129.99,
    category: "Keyboards",
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400",
    stock: 15,
    featured: true
  },
  {
    id: 2,
    name: "Wireless Gaming Mouse",
    description: "High-precision wireless gaming mouse with RGB lighting",
    price: 79.99,
    category: "Mice",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
    stock: 23,
    featured: true
  },
  {
    id: 3,
    name: "Gaming Headset",
    description: "7.1 surround sound gaming headset with noise cancellation",
    price: 99.99,
    category: "Audio",
    image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=400",
    stock: 18,
    featured: false
  },
  {
    id: 4,
    name: "4K Gaming Monitor",
    description: "27-inch 4K gaming monitor with 144Hz refresh rate",
    price: 399.99,
    category: "Monitors",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400",
    stock: 8,
    featured: true
  },
  {
    id: 5,
    name: "Gaming Chair",
    description: "Ergonomic gaming chair with lumbar support and RGB lighting",
    price: 299.99,
    category: "Furniture",
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400",
    stock: 12,
    featured: false
  },
  {
    id: 6,
    name: "Mechanical Switches",
    description: "Cherry MX Red mechanical switches for custom keyboards",
    price: 49.99,
    category: "Components",
    image: "https://images.unsplash.com/photo-1595044426077-d36d9236d54a?w=400",
    stock: 50,
    featured: false
  }
];

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'TechVault API with Monitoring is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// System info endpoint
app.get('/api/system/info', (req, res) => {
  res.json({
    nodeVersion: process.version,
    platform: process.platform,
    architecture: process.arch,
    uptime: process.uptime(),
    memoryUsage: process.memoryUsage(),
    cpuUsage: process.cpuUsage()
  });
});

// OAuth Routes
app.get('/api/auth/google', (req, res) => {
  return res.status(400).json({ 
    error: 'Google OAuth not configured. Please use email/password login.' 
  });
});

app.get('/api/auth/facebook', (req, res) => {
  return res.status(400).json({ 
    error: 'Facebook OAuth not configured. Please use email/password login.' 
  });
});

// Regular Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const demoUser = {
      id: Date.now(),
      name,
      email,
      role: email.includes('admin') ? 'ADMIN' : 'USER',
      provider: 'local'
    };

    const token = jwt.sign(
      { userId: demoUser.id, email: demoUser.email, role: demoUser.role },
      process.env.JWT_SECRET || 'techvault-secret',
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      user: {
        id: demoUser.id,
        name: demoUser.name,
        email: demoUser.email,
        role: demoUser.role
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const demoUser = {
      id: Date.now(),
      name: email.split('@')[0],
      email,
      role: email.includes('admin') ? 'ADMIN' : 'USER',
      provider: 'demo'
    };

    const token = jwt.sign(
      { userId: demoUser.id, email: demoUser.email, role: demoUser.role },
      process.env.JWT_SECRET || 'techvault-secret',
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: demoUser
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Payment Routes
app.post('/api/payment/create-order', authenticateToken, async (req, res) => {
  try {
    const { amount, currency = 'INR', receipt } = req.body;

    // Demo order for testing
    const order = {
      id: `order_${Date.now()}`,
      amount: amount * 100,
      currency,
      receipt: receipt || `receipt_${Date.now()}`
    };
    
    res.json({
      success: true,
      order,
      key: process.env.RAZORPAY_KEY_ID || 'rzp_test_demo_key'
    });
  } catch (error) {
    console.error('Payment order creation error:', error);
    res.status(500).json({ error: 'Failed to create payment order' });
  }
});

app.post('/api/payment/verify', authenticateToken, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderData } = req.body;

    // Demo verification - always success
    ordersTotal.labels('completed').inc();
    revenueGauge.inc(orderData.totalAmount);

    const order = {
      id: Date.now(),
      userId: req.user.userId,
      totalAmount: orderData.totalAmount,
      paymentId: razorpay_payment_id,
      paymentStatus: 'COMPLETED',
      status: 'CONFIRMED',
      createdAt: new Date()
    };

    res.json({
      success: true,
      message: 'Payment verified successfully',
      order
    });
  } catch (error) {
    console.error('Payment verification error:', error);
    res.status(500).json({ error: 'Payment verification failed' });
  }
});

// Product Routes
app.get('/api/products', async (req, res) => {
  try {
    const { category, search, minPrice, maxPrice } = req.query;
    
    let filteredProducts = [...demoProducts];

    if (category) {
      filteredProducts = filteredProducts.filter(p => p.category === category);
    }
    if (search) {
      filteredProducts = filteredProducts.filter(p => 
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (minPrice) {
      filteredProducts = filteredProducts.filter(p => p.price >= parseFloat(minPrice));
    }
    if (maxPrice) {
      filteredProducts = filteredProducts.filter(p => p.price <= parseFloat(maxPrice));
    }

    const categories = [...new Set(demoProducts.map(p => p.category))];

    res.json({
      products: filteredProducts,
      categories,
      total: filteredProducts.length
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ error: 'Failed to get products' });
  }
});

app.get('/api/products/featured', async (req, res) => {
  try {
    const featuredProducts = demoProducts.filter(p => p.featured);
    res.json({ products: featuredProducts });
  } catch (error) {
    console.error('Get featured products error:', error);
    res.status(500).json({ error: 'Failed to get featured products' });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const product = demoProducts.find(p => p.id === parseInt(id));
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ error: 'Failed to get product' });
  }
});

// Order Routes
app.get('/api/orders', authenticateToken, async (req, res) => {
  try {
    res.json({ orders: [] });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ error: 'Failed to get orders' });
  }
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    
    console.log('Contact form submission:', { name, email, phone, subject, message });
    
    res.json({ success: true, message: 'Message sent successfully' });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 TechVault API with Monitoring running on port ${PORT}`);
  console.log(`📊 Metrics endpoint: http://localhost:${PORT}/metrics`);
  console.log(`🎮 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 Health check: http://localhost:${PORT}/health`);
  console.log(`💳 Razorpay Integration: Ready`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('Shutting down gracefully...');
  await prisma.$disconnect();
  process.exit(0);
});
