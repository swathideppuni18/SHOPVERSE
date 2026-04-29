# SalesNavvy Upgrade - Implementation Checklist

Use this checklist to verify all components are properly integrated.

---

## BACKEND SETUP

### Java Services & DTOs Created

- [ ] `RecommendationService.java` - Collaborative filtering engine
- [ ] `SmartSearchService.java` - Fuzzy search with Levenshtein distance
- [ ] `SentimentAnalysisService.java` - Keyword-based sentiment classification
- [ ] `AIController.java` - REST endpoints for all AI features
- [ ] `RecommendationResponse.java` - DTO for recommendations
- [ ] `SearchSuggestionResponse.java` - DTO for search suggestions
- [ ] `SentimentAnalysisResponse.java` - DTO for sentiment results

### Configuration Updates

- [ ] `SecurityConfig.java` - Updated to allow `/api/ai/**` endpoints
  - Line: `.requestMatchers("/api/auth/**", "/api/products/**", "/api/ai/**", ...)`
- [ ] `pom.xml` - No changes needed (all dependencies already present)

### Compilation & Build

- [ ] `mvn clean install` runs without errors
- [ ] No compilation errors in IDEs
- [ ] Backend starts with `mvn spring-boot:run`

### API Testing (Postman/curl)

- [ ] `GET /api/ai/recommend/1` returns recommendation list
- [ ] `GET /api/ai/recommend/personalized` returns user recommendations
- [ ] `GET /api/ai/recommend/category/Electronics` returns category products
- [ ] `GET /api/ai/search/autocomplete?q=head` returns suggestions
- [ ] `GET /api/ai/search/fuzzy?q=hedphones` returns fuzzy matched products
- [ ] `POST /api/ai/sentiment/analyze` analyzes sentiment correctly
- [ ] `GET /api/ai/health` shows all services active

---

## FRONTEND SETUP

### CSS & Styling

- [ ] `src/styles/global.css` - Replaced with new design system
  - Verify CSS variables are defined: `--bg-primary`, `--brand`, `--spacing-md`, etc.
  - Verify responsive breakpoints: 480px, 640px, 768px, 900px, 1024px
  - Verify component classes: `.product-card`, `.cart-item`, `.toast-container`, etc.

### Toast Notification System

- [ ] `src/context/ToastContext.jsx` - Context provider created
  - Exports: `ToastProvider` component, `useToast()` hook
  - Functionality: `addToast(message, type, duration)`, `removeToast(id)`

- [ ] `src/components/Toast.jsx` - Toast display component created
  - Imports `useToast()` from context
  - Renders toast with proper type styling and icons
  - Auto-dismisses based on duration

- [ ] `src/components/Toast.css` - Toast styling
  - Fixed bottom-right positioning
  - Slide-in animation (300ms)
  - Type variants: success, error, info, warning
  - Mobile responsive (full width < 640px)

### App Integration

- [ ] `src/main.jsx` - Updated with ToastProvider wrapper
  ```javascript
  <ToastProvider>
    <AuthProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </AuthProvider>
  </ToastProvider>
  ```

- [ ] `src/App.jsx` - Toast component added
  ```javascript
  import Toast from "./components/Toast";
  // ...
  <Toast />
  ```

### Context Integration

- [ ] `src/context/CartContext.jsx` - Updated with toast feedback
  - `addToCart()` shows success toast
  - `removeItem()` shows removal toast
  - `updateQuantity()` shows error toasts on failure

### API Client Configuration

- [ ] `src/api/client.js` - Uses correct API base URL
  - Dev: `http://localhost:8080`
  - Production: Use environment variable

### Frontend Build & Test

- [ ] `npm install` completes without errors
- [ ] `npm run dev` starts dev server on port 5173
- [ ] App loads without console errors
- [ ] Toast notifications appear when adding to cart
- [ ] All pages render with new CSS styling

---

## DOCKER & DEPLOYMENT

### Docker Compose Configuration

- [ ] `docker-compose.yml` exists with:
  - MySQL service (port 3307)
  - Backend service (port 8080)
  - Frontend service (port 5173)
  - Proper environment variables

- [ ] `backend/Dockerfile` - Multi-stage Maven build
- [ ] `frontend/Dockerfile` - Node + Nginx build
- [ ] `frontend/nginx.conf` - Proxy configuration

### Docker Build & Run

- [ ] `docker-compose up --build` completes successfully
- [ ] All 3 containers start and remain healthy
- [ ] Frontend accessible at `http://localhost:5173`
- [ ] Backend accessible at `http://localhost:8080`
- [ ] API calls work from frontend to backend
- [ ] Database initialized with sample data

---

## FEATURE TESTING

### Recommendation Engine

- [ ] **Co-occurrence recommendations**
  - Place test orders with multiple products
  - Verify `/api/ai/recommend/productId` returns frequently co-purchased items
  - Verify `relevanceScore` between 0-1

- [ ] **Personalized recommendations**
  - Login with user account
  - Verify `/api/ai/recommend/personalized` returns user-relevant products
  - Verify excludes already-purchased items

- [ ] **Category recommendations**
  - Verify `/api/ai/recommend/category/Electronics` returns category products
  - Verify `reason` field shows "Popular in {category}"

### Smart Search

