# Backend Documentation

## Overview
Node.js Express backend API for the Review App with MySQL database integration.

## Getting Started Locally (without Docker)

```bash
# Install dependencies
npm install

# Set up environment variables (.env file)
# Update DB_HOST to localhost for local MySQL

# Start development server
npm run dev

# Start production server
npm start
```

## Dockerfile Details

Multi-stage optimized Node.js Alpine image:
- Base: `node:18-alpine` (small, lightweight)
- Workdir: `/app`
- Exposes port: `3000`
- Installs dependencies and copies source code

## Environment Variables

```
DB_HOST=mysql              # MySQL service hostname
DB_USER=appuser            # Database user
DB_PASSWORD=appuser123     # Database password
DB_NAME=review_app         # Database name
PORT=3000                  # API port
SESSION_SECRET=xxx         # Session encryption key
```

## API Endpoints

### Register
```
POST /api/register
Body: { username, email, password, confirmPassword }
```

### Login
```
POST /api/login
Body: { username, password }
Response: { message, username }
```

### Logout
```
POST /api/logout
```

### Add Review
```
POST /api/reviews
Headers: Authentication required
Body: { title, content, rating }
```

### Get Reviews
```
GET /api/reviews
Headers: Authentication required
Response: Array of reviews
```

### Auth Status
```
GET /api/auth-status
Response: { authenticated, username }
```

## Database Tables

### users
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

### reviews
```sql
CREATE TABLE reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  rating INT CHECK(rating >= 1 AND rating <= 5),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
)
```

## Dependencies

- `express` - Web framework
- `mysql2` - MySQL client
- `bcryptjs` - Password hashing
- `express-session` - Session management
- `cors` - Cross-origin requests
- `body-parser` - Request parsing
- `dotenv` - Environment variables
