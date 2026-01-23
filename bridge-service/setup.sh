#!/bin/bash

# VDO.Ninja Studio Bridge Service - Setup Script
# This script helps set up the bridge service quickly

set -e

echo "╔════════════════════════════════════════════════════════════════╗"
echo "║  VDO.Ninja Studio Bridge Service - Setup                      ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Check Node.js
echo "[1/5] Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v16 or higher."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    echo "❌ Node.js version is too old. Please upgrade to v16 or higher."
    echo "   Current version: $(node -v)"
    exit 1
fi

echo "✓ Node.js $(node -v) detected"

# Check FFmpeg
echo ""
echo "[2/5] Checking FFmpeg installation..."
if ! command -v ffmpeg &> /dev/null; then
    echo "❌ FFmpeg is not installed."
    echo ""
    echo "   Install FFmpeg:"
    echo "   - Ubuntu/Debian: sudo apt-get install ffmpeg"
    echo "   - macOS: brew install ffmpeg"
    echo "   - Windows: Download from https://ffmpeg.org/download.html"
    exit 1
fi

echo "✓ FFmpeg detected"
ffmpeg -version | head -n 1

# Check build tools
echo ""
echo "[3/5] Checking build tools..."
if command -v gcc &> /dev/null || command -v clang &> /dev/null; then
    echo "✓ Build tools detected"
else
    echo "⚠️  Build tools may not be installed."
    echo "   Some native modules may fail to compile."
    echo ""
    echo "   Install build tools:"
    echo "   - Ubuntu/Debian: sudo apt-get install build-essential"
    echo "   - macOS: xcode-select --install"
    echo "   - Windows: Install Visual Studio Build Tools"
    echo ""
    read -p "Continue anyway? (y/N) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# Install dependencies
echo ""
echo "[4/5] Installing Node.js dependencies..."
echo "   This may take a few minutes (compiling native modules)..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✓ Dependencies installed"

# Create .env file
echo ""
echo "[5/5] Creating configuration..."
if [ ! -f .env ]; then
    cp .env.example .env
    echo "✓ Created .env file"
    echo ""
    echo "   Edit .env to customize settings:"
    echo "   - PORT: Server port (default: 8080)"
    echo "   - ALLOWED_ORIGINS: CORS origins"
    echo ""
else
    echo "✓ .env file already exists"
fi

# Success
echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║  ✓ Setup Complete!                                            ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""
echo "To start the bridge service:"
echo "  npm start"
echo ""
echo "To run in development mode (auto-restart):"
echo "  npm run dev"
echo ""
echo "The service will be available at:"
echo "  http://localhost:8080"
echo ""
echo "Next steps:"
echo "  1. Start the bridge service: npm start"
echo "  2. Open VDO.Ninja Studio in your browser"
echo "  3. Configure bridge URL in Settings: http://localhost:8080"
echo "  4. Set up YouTube API credentials (see STUDIO_SETUP.md)"
echo ""
echo "For detailed documentation, see:"
echo "  - README.md (Bridge service docs)"
echo "  - ../STUDIO_SETUP.md (Complete setup guide)"
echo ""
