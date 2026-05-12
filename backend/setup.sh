#!/bin/bash

# MacroPulse AI Backend - Setup Script

echo "🚀 Setting up MacroPulse AI Backend..."

# Create Python virtual environment
echo "📦 Creating Python virtual environment..."
python3 -m venv venv

# Activate virtual environment
echo "✅ Activating virtual environment..."
source venv/bin/activate

# Upgrade pip
echo "📤 Upgrading pip..."
pip install --upgrade pip

# Install FastAPI and Uvicorn
echo "📥 Installing FastAPI and Uvicorn..."
pip install fastapi uvicorn[standard]

# Install request libraries
echo "📥 Installing HTTP client libraries..."
pip install requests beautifulsoup4

# Install additional dependencies
echo "📥 Installing additional dependencies..."
pip install python-dotenv pydantic

# Create requirements.txt
echo "📝 Generating requirements.txt..."
pip freeze > requirements.txt

echo ""
echo "✅ Backend setup complete!"
echo ""
echo "To activate the environment in the future, run:"
echo "  source venv/bin/activate"
echo ""
echo "To start the dev server, run:"
echo "  uvicorn src.server:app --reload"
echo ""
