function initData() {
  // Step A: Check if 'users' array exists in localStorage. If not, create a default Admin user.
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
      
      navLinks.innerHTML = `
        <a href="index.html">Home</a>
        <a href="events.html">Events</a>
        <a href="bookings.html">My Bookings</a>
        <a href="#" id="logout-btn">Logout (${user.name})</a>
      `;
    }

   
    document.getElementById('logout-btn').addEventListener('click', (e) => {
      e.preventDefault(); // Prevent the link from jumping the page
      sessionStorage.removeItem('loggedInUser'); // Delete user session
      window.location.href = 'login.html'; // Redirect to login page
    });

  }  else {
    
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
    const eventsStr = localStorage.getItem('events'); // Get events from database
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
