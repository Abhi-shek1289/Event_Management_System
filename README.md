## Part 1: System Architecture & Flow

### Main User Roles
1. **Admin** - Full system control, user management, vendor management, reports
2. **Vendor** - Manage products/services, view requests, track orders
3. **User** - Browse vendors, manage cart, place orders, track status

### Key Features
- Authentication system with separate logins for each role
- Product/Service catalog with vendor management
- Shopping cart and checkout system
- Order status tracking
- Admin dashboard with maintenance features
- Membership management system

---

## Part 2: Detailed Page-by-Page Instructions

### Phase 1: Landing Page & Authentication

#### 1. Index/Home Page
Create the landing page with:
- Navigation menu with Home, About, Services
- Links to Login pages for each user type (Admin, Vendor, User)
- Link to Sign Up pages
- Welcome section with system information
- Footer with links and copyright

**Technical Requirements:**
- Static HTML with navigation
- Responsive design
- Clear Call-To-Action buttons

---

### Phase 2: Admin Module
<img wi<img wi<img width="1918" height="1079" alt="Screenshot 2026-02-17 230031" src="https://github.com/user-attachments/assets/e0f717ea-862c-4d29-85c9-1d5506292fd6" />
dth="1919" height="1079" alt="Screenshot 2026-02-17 230023" src="https://github.com/user-attachments/assets/7cc3e1dd-edc3-4784-bf1c-fdadcb497e9d" />
<img width="1919" height="1079" alt="Screenshot 2026-02-17 230052" src="https://github.com/user-attachments/assets/c887f97b-4d29-4706-95c5-4d8dfd764194" />
dth="19<img width="1901" height="1073" alt="Screenshot 2026-02-17 230041" src="https://github.com/user-attachments/assets/8eadced5-95ce-4e83-951c-2ed1396cb40c" />
1<img width="1919" height="1079" alt="Screenshot 2026-02-17 225951" src="https://github.com/user-attachments/assets/b168121c-7440-4bd0-91ad-73657866ca06" />
8" height="1079" alt="Screenshot 2026-02-17 225942" src="https://github.com/user-attachments/assets/3e820246-746e-44eb-9094-879631a07e2c" />
<img width="191<img width="1918" height="1079" alt="Screenshot 2026-02-17 225927" src="https://github.com/user-attachments/assets/8a7bdc68-e2e6-4a07-ab69-724c0847a581" />
3" height="1079" alt="Screenshot 2026-02-17 225912" src="https://github.com/user-attachments/assets/0f9026bc-c186-4ed5-8747-56520e286f84" />

#### 2. Admin Login Page
**Fields Required:**
- User ID input field
- Password input field (hidden text)
- Cancel button
- Login button

**Functionality:**
- Validate credentials against Admin database
- Display error messages for invalid login
- Redirect to Admin Dashboard on successful login
- Session management for security

#### 3. Admin Sign Up Page
**Fields Required:**
- Name field
- Email field
- Password field
- Category dropdown (select vendor service types: Catering, Florist, Decoration, Lighting)
- Sign Up button

**Functionality:**
- Validate all fields are filled
- Check email uniqueness
- Hash and store password securely
- Send confirmation email
- Redirect to Admin Login or Dashboard

#### 4. Admin Dashboard (Welcome Admin)
**Components:**
- Header: "Welcome Admin" title
- Navigation buttons: Home, LogOut
- Main content area with two sections:
  - Left: "Maintain User" button
  - Right: "Maintain Vendor" button

**Functionality:**
- Display personalized welcome message
- Quick access to maintenance operations

---

### Phase 3: Admin Maintenance Features

#### 5. Maintain User Page
**Components:**
- Header navigation: Home, LogOut
- Main title: "Maintain Users"
- Table with columns:
  - Name
  - E-Mail
  - Address
  - Status
  - Update button
  - Delete button
- Data rows with user information

**Functionality:**
- Display all registered users in table format
- Update button opens edit form for user details
- Delete button removes user from system (with confirmation)
- Search/filter functionality (optional)
- Pagination for large user lists

#### 6. Maintain Vendor Page
**Components:**
- Header navigation: Home, LogOut
- Main title: "Maintain Vendors"
- Table with columns:
  - Name
  - E-Mail
  - Address
  - Status
  - Update button
  - Delete button
- Data rows with vendor information

**Functionality:**
- Display all registered vendors in table format
- Update button opens edit form for vendor details
- Delete button removes vendor from system
- Manage vendor status (Active/Inactive)
- View vendor category information

---

### Phase 4: Vendor Module

