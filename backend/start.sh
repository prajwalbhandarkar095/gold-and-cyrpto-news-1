#!/bin/bash

# Start FastAPI development server
echo "🚀 Starting MacroPulse AI Backend (FastAPI)..."

# Check if venv exists
if [ ! -d "venv" ]; then
  echo "❌ Virtual environment not found. Run ./setup.sh first"
  exit 1
fi

# Activate virtual environment
source venv/bin/activate

# Start Uvicorn
uvicorn src.server:app --reload --host 0.0.0.0 --port 8000
