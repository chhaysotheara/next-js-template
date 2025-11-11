# 🐳 Docker Setup Guide

This template includes production-ready Docker configuration for containerized deployment.

## 📦 What's Included

- **`Dockerfile`** - Multi-stage production build (optimized, ~150MB)
- **`Dockerfile.dev`** - Development build with hot reload
- **`docker-compose.yml`** - Orchestration for dev and production
- **`.dockerignore`** - Excludes unnecessary files from build context

---

## 🚀 Quick Start

### Development Mode (with hot reload)

```bash
# Start development server
docker-compose up app-dev

# Or build and run
docker-compose up --build app-dev
```

Visit: http://localhost:3000

### Production Mode

```bash
# Build and run production container
docker-compose --profile production up app

# Or using Docker directly
docker build -t nextjs-app .
docker run -p 3000:3000 nextjs-app
```

---

## 📋 Available Commands

### Docker Compose Commands

```bash
# Development
docker-compose up app-dev              # Start dev server
docker-compose up -d app-dev           # Start in background
docker-compose down                    # Stop containers
docker-compose logs -f app-dev         # View logs

# Production
docker-compose --profile production up app
docker-compose --profile production up -d app

# With Database (optional)
docker-compose --profile with-db up app-dev db

# Rebuild
docker-compose up --build app-dev      # Rebuild and start
```

### Docker Commands

```bash
# Build
docker build -t nextjs-app .                    # Production build
docker build -f Dockerfile.dev -t nextjs-dev .  # Development build

# Run
docker run -p 3000:3000 nextjs-app              # Production
docker run -p 3000:3000 -v $(pwd):/app nextjs-dev  # Development

# List containers
docker ps                                       # Running containers
docker ps -a                                    # All containers

# Stop/Remove
docker stop <container-id>
docker rm <container-id>

# Images
docker images                                   # List images
docker rmi nextjs-app                          # Remove image

# Cleanup
docker system prune -a                         # Remove all unused
```

---

## 🔧 Configuration

### Environment Variables

Create `.env.local` before running:

```bash
cp .env.example .env.local
# Edit .env.local with your values
```

Docker Compose will automatically load `.env.local` via `env_file`.

### Port Configuration

Default port is `3000`. To change:

**docker-compose.yml:**

```yaml
ports:
  - '8080:3000' # Host:Container
```

**Dockerfile:**

```dockerfile
ENV PORT=3000
EXPOSE 3000
```

---

## 🏗️ Docker Architecture

### Production Dockerfile (Multi-stage)

```
Stage 1: deps      → Install dependencies
Stage 2: builder   → Build Next.js app
Stage 3: runner    → Minimal runtime image
```

**Benefits:**

- ✅ Small image size (~150MB vs ~1GB)
- ✅ Security (non-root user)
- ✅ Fast builds (layer caching)
- ✅ Production optimized

### Development Dockerfile

- Full Node.js environment
- Volume mounting for hot reload
- All dev dependencies included
- No build optimization (faster startup)

---

## 🗄️ Optional Services

### PostgreSQL Database

Uncomment in `docker-compose.yml`:

```yaml
db:
  image: postgres:16-alpine
  ports:
    - '5432:5432'
  environment:
    POSTGRES_USER: postgres
    POSTGRES_PASSWORD: postgres
    POSTGRES_DB: nextjs_db
```

**Start with:**

```bash
docker-compose --profile with-db up app-dev db
```

**Connection string:**

```
DATABASE_URL=postgresql://postgres:postgres@db:5432/nextjs_db
```

### Redis Cache

Uncomment in `docker-compose.yml`:

```yaml
redis:
  image: redis:7-alpine
  ports:
    - '6379:6379'
```

**Start with:**

```bash
docker-compose --profile with-redis up app-dev redis
```

---

## 🐛 Troubleshooting

### Container won't start

```bash
# View logs
docker-compose logs app-dev

# Check if port is in use
lsof -i :3000

# Remove old containers
docker-compose down -v
```

### Hot reload not working

Ensure volumes are mounted correctly in `docker-compose.yml`:

```yaml
volumes:
  - .:/app
  - /app/node_modules
  - /app/.next
```

### Build fails

```bash
# Clear Docker cache
docker builder prune -a

# Rebuild without cache
docker-compose build --no-cache app-dev
```

### Permission issues

The production image runs as non-root user `nextjs:nodejs`. If you have permission errors:

```dockerfile
# In Dockerfile, adjust permissions
RUN chown -R nextjs:nodejs /app
```

---

## 📊 Image Size Optimization

Current production image: **~150MB**

Further optimizations:

```dockerfile
# Use distroless (even smaller)
FROM gcr.io/distroless/nodejs20-debian12 AS runner

# Remove source maps in production
# In next.config.ts:
productionBrowserSourceMaps: false
```

---

## 🚢 Deployment

### Docker Hub

```bash
# Tag image
docker tag nextjs-app yourusername/nextjs-app:latest

# Push to Docker Hub
docker login
docker push yourusername/nextjs-app:latest

# Pull and run on server
docker pull yourusername/nextjs-app:latest
docker run -d -p 3000:3000 yourusername/nextjs-app:latest
```

### Cloud Platforms

**AWS ECS / Fargate:**

- Push image to ECR
- Create task definition
- Deploy service

**Google Cloud Run:**

```bash
gcloud builds submit --tag gcr.io/PROJECT_ID/nextjs-app
gcloud run deploy --image gcr.io/PROJECT_ID/nextjs-app
```

**Azure Container Instances:**

```bash
az acr build --registry myregistry --image nextjs-app .
az container create --resource-group mygroup \
  --name nextjs-app --image myregistry.azurecr.io/nextjs-app
```

**Kubernetes:**
See Kubernetes deployment examples in production environments.

---

## ✅ Best Practices

- ✅ Use multi-stage builds (already configured)
- ✅ Run as non-root user (already configured)
- ✅ Use `.dockerignore` to reduce build context
- ✅ Pin Node.js version (currently 20-alpine)
- ✅ Use environment variables for configuration
- ✅ Enable health checks in production
- ✅ Use volumes for development hot reload
- ✅ Separate dev and prod Dockerfiles

---

## 📚 Additional Resources

- [Next.js Docker Documentation](https://nextjs.org/docs/deployment#docker-image)
- [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices/)
- [Multi-stage Builds](https://docs.docker.com/build/building/multi-stage/)

---

Happy containerizing! 🐳