#### 7. Vendor Login Page
**Fields Required:**
- User ID input field
- Password input field (hidden text)
- Cancel button
- Login button

**Functionality:**
- Authenticate vendor credentials
- Validate against Vendor database
- Session management
- Error handling for invalid credentials

#### 8. Vendor Sign Up Page
**Fields Required:**
- Name field
- Email field
- Password field
- Category dropdown (Catering, Florist, Decoration, Lighting)
- Sign Up button

**Functionality:**
- Validate all mandatory fields
- Email verification
- Store vendor details securely
- Assign category/service type
- Redirect to Vendor Portal

#### 9. Vendor Portal (Welcome Vendor)
**Components:**
- Header: "Welcome 'Vendor Name'" greeting
- Navigation buttons: Product Status, Request Item, View Product, Log Out
- Vendor dashboard area

**Functionality:**
- Display vendor name dynamically
- Navigation to product management features
- Quick access to key functions

#### 10. Vendor - Add/View Products Page
**Left Section - Add Product Form:**
- Product Name input field
- Product Price input field
- Product Image upload field
- "Add The Product" button

**Right Section - Product List Table:**
- Columns: Product Image, Product Name, Product Price, Action
- Data rows showing products
- Delete button for each product
- Update button for each product

**Functionality:**
- Add new products with image upload
- Display all vendor products in table
- Edit product details
- Delete products from catalog
- Real-time table updates

#### 11. Vendor - Product Status Page
**Components:**
- Header: "Product Status"
- Navigation: Home, LogOut
- Table with columns:
  - Name
  - E-Mail
  - Address
  - Status
  - Update button
  - Delete button

**Functionality:**
- Show status of all vendor products
- Update product status
- Delete products
- Monitor product availability

#### 12. Vendor - Request Item Page
**Components:**
- Header: "Request Item"
- Navigation: Home, LogOut
- Display area with requested items (Item 1, Item 2, Item 3, Item 4)
- Each item shown as a card/box

**Functionality:**
- Display customer requests for items
- Allow vendor to process requests
- Accept/Reject functionality
- Manage inventory based on requests

---

### Phase 5: User Module

#### 13. User Login Page
**Fields Required:**
- User ID input field
- Password input field (hidden text)
- Cancel button
- Login button

**Functionality:**
- Authenticate user credentials
- Session management
- Redirect to User Portal on success
- Error messages for failed login

#### 14. User Sign Up Page
**Fields Required:**
- Name field
- Email field
- Password field
- Sign Up button

**Functionality:**
- Validate form inputs
- Create user account
- Email confirmation
- Redirect to User Login

#### 15. User Portal (Welcome User)
**Components:**
- Header: "WELCOME USER" with dropdown showing services (Catering, Florist, Decoration, Lighting)
- Navigation buttons: Vendor, Cart, Guest List, Order Status, LogOut
- Product display area showing vendor products

**Right Section - Service Dropdown:**
Lists service categories:
- Catering
- Florist
- Decoration
- Lighting

**Functionality:**
- Display available vendors
- Filter by service category
- Dynamic product display
- Quick navigation to key features

#### 16. User - View Products/Vendor Page
**Components:**
- Header: "Vendor Name"
- Navigation: Home, LogOut
- Products section title
- Product cards showing:
  - Product 1, 2, 3, 4
  - Price for each product
  - "Add to Cart" button for each product

**Functionality:**
- Display vendor catalog
- Show product details and pricing
- Add items to shopping cart
- Cart management integration

#### 17. User - Shopping Cart Page
**Components:**
- Header navigation: Home, View Product, Request Item, Product Status, LogOut
- Main section: "Shopping Cart"
- Table with columns:
  - Image
  - Name
  - Price
  - Quantity
  - Total Price
  - Action (Remove)
- Grand Total display with "Delete All" button
- "Proceed to Checkout" button

**Quantity Management:**
- Show dropdown to change quantity
- Auto-update total price

**Functionality:**
- Display all items in cart
- Allow quantity adjustments
- Calculate totals automatically
- Remove individual items
- Clear entire cart
- Proceed to checkout

#### 18. User - Checkout Page
**Components:**
- Header: "Item" with "Details" section
- Left column - Order details:
  - Name field
  - Email field
  - Address field
  - City field
- Right column - Payment details:
  - Phone Number field
  - Payment Method dropdown (Cash/UPI/Credit Card)
  - State field
  - Pin Code field
- "Order Now" button at bottom

**Functionality:**
- Collect shipping address
- Collect billing information
- Payment method selection
- Form validation
- Order confirmation

