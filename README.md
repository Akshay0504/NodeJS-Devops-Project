# Review App - Docker Compose Setup

Complete login and review application with Node.js backend, React frontend, and MySQL database.

## Project Structure

```
my-project/
├── compose.yaml          # Orchestrates MySQL, backend, and frontend
├── backend/
│   ├── Dockerfile        # Node.js Express backend
│   ├── server.js         # Express API
│   ├── package.json      # Backend dependencies
│   ├── .env              # Database config
│   └── .dockerignore
└── frontend/
    ├── Dockerfile        # Static file server
    ├── index.html        # Frontend UI
    ├── app.js            # Client-side JavaScript
    ├── styles.css        # Styling
    └── .dockerignore
```

## Features

- User registration and login with password hashing
- Session-based authentication
- Add reviews with title, content, and 1-5 star rating
- View all personal reviews
- Responsive UI with modern styling
- MySQL database persistence
- Docker Compose orchestration

## Prerequisites

- Docker Desktop installed
- Docker Compose (included with Docker Desktop)
- Port 80, 3000, and 3306 available

## Quick Start

1. **Start all services**
   ```bash
   cd my-project
   docker compose up
   ```

2. **Access the application**
   - Frontend: `http://localhost`
   - Backend API: `http://localhost:3000`
   - MySQL: `localhost:3306`

3. **Stop all services**
   ```bash
   docker compose down
   ```

## Services

### MySQL Database
- Image: `mysql:8.0`
- Port: `3306`
- Volume: `mysql_data` for data persistence
- Database: `review_app`
- User: `appuser` / `appuser123`

### Backend API
- Built from: `./backend/Dockerfile`
- Port: `3000`
- Language: Node.js 18 Alpine
- Features: Express, MySQL, Session authentication
- Health check: Waits for MySQL to be ready

### Frontend
- Built from: `./frontend/Dockerfile`
- Port: `80`
- Serves static HTML/CSS/JS
- Uses http-server

## API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - Login user
- `POST /api/logout` - Logout user
- `GET /api/auth-status` - Check authentication

### Reviews (requires authentication)
- `POST /api/reviews` - Add new review
- `GET /api/reviews` - Get user's reviews

## Database Schema

**users table:**
- id (Primary Key)
- username (Unique)
- email (Unique)
- password (hashed)
- created_at

**reviews table:**
- id (Primary Key)
- user_id (Foreign Key)
- title
- content
- rating (1-5)
- created_at

## Common Commands

```bash
# View logs
docker compose logs -f

# View logs for specific service
docker compose logs -f backend
docker compose logs -f frontend
docker compose logs -f mysql

# Rebuild images
docker compose up --build

# Remove all containers and volumes
docker compose down -v

# Execute command in container
docker compose exec backend npm install
```

## Environment Variables

Backend (.env):
- `DB_HOST=mysql` - MySQL container hostname
- `DB_USER=appuser` - Database user
- `DB_PASSWORD=appuser123` - Database password
- `DB_NAME=review_app` - Database name
- `PORT=3000` - Backend port
- `SESSION_SECRET=your-secret-key` - Session encryption key

## Networking

All services communicate via `app-network` bridge network. Services can reach each other using their container names as hostnames (e.g., `mysql`, `backend`).

## Persistent Data

MySQL data is stored in the `mysql_data` volume. This persists even when containers are stopped. Remove with `docker compose down -v`.
