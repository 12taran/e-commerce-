#!/bin/bash

# TechVault Complete Stack Startup Script
echo "🚀 Starting TechVault Complete Stack with Monitoring..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    print_error "Docker is not running. Please start Docker first."
    exit 1
fi

# Check if Docker Compose is available
if ! command -v docker-compose &> /dev/null; then
    print_error "Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

print_status "Stopping any existing containers..."
docker-compose down

print_status "Building and starting all services..."
docker-compose up -d --build

print_status "Waiting for services to be ready..."
sleep 10

# Check service health
print_status "Checking service health..."

# Check Database
if docker exec techvault-db pg_isready -U postgres -d techvault_store > /dev/null 2>&1; then
    print_success "✅ Database is ready"
else
    print_error "❌ Database is not ready"
fi

# Check Backend
if curl -s http://localhost:5000/health > /dev/null 2>&1; then
    print_success "✅ Backend API is ready"
else
    print_warning "⚠️  Backend API is not ready yet (may still be starting)"
fi

# Check Frontend
if curl -s http://localhost:8080 > /dev/null 2>&1; then
    print_success "✅ Frontend is ready"
else
    print_warning "⚠️  Frontend is not ready yet (may still be starting)"
fi

# Check Prometheus
if curl -s http://localhost:9091 > /dev/null 2>&1; then
    print_success "✅ Prometheus is ready"
else
    print_warning "⚠️  Prometheus is not ready yet"
fi

# Check Grafana
if curl -s http://localhost:3000 > /dev/null 2>&1; then
    print_success "✅ Grafana is ready"
else
    print_warning "⚠️  Grafana is not ready yet"
fi

echo ""
echo "🎉 TechVault Stack Started!"
echo ""
echo "📍 Service URLs:"
echo "   🏪 TechVault Store:    http://localhost:8080"
echo "   🔗 Backend API:        http://localhost:5000"
echo "   📊 Prometheus:         http://localhost:9091"
echo "   📈 Grafana:           http://localhost:3000"
echo "   🗄️  Database:          localhost:5433"
echo "   🔄 Redis:             localhost:6379"
echo "   🌐 Nginx Proxy:       http://localhost:80"
echo ""
echo "🔐 Default Credentials:"
echo "   📊 Grafana:           admin / admin123"
echo "   🏪 TechVault Admin:   admin@techvault.com / anything"
echo "   🗄️  Database:          postgres / password"
echo ""
echo "📋 Useful Commands:"
echo "   docker-compose logs -f [service]  # View logs"
echo "   docker-compose ps                 # Check status"
echo "   docker-compose down               # Stop all services"
echo "   docker-compose up -d              # Start all services"
echo ""
echo "🎯 Ready for testing! Visit http://localhost:8080 to start shopping!"