#### 19. Success/Thank You Pop-up
**Components:**
- Title: "THANK YOU"
- "Total Amount" display field
- Fields display (read-only):
  - Name
  - Phone Number
  - Email
  - Payment Method
  - Address
  - State
  - City
  - Pin Code
- "Continue Shopping" button

**Functionality:**
- Display order confirmation
- Show order total
- Display customer details summary
- Provide return to shopping option

#### 20. User - Order Status Page
**Components:**
- Header navigation: Home, LogOut
- Main title: "User Order Status"
- Table with columns:
  - Name
  - E-mail
  - Address
  - Status
- Data rows with order information

**Functionality:**
- Display all user orders
- Show current order status
- Track order progress

#### 21. User - Order Status Update Page
**Components:**
- Header navigation: Home, LogOut
- Main section: "Update"
- Status options (Radio buttons):
  - Received
  - Ready for Shipping
  - Out For Delivery
- "Update" button

**Functionality:**
- Allow admin/vendor to update order status
- Track delivery progress
- Radio button for single selection
- Status change notification

---

## Part 3: Technical Architecture

### Database Structure

**Users Table:**
- user_id (Primary Key)
- name
- email
- password (hashed)
- address
- role (Admin/Vendor/User)
- status (Active/Inactive)
- created_date

**Vendors Table:**
- vendor_id (Primary Key)
- name
- email
- password (hashed)
- category (Catering/Florist/Decoration/Lighting)
- status
- created_date

**Products Table:**
- product_id (Primary Key)
- vendor_id (Foreign Key)
- product_name
- price
- image_url
- status
- created_date

**Orders Table:**
- order_id (Primary Key)
- user_id (Foreign Key)
- order_date
- total_amount
- status (Received/Ready for Shipping/Out For Delivery)
- payment_method

**Order Items Table:**
- order_item_id (Primary Key)
- order_id (Foreign Key)
- product_id (Foreign Key)
- quantity
- price

**Cart Table:**
- cart_id (Primary Key)
- user_id (Foreign Key)
- product_id (Foreign Key)
- quantity
- added_date

---

## Part 4: Important Requirements

### Security Features
1. Password encryption/hashing before storage
2. Session management for user authentication
3. Password masking on login pages
4. Validate all form inputs
5. Prevent SQL injection
6. Secure password storage

### User Interface Guidelines
1. Maintain consistent color scheme (blue buttons, professional design)
2. Clear navigation across all pages
3. Responsive design for mobile/tablet/desktop
4. Form validation with error messages
5. Confirmation dialogs for delete operations
6. Loading indicators for data operations

### Functional Requirements
1. Only one radio button can be selected at a time
2. Checkboxes should show yes (checked) or no (unchecked)
3. Dropdown menus for category selection
4. Real-time cart total calculations
5. Session timeouts for security
6. Email notifications for important events

### Membership Management (Additional Feature)
**Add Membership:**
- All fields mandatory
- User selects: 6 months, 1 year, or 2 years
- Default: 6 months

**Update Membership:**
- Membership number is mandatory
- User can extend or cancel membership
- Based on membership selection, other fields are populated

---

## Part 5: Implementation Checklist

### Frontend Development
- [ ] Create responsive HTML templates for all pages
- [ ] Implement CSS styling (consistent color scheme)
- [ ] Add JavaScript for form validation
- [ ] Implement cart functionality with AJAX
- [ ] Create dropdown/select menus for categories
- [ ] Add image upload functionality
- [ ] Implement table sorting and pagination
- [ ] Create popup/modal for success messages

### Backend Development
- [ ] Set up database schema
- [ ] Create authentication system
- [ ] Implement user registration and login
- [ ] Build product management APIs
- [ ] Create cart management system
- [ ] Implement order processing
- [ ] Build admin maintenance features
- [ ] Create vendor request handling
- [ ] Implement order status tracking
- [ ] Add session management

### Testing
- [ ] Test all login flows
- [ ] Test form validation
- [ ] Test cart operations
- [ ] Test checkout process
- [ ] Test admin functions
- [ ] Test vendor operations
- [ ] Security testing
- [ ] Cross-browser testing

### Deployment
- [ ] Set up hosting environment
- [ ] Configure database
- [ ] Deploy frontend
- [ ] Deploy backend APIs
- [ ] Set up email notifications
- [ ] Configure SSL/HTTPS
- [ ] Set up backups

---

## Part 6: Navigation Flow Summary

**Admin Flow:**
Login → Admin Dashboard → Maintain Users/Vendors → Edit/Delete/View Details → LogOut

**Vendor Flow:**
Login → Vendor Portal → Add Products → View Products → Manage Requests → View Status → LogOut

**User Flow:**
Login → User Portal → Browse
