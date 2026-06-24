# Frontend Documentation

## Overview
Vanilla HTML/CSS/JavaScript frontend for the Review App. Communicates with backend API.

## Getting Started Locally (without Docker)

For local development without Docker, you need a simple HTTP server:

```bash
# Using Python 3
python -m http.server 3000

# Or using Node.js http-server
npm install -g http-server
http-server -p 3000 -c-1
```

Then open `http://localhost:3000`

## Dockerfile Details

Uses http-server to serve static files:
- Base: `node:18-alpine`
- Installs global `http-server`
- Exposes port: `3000`
- Serves files with caching disabled (`-c-1`)

## Files

### index.html
Main HTML file with:
- Login/Register forms
- Dashboard with review submission form
- Reviews list display
- Responsive layout

### app.js
Client-side JavaScript with:
- API communication
- Form handling and validation
- Authentication state management
- Review CRUD operations
- XSS protection with HTML escaping

### styles.css
Styling with:
- Gradient background
- Responsive design
- Form styling
- Card layouts for reviews
- Mobile-friendly media queries

## API Communication

Frontend connects to backend at `http://localhost:3000`:

```javascript
const API_URL = 'http://localhost:3000';
```

All requests include `credentials: 'include'` for cookie-based sessions.

## Features

- **Authentication**
  - Register new account
  - Login with username/password
  - Session management
  - Logout

- **Reviews**
  - Submit review with title, content, rating
  - View personal reviews
  - Display in reverse chronological order
  - Show rating as stars

- **Error Handling**
  - Display validation errors
  - Show success messages
  - Handle network errors

- **Security**
  - HTML escaping to prevent XSS
  - Password confirmation validation
  - Session-based authentication

## Environment Variables

In Docker environment, the frontend can use:
- `REACT_APP_API_URL` - Backend API URL (for future React migration)

## Local Development

For development with live reload, use any HTTP server:
```bash
# Terminal 1: Start backend
cd backend && npm run dev

# Terminal 2: Start frontend
cd frontend && http-server -p 3000
```

Then open `http://localhost:3000` and backend runs on `http://localhost:3001`
(adjust API_URL in app.js accordingly)
