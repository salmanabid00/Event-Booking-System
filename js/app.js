window.idb = {
  db: null,
  init() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('EventBookingDB', 1);
      request.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('images')) {
          db.createObjectStore('images');
        }
      };
      request.onsuccess = (e) => {
        this.db = e.target.result;
        resolve();
      };
      request.onerror = (e) => reject(e.target.error);
    });
  },
  async set(key, value) {
    if (!this.db) await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('images', 'readwrite');
      tx.objectStore('images').put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },
  async get(key) {
    if (!this.db) await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('images', 'readonly');
      const req = tx.objectStore('images').get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(tx.error);
    });
  }
};

window.resolveIDBImages = async function() {
  const imgs = document.querySelectorAll('img[src^="idb://"]');
  for (let img of imgs) {
    const key = img.getAttribute('src').replace('idb://', '');
    const base64 = await window.idb.get(key);
    if (base64) img.src = base64;
  }
  
  const bgs = document.querySelectorAll('[style*="idb://"]');
  for (let bg of bgs) {
    const style = bg.getAttribute('style');
    const match = style.match(/idb:\/\/([^'"]+)/);
    if (match) {
      const key = match[1];
      const base64 = await window.idb.get(key);
      if (base64) bg.style.backgroundImage = `url('${base64}')`;
    }
  }
};

const observer = new MutationObserver(() => {
  window.resolveIDBImages();
});
document.addEventListener('DOMContentLoaded', () => {
  observer.observe(document.body, { childList: true, subtree: true });
});

function initData() {
  if (!localStorage.getItem('users')) {
    const adminUser = {
      name: 'Admin',
      email: 'admin@test.com',
      password: 'admin123',
      role: 'admin' 
    };
    localStorage.setItem('users', JSON.stringify([adminUser]));
  }

  if (!localStorage.getItem('events')) {
    const dummyEvents = [
      {
        id: '1',
        title: 'Tech Conference 2026',
        description: 'Join us for the biggest technology conference covering AI, Web3, and future tech.',
        category: 'Technology',
        location: 'Lahore',
        date: '2026-08-10',
        time: '09:00',
        price: 2000,
        availableSeats: 50,
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        title: 'Music Festival',
        description: 'A grand music festival featuring top local and international artists.',
        category: 'Entertainment',
        location: 'Karachi',
        date: '2026-09-15',
        time: '18:00',
        price: 5000,
        availableSeats: 200,
        image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        createdAt: new Date().toISOString()
      },
      {
        id: '3',
        title: 'Business Summit',
        description: 'Network with industry leaders and learn the secrets of business growth.',
        category: 'Business',
        location: 'Islamabad',
        date: '2026-10-05',
        time: '10:00',
        price: 3500,
        availableSeats: 100,
        image: 'https://images.unsplash.com/photo-1515169067868-5387ec356754?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        createdAt: new Date().toISOString()
      }
    ];
    localStorage.setItem('events', JSON.stringify(dummyEvents));
  }

  if (!localStorage.getItem('bookings')) {
    localStorage.setItem('bookings', JSON.stringify([]));
  }

  if (!localStorage.getItem('cart')) {
    localStorage.setItem('cart', JSON.stringify([]));
  }
}

function getCurrentUser() {
  const userStr = sessionStorage.getItem('loggedInUser');
  return userStr ? JSON.parse(userStr) : null;
}

function updateNavbar() {
  const user = getCurrentUser(); 
  const navLinks = document.getElementById('nav-links'); 
  
  if (!navLinks) return;

  if (user) {
    if (user.role === 'admin') {
      navLinks.innerHTML = `
        <a href="index.html">Home</a>
        <a href="events.html">Events</a>
        <a href="admin.html">Dashboard</a>
        <a href="#" id="logout-btn">Logout</a>
      `;
    } else {
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      const userCartCount = cart.filter(c => c.userEmail === user.email).reduce((sum, item) => sum + parseInt(item.quantity), 0);
      
      navLinks.innerHTML = `
        <a href="index.html">Home</a>
        <a href="events.html">Events</a>
        <a href="bookings.html">My Bookings</a>
        <a href="cart.html">Cart <span class="badge" style="padding: 2px 6px;">${userCartCount}</span></a>
        <a href="#" id="logout-btn">Logout (${user.name})</a>
      `;
    }

    document.getElementById('logout-btn').addEventListener('click', (e) => {
      e.preventDefault();
      sessionStorage.removeItem('loggedInUser');
      window.location.href = 'login.html';
    });
  } else {
    navLinks.innerHTML = `
      <a href="index.html">Home</a>
      <a href="events.html">Events</a>
      <a href="login.html" class="btn btn-primary">Login</a>
    `;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initData(); 
  updateNavbar(); 

  const eventsContainer = document.getElementById('featured-events');
  if (eventsContainer) {
    const eventsStr = localStorage.getItem('events');
    if (eventsStr) {
      const allEvents = JSON.parse(eventsStr);
      const featuredEvents = allEvents.slice(0, 3);
      
      if (featuredEvents.length === 0) {
        eventsContainer.innerHTML = '<p class="text-center no-events-msg">No upcoming events available.</p>';
        return;
      }

      let html = '';
      featuredEvents.forEach(event => {
        html += `
          <div class="card">
            <img src="${event.image}" alt="${event.title}" class="card-img">
            <div class="card-body">
              <span class="badge">${event.category}</span>
              <h3 class="card-title">${event.title}</h3>
              <p class="card-text">${event.description.substring(0, 80)}...</p>
              <div class="card-footer-flex">
                <span class="text-primary price-tag">Rs. ${event.price}</span>
                <a href="event-detail.html?id=${event.id}" class="btn btn-primary btn-sm">View Details</a>
              </div>
            </div>
          </div>
        `;
      });
      eventsContainer.innerHTML = html;
    }
  }
});
