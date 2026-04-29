# Sales Savvy - Project Setup & Run Guide

## Prerequisites

- **Java 21** or higher installed
- **Maven 3.9.6** or higher
- **Node.js** and **npm** installed
- **Docker** installed and running
- **Git** (optional)

---

## Quick Start (One Command)

### Start MySQL Database
```powershell
docker start sales-savvy-mysql
```

### Terminal 1 - Backend
```powershell
cd C:\salesnavvy\backend
mvn clean package -DskipTests
java -jar target\sales-savvy-backend-0.0.1-SNAPSHOT.jar
```

### Terminal 2 - Frontend
```powershell
cd C:\salesnavvy\frontend
npm install
npm run dev
```

---

## Detailed Step-by-Step Setup

### Step 1: Start MySQL Database Container

MySQL is configured to run in Docker on port **3307** (mapped from container port 3306).

```powershell
docker start sales-savvy-mysql
```

**Verify MySQL is running:**
```powershell
docker ps
```

Look for `sales-savvy-mysql` with status `Up` and port `3307->3306`.

---

### Step 2: Build Backend JAR

Navigate to the backend directory:
```powershell
cd C:\salesnavvy\backend
```

Clean and build the project:
```powershell
mvn clean package -DskipTests
```

This will:
- Clean previous builds
- Compile Java source files
- Run Lombok annotation processing
- Package into `target/sales-savvy-backend-0.0.1-SNAPSHOT.jar`

**Expected output:** `BUILD SUCCESS`

---

### Step 3: Run Backend Server

Run the JAR file:
```powershell
java -jar target\sales-savvy-backend-0.0.1-SNAPSHOT.jar
```

**Expected output:**
```
Tomcat started on port(s): 8080 (http)
Started SalesSavvyApplication in X.XXX seconds
```

Backend will be available at: **http://localhost:8080**

---

### Step 4: Install Frontend Dependencies

Open a **NEW terminal** and navigate to frontend:
```powershell
cd C:\salesnavvy\frontend
```

Install npm dependencies:
```powershell
npm install
```

---

### Step 5: Run Frontend Development Server

Start the Vite dev server:
```powershell
npm run dev
```

**Expected output:**
```
Local:   http://localhost:5173
```

Frontend will be available at: **http://localhost:5173**

---

## Access the Application

### 📱 Frontend
- **URL:** http://localhost:5173
- **Features:** Product browsing, cart, checkout, orders

### 🔌 Backend API
- **Base URL:** http://localhost:8080
- **API Docs:** http://localhost:8080/swagger-ui.html

### 📊 Database
- **Host:** localhost
- **Port:** 3307
- **Database:** sales_savvy
- **Username:** root
- **Password:** root

---

## Project Structure

```
salesnavvy/
├── backend/                          # Spring Boot Backend
│   ├── src/
│   │   ├── main/java/com/salessavvy/
│   │   │   ├── controller/          # REST API endpoints
│   │   │   ├── service/             # Business logic
│   │   │   ├── entity/              # JPA entities
│   │   │   ├── repository/          # Data access layer
│   │   │   └── config/              # Configuration classes
│   │   └── resources/
│   │       └── application.properties
│   ├── Dockerfile
│   └── pom.xml
│
├── frontend/                         # React + Vite Frontend
│   ├── src/
│   │   ├── components/              # React components
│   │   ├── pages/                   # Page components
│   │   ├── context/                 # React Context (state management)
│   │   ├── api/                     # API client
│   │   └── styles/                  # CSS files
│   ├── Dockerfile
│   ├── package.json
│   └── vite.config.js
│
├── docker-compose.yml               # Docker Compose configuration
└── docs/                            # Documentation
```

---

## Configuration Files

### Backend - application.properties
**Location:** `backend/src/main/resources/application.properties`

Key settings:
- `spring.datasource.url=jdbc:mysql://localhost:3307/sales_savvy`
- `spring.datasource.username=root`
- `spring.datasource.password=root`
- `server.port=8080`

### Frontend - vite.config.js
**Location:** `frontend/vite.config.js`

Configured to run on port 5173.

---

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `GET /api/products/search?keyword={keyword}` - Search products

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update/{itemId}` - Update cart item quantity
- `DELETE /api/cart/remove/{itemId}` - Remove item from cart

### Orders
- `GET /api/orders` - Get user's orders
- `POST /api/orders/checkout` - Create order from cart

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### AI Features
- `POST /api/ai/search` - AI-powered product search
- `GET /api/recommendations` - Get personalized recommendations

---

## Troubleshooting

### MySQL Connection Error
**Error:** `Unable to determine Dialect without JDBC metadata`

**Solution:** 
1. Verify MySQL container is running: `docker ps`
2. Check port is 3307: `docker port sales-savvy-mysql`
3. Update `application.properties` with correct port

### Port Already in Use
**Port 8080 (Backend):**
```powershell
lsof -i :8080
```

**Port 5173 (Frontend):**
```powershell
lsof -i :5173
```

Kill the process or change the port in configuration.

### Build Fails
```powershell
# Clean cache and rebuild
mvn clean install -DskipTests

# If Lombok issues persist
mvn clean compile -X
```

### NPM Dependencies Issue
```powershell
cd frontend
npm cache clean --force
rm -r node_modules
npm install
npm run dev
```

---

## Docker Commands

### Start MySQL
```powershell
docker start sales-savvy-mysql
```

### Stop MySQL
```powershell
docker stop sales-savvy-mysql
```

### View MySQL Logs
```powershell
docker logs sales-savvy-mysql
```

### Remove MySQL Container
```powershell
docker stop sales-savvy-mysql
docker rm sales-savvy-mysql
```

### Run All Services with Docker Compose
```powershell
cd c:\salesnavvy
docker-compose up --build
```

---

## Development Workflow

### Make Changes to Backend
1. Edit Java files in `backend/src/main/java`
2. Rebuild: `mvn clean package -DskipTests`
3. Restart backend server (Ctrl+C, then run again)

### Make Changes to Frontend
1. Edit files in `frontend/src/`
2. Vite automatically hot-reloads
3. Refresh browser to see changes

### Database Changes
- Hibernate auto-creates/updates tables
- Check logs for migration details
- Manual SQL: Use MySQL client on localhost:3307

---

## Performance Tips

- Use `mvn clean package` before first run
- Clear npm cache if dependencies fail: `npm cache clean --force`
- Use `npm run build` for production build
- Monitor Docker resource usage: `docker stats`

---

## Support

For issues or questions:
1. Check logs in terminal output
2. Review Swagger docs at http://localhost:8080/swagger-ui.html
3. Check browser console (F12) for frontend errors
4. View Docker container logs: `docker logs <container_id>`

---

**Last Updated:** April 27, 2026
**Project:** Sales Savvy E-commerce Platform
