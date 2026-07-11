# dShopVerse

dShopVerse is a full-stack e-commerce application built with Spring Boot on the backend and React on the frontend. It includes JWT authentication, product browsing, cart and checkout flows, customer order history, and admin management for products and orders.

## Overview

The app is split into two user-facing experiences:

- `/` shows a promotional About page that works like a landing page.
- `/shop` shows the product catalog with search, category filters, rating filters, and sorting.

The backend exposes a REST API secured with JWT and role-based access control. Data is persisted in MySQL and the app is designed to run locally or through Docker Compose.

## Features

- Marketing-style About page with strong calls to action.
- Product catalog with search, category chips, rating filtering, and sorting.
- JWT-based login and registration.
- Protected cart, checkout, orders, and admin pages.
- Customer cart management with quantity updates and removal.
- Customer checkout and order history.
- Admin product management and order status updates.
- Seeded admin account and 44 sample products.

## Tech Stack

- Frontend: React, Vite, React Router, Axios
- Backend: Spring Boot, Spring Security, JPA/Hibernate
- Authentication: JWT
- Database: MySQL
- Deployment: Docker, Docker Compose, Nginx

## Project Structure

```text
dshopverse/
├─ backend/
│  ├─ pom.xml
│  ├─ Dockerfile
│  └─ src/main/
│     ├─ java/com/salessavvy/
│     │  ├─ config/
│     │  ├─ controller/
│     │  ├─ dto/
│     │  ├─ entity/
│     │  ├─ exception/
│     │  ├─ repository/
│     │  ├─ security/
│     │  └─ service/
│     └─ resources/
├─ frontend/
│  ├─ Dockerfile
│  ├─ index.html
│  ├─ nginx.conf
│  ├─ package.json
│  └─ src/
│     ├─ api/
│     ├─ components/
│     ├─ context/
│     ├─ pages/
│     └─ styles/
├─ docs/
│  ├─ database-schema.sql
│  └─ postman-collection.json
└─ docker-compose.yml
```

## Prerequisites

- Java 21 or newer
- Maven 3.9 or newer
- Node.js 20 or newer
- MySQL 8 or newer

## Run With Docker

From the project root:

```bash
docker compose up --build
```

This starts:

- Frontend: http://localhost:5174
- Backend API: http://localhost:8081
- Swagger UI: http://localhost:8081/swagger-ui/index.html

To stop the stack:

```bash
docker compose down
```

## Local Development

### Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Backend URL: http://localhost:8081

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5175

The frontend dev server uses a strict port so it does not silently fall back to another address. If you need to change it, set `VITE_PORT` in your local environment.

## Authentication

Sales Savvy uses stateless JWT authentication.

- Users register or log in through the auth endpoints.
- The backend returns a JWT token.
- The frontend stores the token in localStorage.
- Axios adds the token to API requests automatically.
- Spring Security validates the token and loads the authenticated user.

Roles:

- `ROLE_USER` for customer actions
- `ROLE_ADMIN` for admin product and order management

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Products

- `GET /api/products`
- `GET /api/products/{id}`
- `POST /api/products` for admins
- `PUT /api/products/{id}` for admins
- `DELETE /api/products/{id}` for admins

### Cart

- `GET /api/cart`
- `POST /api/cart`
- `PATCH /api/cart/{cartItemId}`
- `DELETE /api/cart/{cartItemId}`

### Orders

- `POST /api/orders/checkout`
- `GET /api/orders/my`
- `GET /api/orders/all` for admins
- `PATCH /api/orders/{orderId}/status` for admins

## Swagger Documentation

- Swagger UI: http://localhost:8081/swagger-ui/index.html
- OpenAPI JSON: http://localhost:8081/v3/api-docs

## Seed Data

The backend seeds:

- An admin account
- A large product catalog with 44 sample products

If the database already exists, the seed logic adds any missing products without deleting existing data.

## Notes

- The frontend landing page is intentionally separated from the shop page so the app feels more like a real storefront.
- Ratings and review counts on the catalog are currently shown in the UI as part of the browsing experience.
- The app is already configured to run in Docker Compose for the full stack.

## Files To Explore

- Backend entry point: backend/src/main/java/com/salessavvy/SalesSavvyApplication.java
- Security config: backend/src/main/java/com/salessavvy/config/SecurityConfig.java
- Auth flow: backend/src/main/java/com/salessavvy/controller/AuthController.java
- Catalog page: frontend/src/pages/HomePage.jsx
- Landing page: frontend/src/pages/AboutPage.jsx
- Routing: frontend/src/App.jsx
"# SHOPVERSE" 
