# Running with Docker Compose

## Prerequisites

- Docker Desktop installed and running
- At least 4GB RAM allocated to Docker

## Quick Start

1. **Start all services:**
   ```bash
   docker-compose up -d
   ```

2. **Wait for services to start** (first run takes 5-10 minutes)

3. **Access the application:**
   - Frontend: http://localhost:4200
   - Backend API: http://localhost:7195
   - Swagger UI: http://localhost:7195/swagger

4. **Login with default credentials:**
   - Username: admin | Password: admin123

## Common Commands

**View logs:**
```bash
docker-compose logs -f
```

**Stop services:**
```bash
docker-compose down
```

**Restart after code changes:**
```bash
docker-compose up -d --build
```

**Stop and remove all data:**
```bash
docker-compose down -v
```

## Troubleshooting

**Check service status:**
```bash
docker-compose ps
```

**View logs for specific service:**
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f sqlserver
```

**Clean restart:**
```bash
docker-compose down -v
docker-compose up -d --build
```

## What's Running?

- **SQL Server** (port 1433) - Database
- **Backend API** (port 7195) - .NET 10 API
- **Frontend** (port 4200) - Angular 20 UI

The backend automatically runs database migrations on startup.
