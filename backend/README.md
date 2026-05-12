# MacroPulse AI - Backend

Express.js backend API for the MacroPulse AI platform.

## Setup

```bash
cd backend
npm install
```

## Development

```bash
npm run dev
```

Server runs on `http://localhost:3001`

## Build

```bash
npm run build
```

## Environment Variables

Copy `.env.example` to `.env` and fill in your API keys:

```bash
cp .env.example .env
```

## API Endpoints

- `GET /api/health` - Health check endpoint

## Project Structure

```
src/
├── server.ts         # Main Express app
├── routes/          # API routes
└── utils/           # Utility functions
```
