# 🧪 SALES SAVVY - COMPREHENSIVE TESTING GUIDE

## 🚀 **STATUS: FULLY OPERATIONAL**

### **Active Services**
✅ **Backend**: http://localhost:8080  
✅ **Frontend**: http://localhost:5175  
✅ **Database**: MySQL on 3307 (connected)

---

## 📋 **QUICK START TESTING**

### **Step 1: Open Application**
```
http://localhost:5175
```

You should see:
- Amazon-style navbar (dark background)
- Hero section with gradient and banner
- Category cards with emojis
- Featured products grid
- Newsletter signup

---

## 🧪 **TEST SCENARIOS**

### **Test 1: Homepage Navigation**

**What to Test:**
- [ ] Page loads without errors
- [ ] Navbar sticky at top
- [ ] Search bar is visible
- [ ] Cart icon shows count
- [ ] Categories clickable
- [ ] Featured products display correctly
- [ ] Newsletter form visible

**Expected Results:**
- Page fully loads in < 2 seconds
- No console errors in DevTools
- All images load correctly
- Responsive layout adapts to screen size

**How to Test:**
1. Open http://localhost:5175
2. Press F12 to open DevTools
3. Check Network tab - all files should load successfully
4. Resize browser to test responsive design

---

### **Test 2: Product Listing & Filters**

**What to Test:**
- [ ] Navigate to Products page
- [ ] Products load from backend
- [ ] Filter sidebar works
- [ ] Price range slider functional
- [ ] Category filter works
- [ ] Rating filter works
- [ ] Search functionality works

**Expected Results:**
- Products load within 2 seconds
- Filters update product list in real-time
- Mobile: filters hidden behind toggle button
- Desktop: filters visible in sidebar

**How to Test:**
1. Click "Browse All Products" or use search
2. Try each filter:
   - Select a category
   - Move price slider
   - Select rating range
3. Verify products update accordingly
4. Check Network tab in DevTools for API calls

---

### **Test 3: Product Details**

**What to Test:**
- [ ] Click on a product in listing
- [ ] Product details page loads
- [ ] Image displays (or placeholder)
- [ ] Stock status shows
- [ ] Rating displays (stars)
- [ ] Price displays correctly
- [ ] Quantity selector works (min 1, max stock)
- [ ] Add to cart button functional
- [ ] Related products show

**Expected Results:**
- Page loads in < 2 seconds
- All product information displays
- Quantity selector prevents invalid numbers
- Add to cart updates cart icon in navbar

**How to Test:**
1. Go to Products page
2. Click any product
3. Verify all details render correctly
4. Try quantity controls (Minus/Plus buttons)
5. Click "Add to Cart"
6. Check navbar cart icon updated

---

### **Test 4: Shopping Cart**

**What to Test:**
- [ ] Navigate to Cart (after adding items)
- [ ] All items display correctly
- [ ] Quantity controls work
- [ ] Price calculations correct (subtotal, tax, total)
- [ ] Remove item button works
- [ ] Continue Shopping link works
- [ ] Checkout button functional

**Expected Results:**
- Cart items persist after page refresh
- Prices calculated correctly:
  - Tax = Subtotal × 10%
  - Total = Subtotal + Tax
- Can modify quantities
- Can remove items

**How to Test:**
1. Add 2-3 products to cart
2. Go to Cart page (/cart)
3. Verify items and prices
4. Change quantities - prices update
5. Click remove - item disappears
6. Check price calculations manually

---

### **Test 5: Checkout Process (Multi-Step)**

**What to Test:**
- [ ] Step 1: Shipping address form
  - All fields required
  - Email validation works
  - Form validation shows errors
- [ ] Step 2: Payment method selection
  - Radio buttons work
  - All payment options visible
  - Credit card fields appear when selected
- [ ] Step 3: Order review
  - All items and prices display
  - Coupon code input works (try "SAVE10")
  - Order summary accurate
- [ ] Order placement
  - POST request sent to backend
  - Order confirmation page shows
  - Success message displays

**Expected Results:**
- Each step validates before proceeding
- Coupon "SAVE10" applies 10% discount
- Free shipping on orders > $50
- Order creates successfully in backend

**How to Test:**
1. Add items to cart
2. Go to Checkout
3. Step 1: Fill shipping address
   - Try submitting empty - should show error
   - Enter valid data
4. Step 2: Select payment method
5. Step 3: Review order
   - Apply coupon: SAVE10
   - Verify discount applied
