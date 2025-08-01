#!/bin/bash

# Gaming Store Kubernetes Deployment Script

set -e

echo "🎮 Starting Gaming Store Deployment..."

# Build Docker images
echo "📦 Building Docker images..."
docker build -t gaming-store-frontend:latest ./frontend
docker build -t gaming-store-backend:latest ./backend

# If using minikube, load images
if command -v minikube &> /dev/null; then
    echo "🔄 Loading images into minikube..."
    minikube image load gaming-store-frontend:latest
    minikube image load gaming-store-backend:latest
fi

# Create namespace
echo "🏗️  Creating namespace..."
kubectl apply -f k8s/namespace.yaml

# Deploy PostgreSQL
echo "🗄️  Deploying PostgreSQL..."
kubectl apply -f k8s/postgres-pv.yaml
kubectl apply -f k8s/postgres.yaml

# Wait for PostgreSQL to be ready
echo "⏳ Waiting for PostgreSQL to be ready..."
kubectl wait --for=condition=ready pod -l app=postgres -n gaming-store --timeout=300s

# Deploy Backend
echo "🚀 Deploying Backend..."
kubectl apply -f k8s/backend.yaml

# Wait for backend to be ready
echo "⏳ Waiting for Backend to be ready..."
kubectl wait --for=condition=ready pod -l app=backend -n gaming-store --timeout=300s

# Deploy Frontend
echo "🌐 Deploying Frontend..."
kubectl apply -f k8s/frontend.yaml

# Wait for frontend to be ready
echo "⏳ Waiting for Frontend to be ready..."
kubectl wait --for=condition=ready pod -l app=frontend -n gaming-store --timeout=300s

echo "✅ Deployment completed successfully!"

# Show service information
echo "📋 Service Information:"
kubectl get services -n gaming-store

# If using minikube, show URLs
if command -v minikube &> /dev/null; then
    echo ""
    echo "🔗 Access URLs:"
    echo "Frontend: $(minikube service frontend -n gaming-store --url)"
    echo "Backend: $(minikube service backend -n gaming-store --url)"
fi

echo ""
echo "🎉 Gaming Store is now running!"
echo "📊 Monitor with: kubectl get pods -n gaming-store"