- [ ] **Autocomplete suggestions**
  - Type partial product name: "head"
  - Verify suggestions include matching products
  - Verify suggestions include matching categories
  - Verify `relevanceScore` 0-100

- [ ] **Fuzzy search**
  - Search with typo: "hedphones"
  - Verify finds "Headphones" in results
  - Verify results scored properly (highest scores first)

- [ ] **Case insensitivity**
  - Search "ELECTRONICS"
  - Verify matches lowercase products/categories

### Sentiment Analysis

- [ ] **Positive sentiment**
  - Text: "This is amazing! Love it!"
  - Verify: sentiment = "POSITIVE", confidence > 0.7

- [ ] **Negative sentiment**
  - Text: "Terrible quality. Very disappointed."
  - Verify: sentiment = "NEGATIVE", confidence > 0.7

- [ ] **Neutral sentiment**
  - Text: "Product arrived on time and works."
  - Verify: sentiment = "NEUTRAL"

- [ ] **Negation handling**
  - Text: "Not good. Not recommended."
  - Verify: sentiment = "NEGATIVE" (negations flip sentiment)

- [ ] **Intensifier handling**
  - Text: "Very excellent. Extremely good."
  - Verify: confidence higher than without intensifiers

### Toast Notifications

- [ ] **Success toast**
  - Add product to cart
  - Verify green toast appears with message
  - Verify auto-dismisses after ~2.5s

- [ ] **Error toast**
  - Trigger checkout error (e.g., out of stock)
  - Verify red error toast appears

- [ ] **Info toast**
  - Remove cart item
  - Verify info toast appears with message

- [ ] **Manual dismiss**
  - Click close button on toast
  - Verify toast disappears immediately

### Responsive Design

- [ ] **Desktop (1024px+)**
  - All components display properly
  - Product grid shows 3-4 columns
  - Toasts appear bottom-right

- [ ] **Tablet (768px)**
  - Layout adapts properly
  - Product grid shows 2 columns
  - Navigation adapts to smaller screen

- [ ] **Mobile (480px)**
  - All content readable
  - Product grid shows 1 column
  - Toasts appear full width
  - Touch-friendly buttons

---

## SECURITY VERIFICATION

- [ ] `/api/ai/**` endpoints accessible without JWT
- [ ] `/api/admin/**` still requires ADMIN role
- [ ] Protected endpoints (`/api/orders`, `/api/cart`) still require JWT
- [ ] CORS properly configured for development and production
- [ ] No sensitive data exposed in AI responses

---

## PERFORMANCE CHECKLIST

- [ ] Frontend bundle size acceptable (< 500KB gzipped)
- [ ] API responses < 1 second for recommendations
- [ ] Fuzzy search handles 10K+ products
- [ ] No N+1 query problems in recommendations
- [ ] Toast rendering doesn't cause performance issues

---

## DATABASE VERIFICATION

- [ ] No migration files needed
- [ ] Existing tables used:
  - [ ] `product` - for search and recommendations
  - [ ] `order` - for co-occurrence analysis
  - [ ] `order_item` - for order history
  - [ ] `user` - for personalized recommendations
- [ ] Sample data properly seeded

---

## DOCUMENTATION VERIFICATION

- [ ] `docs/UPGRADE_DOCUMENTATION.md` - Complete upgrade guide
- [ ] API endpoints documented with examples
- [ ] Integration steps clear
- [ ] Testing guide comprehensive
- [ ] Deployment instructions included

---

## FINAL VERIFICATION

### User Flow Testing

- [ ] User can browse products
- [ ] User can search with autocomplete suggestions
- [ ] User can add to cart (toast shows)
- [ ] User can proceed to checkout
- [ ] User can view order history
- [ ] User sees product recommendations

### Edge Cases

- [ ] Empty search query handled
- [ ] No results found handled gracefully
- [ ] Multiple rapid toast notifications queued properly
- [ ] Database connection errors handled
- [ ] API timeout handled

### Browser Compatibility

- [ ] Chrome latest ✓
- [ ] Firefox latest ✓
- [ ] Safari latest ✓
- [ ] Edge latest ✓
- [ ] Mobile browsers ✓

---

## DEPLOYMENT CHECKLIST

### Pre-Deployment

- [ ] All tests pass
- [ ] No console errors in browser
- [ ] No Maven/NPM warnings
- [ ] Environment variables configured
- [ ] Database backup created

### Production Deployment

- [ ] Backend Docker image builds successfully
- [ ] Frontend Docker image builds successfully
- [ ] Docker Compose file updated for production
- [ ] SSL certificates configured (if needed)
- [ ] Database migrations verified (none needed)
- [ ] Monitoring/logging configured
- [ ] Error tracking configured (optional)

### Post-Deployment

- [ ] Health check endpoints respond
- [ ] AI endpoints accessible
- [ ] Toast notifications working
- [ ] Recommendations appearing on product pages
- [ ] Search functionality operational
- [ ] No error logs in application

---

## SIGN-OFF

- **Checked By**: ___________________
- **Date**: ___________________
- **Status**: ☐ Ready for Production  ☐ Needs Fixes  ☐ Testing Phase

**Issues Found**:
```
[List any issues found during testing]
```

**Notes**:
```
[Any additional notes or observations]
```

---

**Checklist Version**: 1.0
**Last Updated**: 2026-04-18