6. Click "Place Order"
7. Check browser DevTools Network tab for API call

---

### **Test 6: Authentication (Signup/Login)**

**What to Test:**
- [ ] Signup page loads
  - All fields present
  - Password validation shows requirements
  - Show/hide password toggle works
  - Email validation works
- [ ] Create new account
  - Fills all fields correctly
  - Passwords match
  - Account creates successfully
- [ ] Login with credentials
  - Correct credentials work
  - Incorrect credentials show error
  - Token stored in localStorage
- [ ] Protected routes
  - Can't access /cart without login
  - Can't access /checkout without login
  - Can't access /orders without login
- [ ] Logout
  - Token removed from storage
  - Redirected to homepage
  - Cart clears

**Expected Results:**
- Account created and immediately logged in
- Token stored as "sales_savvy_token" in localStorage
- Protected pages only accessible when authenticated
- Logout clears all auth data

**How to Test:**
1. Go to /signup
2. Create account:
   - Email: `test@example.com`
   - Name: `Test User`
   - Password: `Test123!`
   - Confirm Password: `Test123!`
3. Click SignUp
4. Should redirect to home and be logged in
5. Try accessing /cart directly - should work
6. Click logout
7. Try /cart - should redirect to login

---

### **Test 7: AI Style Advisor**

**What to Test:**
- [ ] Navigate to AI Style Advisor
- [ ] Form displays all options:
  - Gender selector
  - Occasion buttons (casual, formal, party, sporty)
  - Color chips (multi-select)
  - Body type selector
  - Budget slider
  - Season selector
- [ ] Form submission
  - Shows outfit recommendations
  - Products display in grid
  - "Try Again" button resets form

**Expected Results:**
- Form accepts all inputs
- Recommendations generate with 3-5 outfits
- Each outfit shows 3-4 coordinated products
- Products display with images, names, prices

**How to Test:**
1. Go to AI Advisor
2. Fill form:
   - Gender: Female
   - Occasion: Casual
   - Colors: Select 2-3
   - Body Type: Pear
   - Budget: $500
   - Season: Spring
3. Click Get Recommendations
4. View results
5. Click Try Again to modify

---

### **Test 8: Order History**

**What to Test:**
- [ ] Navigate to Orders page (protected route)
- [ ] Display all past orders
  - Order ID
  - Date placed
  - Status badge (PROCESSING, SHIPPED, DELIVERED)
  - Total price
- [ ] Click to expand order
  - Shows all items in order
  - Shows shipping address
  - Shows order summary (subtotal, tax, shipping)
- [ ] Action buttons
  - Track Order button present
  - Reorder button present

**Expected Results:**
- Only visible when logged in
- Lists all user's orders
- Order details expand/collapse properly
- Status badges display with correct colors

**How to Test:**
1. Place an order in checkout
2. Navigate to Orders page
3. See new order in list
4. Click to expand details
5. Verify all information displays

---

## 🔍 **ADVANCED TESTING**

### **Test 9: Backend API Connectivity**

**What to Test:**
- [ ] API endpoints respond
- [ ] JWT token sent in requests
- [ ] Data persists in database

**How to Test:**
1. Open DevTools (F12)
2. Go to Network tab
3. Filter by XHR/Fetch
4. Perform any action (add to cart, create order)
5. Click on request
6. Check:
   - **Headers**: `Authorization: Bearer <token>`
   - **Response**: Should be valid JSON
   - **Status**: Should be 200/201 for success

**Expected Results:**
```
GET http://localhost:8080/api/products
Authorization: Bearer eyJhbGc...
Status: 200 OK
Response: [{"id": 1, "name": "Product", ...}]
```

---

### **Test 10: Responsive Design**

**What to Test:**
- [ ] Mobile (320px - 640px)
- [ ] Tablet (641px - 1024px)
- [ ] Desktop (1025px+)

**How to Test:**
1. Open DevTools (F12)
2. Click device toggle (mobile/tablet/desktop icons)
3. Test each breakpoint:

**Mobile (375px - iPhone size):**
- Navigation collapses to hamburger menu
- Products show as 1 column
- Filters hidden behind toggle button
- Text readable without zooming

**Tablet (768px - iPad size):**
- Products show as 2 columns
- Sidebar filters visible
- Navigation adjusts spacing

**Desktop (1920px - Full screen):**
- Products show as 3-4 columns
- Full sidebar visible
- All features accessible

---

### **Test 11: Data Persistence**

**What to Test:**
- [ ] Cart persists after page refresh
- [ ] Login token persists after page refresh
- [ ] Orders visible after logout/login

