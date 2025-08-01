#!/bin/bash

# Gaming Store Setup Script

set -e

echo "🎮 GameGear Pro Setup Script"
echo "=============================="

# Check prerequisites
echo "🔍 Checking prerequisites..."

if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "✅ Prerequisites check passed!"

# Choose deployment method
echo ""
echo "Choose deployment method:"
echo "1) Local development with Docker Compose"
echo "2) Kubernetes deployment (requires kubectl and minikube/cluster)"
echo "3) Just build Docker images"

read -p "Enter your choice (1-3): " choice

case $choice in
    1)
        echo "🚀 Starting local development environment..."
        docker-compose up --build -d
        echo ""
        echo "✅ Local environment is starting up!"
        echo "🌐 Frontend: http://localhost:3000"
        echo "🔧 Backend API: http://localhost:5000"
        echo "🗄️  Database: localhost:5432"
        echo ""
        echo "Demo accounts:"
        echo "Admin: admin@gamegearpro.com / admin123"
        echo "User: user@example.com / user123"
        echo ""
        echo "📊 Monitor with: docker-compose logs -f"
        echo "🛑 Stop with: docker-compose down"
        ;;
    2)
        if ! command -v kubectl &> /dev/null; then
            echo "❌ kubectl is not installed. Please install kubectl first."
            exit 1
        fi
        
        echo "🚀 Deploying to Kubernetes..."
        ./k8s/deploy.sh
        ;;
    3)
        echo "📦 Building Docker images..."
        docker build -t gaming-store-frontend:latest ./frontend
        docker build -t gaming-store-backend:latest ./backend
        echo "✅ Docker images built successfully!"
        ;;
    *)
        echo "❌ Invalid choice. Please run the script again."
        exit 1
        ;;
esac

echo ""
echo "🎉 Setup completed! Happy gaming! 🎮"
