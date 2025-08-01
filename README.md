# 🏪 TechVault - Complete E-commerce Platform with Monitoring

A full-stack e-commerce platform built with React, Node.js, PostgreSQL, and comprehensive monitoring using Prometheus & Grafana.

## 🚀 Quick Start

```bash
# Start the complete stack
./start.sh

# Or manually with Docker Compose
docker-compose up -d --build
```

## 📋 Services Overview

| Service | Port | Description | URL |
|---------|------|-------------|-----|
| **Frontend** | 8080 | React.js Web App | http://localhost:8080 |
| **Backend** | 5000 | Node.js API Server | http://localhost:5000 |
| **Database** | 5433 | PostgreSQL Database | localhost:5433 |
| **Prometheus** | 9091 | Metrics Collection | http://localhost:9091 |
| **Grafana** | 3000 | Monitoring Dashboard | http://localhost:3000 |
| **Redis** | 6379 | Caching & Sessions | localhost:6379 |
| **Nginx** | 80 | Reverse Proxy | http://localhost:80 |
| **Node Exporter** | 9100 | System Metrics | http://localhost:9100 |

## 🎯 Features

### 🛍️ E-commerce Features
- **Product Catalog** with search and filtering
- **Shopping Cart** with persistent storage
- **Secure Checkout** with Razorpay integration
- **User Authentication** (Email/Password + OAuth)
- **Order Management** with tracking
- **Admin Dashboard** for store management
- **Responsive Design** for all devices

### 📊 Monitoring & Observability
- **Prometheus** metrics collection
- **Grafana** dashboards and alerts
- **System monitoring** with Node Exporter
- **Application metrics** (requests, errors, performance)
- **Business metrics** (orders, revenue, users)
- **Health checks** and uptime monitoring

### 🔒 Security Features
- **JWT Authentication** with secure tokens
- **OAuth Integration** (Google/Facebook ready)
- **Rate Limiting** on API endpoints
- **CORS Protection** and security headers
- **Input Validation** and sanitization
- **Secure Payment Processing** with Razorpay

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│     Nginx       │    │   Prometheus    │    │    Grafana      │
│  Reverse Proxy  │    │     Metrics     │    │   Dashboard     │
│   Port: 80      │    │   Port: 9091    │    │   Port: 3000    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       │                       │
┌─────────────────┐              │              ┌─────────────────┐
│    Frontend     │              │              │  Node Exporter  │
│   React.js      │              │              │ System Metrics  │
│   Port: 8080    │              │              │   Port: 9100    │
└─────────────────┘              │              └─────────────────┘
         │                       │                       │
         ▼                       ▼                       │
┌─────────────────┐    ┌─────────────────┐              │
│     Backend     │◄───┤     Redis       │              │
│    Node.js      │    │   Cache/Session │              │
│   Port: 5000    │    │   Port: 6379    │              │
└─────────────────┘    └─────────────────┘              │
         │                                               │
         ▼                                               │
┌─────────────────┐                                     │
│   PostgreSQL    │◄────────────────────────────────────┘
│    Database     │
│   Port: 5433    │
└─────────────────┘
```

## 🔧 Configuration

### Environment Variables

The system uses environment variables for configuration. Key variables include:

```env
# Database
DATABASE_URL=postgresql://postgres:password@postgres:5432/techvault_store

# JWT
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d

# OAuth (Optional)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
FACEBOOK_APP_ID=your-facebook-app-id
FACEBOOK_APP_SECRET=your-facebook-app-secret

# Razorpay
RAZORPAY_KEY_ID=your-razorpay-key
RAZORPAY_KEY_SECRET=your-razorpay-secret