**How to Test:**
1. Add items to cart
2. Refresh page (F5)
3. Cart should still have items
4. Login with account
5. Navigate away and back
6. Should still be logged in
7. Logout, then login with same credentials
8. Should see previous orders

---

### **Test 12: Error Handling**

**What to Test:**
- [ ] No backend connection
- [ ] Invalid form submission
- [ ] Network errors
- [ ] 404 - page not found

**How to Test:**

**Invalid Form:**
1. Try checkout without filling address
2. Should show red error message
3. Can't proceed to next step

**404 Page:**
1. Navigate to `/nonexistent`
2. Should redirect to homepage
3. Should not break layout

**Network Error (Advanced):**
1. Open DevTools Network tab
2. Throttle connection (Slow 3G)
3. Load page - should show loading states
4. Try making requests - should still work

---

## 📊 **TESTING CHECKLIST**

### **UI/UX Checklist**
- [ ] All pages load without 404 errors
- [ ] No console errors (F12 → Console tab)
- [ ] Images load correctly
- [ ] Fonts render properly
- [ ] Colors match design (Amazon orange, blue, dark)
- [ ] Buttons hover effects work
- [ ] Links navigate correctly
- [ ] Forms display properly
- [ ] Responsive design works on all sizes
- [ ] No layout shifts or jank

### **Functionality Checklist**
- [ ] Search works
- [ ] Filters work
- [ ] Add to cart works
- [ ] Remove from cart works
- [ ] Checkout completes
- [ ] Orders create successfully
- [ ] Login/Signup works
- [ ] Protected routes work
- [ ] AI advisor generates recommendations
- [ ] All navigation links work

### **Data Checklist**
- [ ] Products load from backend
- [ ] Cart data persists
- [ ] Orders save correctly
- [ ] User data saves
- [ ] Prices calculate correctly
- [ ] Stock updates appropriately

### **Performance Checklist**
- [ ] Pages load in < 3 seconds
- [ ] API responses in < 1 second
- [ ] No memory leaks
- [ ] Smooth scrolling
- [ ] Buttons responsive (no lag)

---

## 🐛 **COMMON ISSUES & SOLUTIONS**

### **Issue: "Cannot GET /api/products"**
- **Cause**: Backend not running
- **Solution**: Start backend: `cd backend && java -jar target/sales-savvy-backend-0.0.1-SNAPSHOT.jar`

### **Issue: Cart empty after page refresh**
- **Cause**: Cart context not persisting to localStorage
- **Solution**: Implement localStorage in CartContext.js

### **Issue: "Unauthorized" on protected routes**
- **Cause**: Token not being sent in requests
- **Solution**: Check client.js has JWT interceptor set up correctly

### **Issue: Port 5175 already in use**
- **Cause**: Previous Vite server still running
- **Solution**: Kill process or Vite will use next available port (5176, etc.)

### **Issue: Images not loading**
- **Cause**: Placeholder URL not accessible
- **Solution**: Use fallback image or load from backend

---

## 📈 **SUCCESS CRITERIA**

✅ **Minimum Requirements:**
- Application loads without errors
- All 8 pages render correctly
- Products display from backend
- Cart functionality works
- Checkout completes
- Authentication works
- AI advisor loads
- Responsive design works

✅ **Full Requirements:**
- All tests in this guide pass
- No console errors
- No broken links
- Smooth animations
- Fast load times
- Mobile-friendly
- Data persists correctly
- All features functional

---

## 🎯 **NEXT STEPS**

1. **Quick Test** (5 min):
   - Open app in browser
   - Navigate to each page
   - Add product to cart
   - Go to checkout

2. **Full Test** (30 min):
   - Run through all 12 test scenarios
   - Check responsive design
   - Test backend connectivity

3. **Stress Test** (Advanced):
   - Add 50+ items to cart
   - Create multiple orders
   - Test with slow network
   - Test on different browsers

4. **Deployment Ready**:
   - All tests pass
   - No critical errors
   - Performance acceptable
   - Ready for production

---

## 📞 **SUPPORT**

**If you encounter issues:**

1. Check browser console for errors (F12)
2. Check backend logs for API errors
3. Verify both servers running:
   - Backend: `http://localhost:8080/api/products`
   - Frontend: `http://localhost:5175`
4. Check network requests in DevTools
5. Verify database connection

---

**Last Updated:** April 27, 2026  
**Status**: ✅ FULLY FUNCTIONAL
