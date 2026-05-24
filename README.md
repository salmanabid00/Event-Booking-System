# Event Booking System

A luxury-themed, fully responsive web application built with HTML, CSS, and JavaScript. This project allows users to browse upcoming events, filter/sort them, add tickets to an e-commerce style cart, and proceed through a professional checkout process. It also features a comprehensive Admin Dashboard for managing events, users, and detailed bookings.

## 🌟 Key Features

### 🛒 E-Commerce Booking Flow
* **Add to Cart:** Users can select ticket quantities and add events to their cart instead of direct booking.
* **Cart Management:** A dedicated Cart page (`cart.html`) where users can review items, update quantities, or remove tickets.
* **Professional Checkout:** A multi-section checkout modal collecting:
  * Contact Information (Name, Email, Phone Number)
  * Billing Address (Street, City, Postal Code)
  * Payment Details (Method selection and Extra notes)

### 👤 User Features
* **Authentication:** User registration and login system with strong password validation.
* **Event Browsing:** View upcoming events with details like price, available seats, location, date, and category.
* **Search & Filter:** Search events by title or location, filter by category (Technology, Entertainment, Business), and sort by date or price.
* **My Bookings:** A dedicated dashboard for users to view their confirmed bookings (including quantity and total price) and cancel them if needed.

### 🛡️ Admin Features
* **Dashboard Access:** Secure role-based access for the Admin.
* **Advanced Event Management:** Complete CRUD functionality for events.
* **IndexedDB Image Uploads:** Admins can securely upload large image files directly from their computer. The images are processed as Base64 and stored asynchronously via the browser's `IndexedDB` to bypass standard `localStorage` size limits.
* **Booking Overview & Details:** View all bookings across the platform. Click **"View"** on any booking to open a detailed modal showing the user's phone number, billing address, selected payment method, and additional notes.
* **User Management:** View all registered users and remove standard user accounts.

## 🛠️ Technology Stack

* **Frontend:** HTML5, Semantic UI Structure.
* **Styling:** Vanilla CSS3 (Custom CSS variables, Flexbox, CSS Grid, fully responsive Media Queries).
* **Logic:** Vanilla JavaScript (ES6+).
* **Data Storage:** 
  * Browser `localStorage` (For User accounts, Event textual data, and Bookings).
  * Browser `IndexedDB` (For storing heavy Base64 image files).
* **Session Management:** Browser `sessionStorage` to keep users logged in.

## 🎨 Design & Aesthetics
* **Theme:** Luxury/Premium (Gold/Beige and Dark accents).
* **Typography:** `Playfair Display` for elegant headings and `Lato` for clean, readable body text.
* **Responsiveness:** Fully mobile-responsive across all devices (Mobile, Tablet, Desktop).

## 🚀 How to Run the Project

Since this project relies entirely on client-side technologies, you do not need to install Node.js, Python, or any backend servers.

1. **Clone or Download** the repository to your local machine.
2. **Open the folder** where the files are extracted.
3. Simply **double-click** on the `index.html` file to open it in any modern web browser (Chrome, Firefox, Safari, Edge).

## 🔐 Default Admin Credentials

To access the Admin Dashboard, use the following pre-configured credentials:

* **Email:** `admin@test.com`
* **Password:** `admin123`

*(Note: Admin accounts cannot book tickets; they are strictly for management purposes).*

## 📂 Project Structure

```text
/Event Booking system
├── index.html            # Homepage with featured events
├── login.html            # User login page
├── register.html         # User registration page
├── events.html           # Browse all events with filters/sorting
├── event-detail.html     # Single event detail and Add to Cart logic
├── cart.html             # Cart management and Checkout process
├── bookings.html         # User's personal booking dashboard
├── admin.html            # Admin dashboard for management
├── css/                  
│   ├── style.css         # Global CSS variables, resets, and shared styles
│   ├── index.css         # Homepage specific styles
│   ├── cart.css          # Cart page and checkout modal styles
│   ├── ...               # Other page-specific CSS files
│   └── admin.css         # Admin dashboard and modal styles
└── js/                   
    ├── app.js            # Core initialization, navbar logic, and IndexedDB observer
    ├── auth.js           # Registration and Login logic
    ├── events.js         # Event rendering, filtering, and sorting logic
    ├── event-detail.js   # Single event loading and Add to Cart logic
    ├── cart.js           # Cart array management and checkout processing
    ├── bookings.js       # User bookings rendering and cancellation logic
    └── admin.js          # Admin dashboard CRUD and detailed views
```

## 💾 How Data Works
When you first load the application, `app.js` checks if your browser's `localStorage` is empty. If it is, it automatically populates it with a default Admin user and 3 dummy events. All subsequent registrations, event creations, and bookings are saved locally.
A custom `MutationObserver` runs globally to instantly parse and render any images fetched from the async `IndexedDB` storage, ensuring seamless performance without blocking the main UI thread.
