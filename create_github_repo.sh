#!/bin/bash
# GitHub Repository Setup Script for PhoNeMic
# Run this script to create and push to GitHub

set -e

echo "=========================================="
echo "PhoNeMic GitHub Repository Setup"
echo "=========================================="
echo ""

# Check if gh CLI is installed
if ! command -v gh &> /dev/null; then
    echo "❌ GitHub CLI (gh) is not installed."
    echo "Install it from: https://cli.github.com/"
    exit 1
fi

# Authenticate if needed
echo "Checking GitHub authentication..."
if ! gh auth status &> /dev/null; then
    echo "Please authenticate with GitHub:"
    gh auth login
fi

# Get current user
OWNER=$(gh repo view --json owner,name -o owner.login)
echo "✓ Authenticated as: $OWNER"

# Repository name
REPO_NAME="PhoNeMic"

# Check if repo already exists
if gh repo view "$OWNER/$REPO_NAME" &> /dev/null; then
    echo "⚠️  Repository $OWNER/$REPO_NAME already exists."
    echo "Using existing repository."
else
    echo "Creating repository: $OWNER/$REPO_NAME"
    gh repo create "$REPO_NAME" \
        --public \
        --description "PhoNeMic - Pure Python Mumble server for wireless phone microphones. DEVELOPMENT PROJECT - NOT PRODUCTION READY."

    echo "✓ Repository created: https://github.com/$OWNER/$REPO_NAME"
fi

# Configure git remote
echo ""
echo "Configuring git remote..."
if ! git remote get-url origin &> /dev/null; then
    git remote add origin "https://github.com/$OWNER/$REPO_NAME.git"
    echo "✓ Added remote: origin"
else
    echo "⚠️  Remote 'origin' already exists."
fi

# Update README with GitHub-specific version
echo ""
echo "Updating README for GitHub..."
if [ -f "README_GITHUB.md" ]; then
    cp README_GITHUB.md README.md
    echo "✓ README updated"
else
    echo "⚠️  README_GITHUB.md not found, keeping existing README"
fi

# Add all files
echo ""
echo "Staging files..."
git add -A

# Commit if there are changes
if git diff --cached --quiet; then
    echo "No changes to commit."
else
    echo "Committing changes..."
    git commit -m "Initial commit: PhoNeMic wireless microphone server

- Pure Python Mumble server implementation
- Virtual microphone via PipeWire/PulseAudio
- Tailscale support for remote connections
- Automatic cleanup on exit
- Development project - NOT PRODUCTION READY"
    echo "✓ Changes committed"
fi

# Push to GitHub
echo ""
echo "Pushing to GitHub..."
git push -u origin main

echo ""
echo "=========================================="
echo "✓ Repository Setup Complete!"
echo "=========================================="
echo ""
echo "Repository: https://github.com/$OWNER/$REPO_NAME"
echo ""
echo "Next steps:"
echo "1. Star the repository if you find it useful!"
echo "2. Check the README for usage instructions"
echo "3. Report issues on GitHub"
echo ""
