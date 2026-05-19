# Event Booking System

A luxury-themed, fully responsive web application built with  HTML, CSS, and JavaScript. This project allows users to browse upcoming events, filter/sort them, and book tickets. It also features a comprehensive Admin Dashboard for managing the events, users, and bookings.

## 🌟 Key Features

### 👤 User Features
* **Authentication:** User registration and login system with strong password validation.
* **Event Browsing:** View a list of upcoming events with details like price, available seats, location, date, and category.
* **Search & Filter:** Search events by title or location, filter by category (Technology, Entertainment, Business), and sort by date or price.
* **Booking System:** Logged-in users can book tickets for events (updates available seats dynamically).
* **My Bookings:** A dedicated dashboard for users to view their confirmed bookings and cancel them if needed.

### 🛡️ Admin Features
* **Dashboard Access:** Secure role-based access for the Admin.
* **Event Management:** Complete CRUD (Create, Read, Update, Delete) functionality for events.
* **User Management:** View all registered users and remove standard user accounts.
* **Booking Overview:** View all bookings made across the platform and cancel them administratively.

## 🛠️ Technology Stack

* **Frontend:** HTML5, Semantic UI Structure.
* **Styling:** Vanilla CSS3 (Custom CSS variables, Flexbox, CSS Grid, fully responsive Media Queries).
* **Logic:** Vanilla JavaScript (ES6+).
* **Data Storage:** Browser `localStorage` (No external backend or database required).
* **Session Management:** Browser `sessionStorage` to keep users logged in.

## 🎨 Design & Aesthetics
* **Theme:** Luxury/Premium (Gold/Beige and Dark accents).
* **Typography:** `Playfair Display` for elegant headings and `Lato` for clean, readable body text.
* **Responsiveness:** Fully mobile-responsive across all devices (Mobile, Tablet, Desktop).

## 🚀 How to Run the Project

Since this project relies entirely on client-side technologies and `localStorage`, you do not need to install Node.js, Python, or any backend servers.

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
├── event-detail.html     # Single event detail and booking page
├── bookings.html         # User's personal booking dashboard
├── admin.html            # Admin dashboard for management
├── css/                  
│   ├── style.css         # Global CSS variables, resets, and shared styles
│   ├── index.css         # Homepage specific styles
│   ├── login.css         # Login page styles
│   ├── register.css      # Register page styles
│   ├── events.css        # Event listing styles
│   ├── event-detail.css  # Event detail page styles
│   ├── bookings.css      # User dashboard styles
│   └── admin.css         # Admin dashboard styles
└── js/                   
    ├── app.js            # Core initialization and navbar logic
    ├── auth.js           # Registration and Login logic
    ├── events.js         # Event rendering, filtering, and sorting logic
    ├── event-detail.js   # Single event loading and booking logic
    ├── bookings.js       # User bookings rendering and cancellation logic
    └── admin.js          # Admin dashboard CRUD operations
```

## 💾 How Data Works (localStorage)
When you first load the application, `app.js` checks if your browser's `localStorage` is empty. If it is, it automatically populates it with a default Admin user and 3 dummy events to get you started. All subsequent registrations, event creations, and bookings are saved locally in your browser. 

*If you want to completely reset the application, clear your browser's Local Storage data or open the site in an Incognito/Private window.*
