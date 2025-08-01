#!/bin/bash

# Gaming Store Kubernetes Cleanup Script

set -e

echo "🧹 Cleaning up Gaming Store deployment..."

# Delete all resources in the gaming-store namespace
kubectl delete namespace gaming-store --ignore-not-found=true

# Wait for namespace to be fully deleted
echo "⏳ Waiting for namespace to be deleted..."
kubectl wait --for=delete namespace/gaming-store --timeout=60s || true

# Remove Docker images (optional)
read -p "Do you want to remove Docker images? (y/N): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🗑️  Removing Docker images..."
    docker rmi gaming-store-frontend:latest || true
    docker rmi gaming-store-backend:latest || true
fi

echo "✅ Cleanup completed!"
