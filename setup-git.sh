#!/bin/bash

# Navigate to project directory
cd "$(dirname "$0")"

# Initialize git repository (if not already initialized)
if [ ! -d .git ]; then
    echo "Initializing git repository..."
    git init
fi

# Add remote repository
echo "Setting up remote repository..."
git remote remove origin 2>/dev/null
git remote add origin https://github.com/Kotchamon-20/metalroofing.git

# Pull from repository first (if it has content)
echo "Pulling from repository..."
git branch -M main 2>/dev/null || true
git pull origin main --allow-unrelated-histories 2>/dev/null || echo "Repository is empty or pull failed, continuing..."

# Add all files
echo "Adding files..."
git add .

# Commit changes
echo "Committing changes..."
git commit -m "Initial commit" || echo "No changes to commit or already committed"

# Push to repository
echo "Pushing to repository..."
git push -u origin main

echo "Done! Files have been pushed to https://github.com/Kotchamon-20/metalroofing.git"

