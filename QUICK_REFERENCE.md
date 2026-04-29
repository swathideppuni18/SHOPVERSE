# Quick Run Commands

## 🚀 Start Project (Next Time)

### Terminal 1 - Start MySQL & Backend
```powershell
docker start sales-savvy-mysql
cd C:\salesnavvy\backend
mvn clean package -DskipTests
java -jar target\sales-savvy-backend-0.0.1-SNAPSHOT.jar
```

### Terminal 2 - Start Frontend
```powershell
cd C:\salesnavvy\frontend
npm install
npm run dev
```

---

## 🔗 Access URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:8080 |
| API Docs (Swagger) | http://localhost:8080/swagger-ui.html |
| Database | localhost:3307 |

---

## 🛑 Stop Project

```powershell
# Stop MySQL
docker stop sales-savvy-mysql

# Stop Backend & Frontend
# Press Ctrl+C in both terminal windows
```

---

## 📋 One-Liner Commands

### Copy & paste for faster setup:

**Backend (Terminal 1):**
```
docker start sales-savvy-mysql && cd C:\salesnavvy\backend && mvn clean package -DskipTests && java -jar target\sales-savvy-backend-0.0.1-SNAPSHOT.jar
```

**Frontend (Terminal 2):**
```
cd C:\salesnavvy\frontend && npm install && npm run dev
```

---

## ⚠️ Common Issues

| Issue | Solution |
|-------|----------|
| MySQL not connecting | Check port is 3307 in `application.properties` |
| Port 8080 in use | Kill process: `netstat -ano \| findstr :8080` |
| NPM dependencies fail | Run: `npm cache clean --force && npm install` |
| Build fails | Run: `mvn clean install -DskipTests` |

---

## 📁 Important Files

- **Backend Config:** `backend/src/main/resources/application.properties`
- **Frontend Config:** `frontend/vite.config.js`
- **Docker MySQL:** `docker-compose.yml`

---

**See SETUP_GUIDE.md for detailed instructions**