# Monitoring
ENABLE_METRICS=true
METRICS_PORT=9090
```

## 📊 Monitoring Setup

### Prometheus Metrics

The backend exposes the following metrics:

- `http_request_duration_seconds` - Request response times
- `http_requests_total` - Total HTTP requests
- `active_users_total` - Number of active users
- `orders_total` - Total orders placed
- `revenue_total` - Total revenue generated

### Grafana Dashboards

Pre-configured dashboards include:

- **TechVault Overview** - Key business metrics
- **System Performance** - CPU, memory, disk usage
- **API Performance** - Request rates, response times, errors
- **Database Metrics** - Connection pools, query performance

### Accessing Monitoring

1. **Grafana Dashboard**: http://localhost:3000
   - Username: `admin`
   - Password: `admin123`

2. **Prometheus**: http://localhost:9091
   - Direct access to metrics and queries

## 🧪 Testing

### Manual Testing

1. **Visit the store**: http://localhost:8080
2. **Browse products** and add to cart
3. **Register/Login** with any credentials
4. **Complete checkout** using test payment
5. **View orders** in your profile
6. **Access admin panel** with admin@techvault.com

### API Testing

```bash
# Health check
curl http://localhost:5000/health

# Get products
curl http://localhost:5000/api/products

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password"}'
```

### Load Testing

```bash
# Install Apache Bench
sudo apt-get install apache2-utils

# Test API performance
ab -n 1000 -c 10 http://localhost:5000/api/products
```

## 🔐 Authentication

### Regular Login
- Use any email/password combination
- Instant access with demo mode
- JWT tokens for session management

### OAuth Setup (Optional)
1. **Google OAuth**:
   - Create project in Google Cloud Console
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Update `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`

2. **Facebook OAuth**:
   - Create app in Facebook Developers
   - Add Facebook Login product
   - Update `FACEBOOK_APP_ID` and `FACEBOOK_APP_SECRET`

## 💳 Payment Integration

### Razorpay Setup
1. Create account at https://razorpay.com
2. Get API keys from dashboard
3. Update `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`
4. Test with provided test cards

### Test Cards
- **Success**: 4111 1111 1111 1111
- **Failure**: 4000 0000 0000 0002

## 🚀 Deployment

### Production Deployment

1. **Update environment variables** with production values
2. **Set up SSL certificates** in nginx/ssl/
3. **Configure domain names** in nginx.conf
4. **Set up monitoring alerts** in Grafana
5. **Enable backup strategies** for database

### Docker Swarm (Optional)

```bash
# Initialize swarm
docker swarm init

# Deploy stack
docker stack deploy -c docker-compose.yml techvault
```

### Kubernetes (Optional)

```bash
# Convert to Kubernetes manifests
kompose convert

# Deploy to cluster
kubectl apply -f .
```

## 📝 Development

### Local Development

```bash
# Start only database
docker-compose up -d postgres redis

# Run backend locally
cd backend
npm install
npm run dev

# Run frontend locally
cd frontend
npm install
npm start
```

### Adding New Features

1. **Backend**: Add routes in `backend/server.js`
2. **Frontend**: Add components in `frontend/src/`
3. **Database**: Update Prisma schema in `backend/prisma/`
4. **Monitoring**: Add metrics in backend code

## 🛠️ Troubleshooting

### Common Issues

1. **Port conflicts**: Change ports in docker-compose.yml
2. **Database connection**: Check DATABASE_URL format
3. **OAuth not working**: Verify credentials and callback URLs
4. **Metrics not showing**: Check Prometheus targets
5. **Frontend not loading**: Verify nginx configuration

### Logs

```bash
# View all logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f postgres
```

### Health Checks

```bash
# Check all services
docker-compose ps

# Test endpoints
curl http://localhost:5000/health
curl http://localhost:8080
curl http://localhost:9091/-/healthy
curl http://localhost:3000/api/health
```

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/google` - Google OAuth
- `GET /api/auth/facebook` - Facebook OAuth

### Product Endpoints
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/products/featured` - Get featured products

### Order Endpoints
- `GET /api/orders` - Get user orders
- `POST /api/payment/create-order` - Create payment order
- `POST /api/payment/verify` - Verify payment

### System Endpoints
- `GET /health` - Health check
- `GET /metrics` - Prometheus metrics
- `GET /api/system/info` - System information

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React** - Frontend framework
- **Node.js** - Backend runtime
- **PostgreSQL** - Database
- **Prometheus** - Metrics collection
- **Grafana** - Monitoring dashboards
- **Docker** - Containerization
- **Nginx** - Reverse proxy
- **Razorpay** - Payment processing

---

**🎉 TechVault - Your Complete E-commerce Solution with Monitoring!**

For support, please open an issue or contact the development team.
