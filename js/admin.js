document.addEventListener('DOMContentLoaded', () => {
  const userStr = sessionStorage.getItem('loggedInUser');
  const currentUser = userStr ? JSON.parse(userStr) : null;

  if (!currentUser || currentUser.role !== 'admin') {
    window.location.href = 'index.html';
    return;
  }

  const menuItems = document.querySelectorAll('.admin-menu li');
  const sections = document.querySelectorAll('.admin-section');
  
  menuItems.forEach(item => {
    item.addEventListener('click', () => {
      menuItems.forEach(i => i.classList.remove('active'));
      sections.forEach(s => s.classList.remove('active'));
      
      item.classList.add('active');
      const target = item.getAttribute('data-target'); 
      document.getElementById(target).classList.add('active');
    });
  });

  const eventsTbody = document.getElementById('admin-events-tbody');
  const eventModal = document.getElementById('event-modal');
  const eventForm = document.getElementById('event-form');
  
  function renderAdminEvents() {
    const events = JSON.parse(localStorage.getItem('events')) || [];
    let html = '';
    events.forEach(event => {
      html += `
        <tr>
          <td><strong>${event.title}</strong></td>
          <td>${event.date}</td>
          <td>Rs. ${event.price}</td>
          <td>${event.availableSeats}</td>
          <td>
            <button class="btn btn-outline btn-action" onclick="editEvent('${event.id}')">Edit</button>
            <button class="btn btn-outline btn-danger-action" onclick="deleteEvent('${event.id}')">Delete</button>
          </td>
        </tr>
      `;
    });
    eventsTbody.innerHTML = html;
  }

  document.getElementById('btn-add-event').addEventListener('click', () => {
    document.getElementById('modal-title').textContent = 'Add Event';
    eventForm.reset(); 
    document.getElementById('event-id').value = ''; 
    eventModal.classList.add('active');
  });

  document.getElementById('btn-cancel-modal').addEventListener('click', () => {
    eventModal.classList.remove('active');
  });

  eventForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    let events = JSON.parse(localStorage.getItem('events')) || [];
    
    const id = document.getElementById('event-id').value;
    const eventIdToUse = id || 'EVT-' + Date.now();
    
    const fileInput = document.getElementById('event-image-upload');
    let imageUrl = document.getElementById('event-image').value;

    if (fileInput && fileInput.files.length > 0) {
      const file = fileInput.files[0];
      const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      if (window.idb) {
        await window.idb.set(eventIdToUse, base64);
        imageUrl = `idb://${eventIdToUse}`;
      }
    } else if (!imageUrl && !id) {
       alert("Please upload an image or provide a URL.");
       return;
    } else if (!imageUrl && id) {
       const existingEvent = events.find(e => e.id === id);
       if (existingEvent) imageUrl = existingEvent.image;
    }
    
    const newEvent = {
      id: eventIdToUse, 
      title: document.getElementById('event-title').value,
      description: document.getElementById('event-desc').value,
      category: document.getElementById('event-category').value,
      location: document.getElementById('event-location').value,
      date: document.getElementById('event-date').value,
      time: document.getElementById('event-time').value,
      price: parseInt(document.getElementById('event-price').value),
      availableSeats: parseInt(document.getElementById('event-seats').value),
      image: imageUrl,
      createdAt: id ? (events.find(e => e.id === id)?.createdAt || new Date().toISOString()) : new Date().toISOString()
    };

    if (id) {
      const index = events.findIndex(e => e.id === id);
      events[index] = newEvent;
    } else {
      events.push(newEvent);
    }

    localStorage.setItem('events', JSON.stringify(events));
    eventModal.classList.remove('active');
    renderAdminEvents();
  });

  window.editEvent = function(id) {
    const events = JSON.parse(localStorage.getItem('events')) || [];
    const event = events.find(e => e.id === id);
    if (event) {
      document.getElementById('modal-title').textContent = 'Edit Event';
      document.getElementById('event-id').value = event.id; 
      document.getElementById('event-title').value = event.title;
      document.getElementById('event-desc').value = event.description;
      document.getElementById('event-category').value = event.category;
      document.getElementById('event-location').value = event.location;
      document.getElementById('event-date').value = event.date;
      document.getElementById('event-time').value = event.time;
      document.getElementById('event-price').value = event.price;
      document.getElementById('event-seats').value = event.availableSeats;
      document.getElementById('event-image').value = event.image.startsWith('idb://') ? '' : event.image;
      const fileInput = document.getElementById('event-image-upload');
      if (fileInput) fileInput.value = '';
      eventModal.classList.add('active'); 
    }
  };

  window.deleteEvent = function(id) {
    if (confirm('Are you sure you want to delete this event? This will also remove associated bookings.')) {
      let events = JSON.parse(localStorage.getItem('events')) || [];
      events = events.filter(e => e.id !== id);
      localStorage.setItem('events', JSON.stringify(events));

      let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
      bookings = bookings.filter(b => b.eventId !== id);
      localStorage.setItem('bookings', JSON.stringify(bookings));

      renderAdminEvents();
      renderAdminBookings();
    }
  };

  const usersTbody = document.getElementById('admin-users-tbody');
  
  function renderAdminUsers() {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    let html = '';
    users.forEach(u => {
      html += `
        <tr>
          <td>${u.name}</td>
          <td>${u.email}</td>
          <td><span class="badge ${u.role === 'admin' ? 'badge-admin' : ''}">${u.role}</span></td>
          <td>
            ${u.role !== 'admin' ? `<button class="btn btn-outline btn-danger-action" onclick="deleteUser('${u.email}')">Delete</button>` : 'Admin Account'}
          </td>
        </tr>
      `;
    });
    usersTbody.innerHTML = html;
  }

  window.deleteUser = function(email) {
    if (confirm(`Delete user ${email}?`)) {
      let users = JSON.parse(localStorage.getItem('users')) || [];
      users = users.filter(u => u.email !== email);
      localStorage.setItem('users', JSON.stringify(users));

      let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
      const userBookings = bookings.filter(b => b.userEmail === email);
      
      const events = JSON.parse(localStorage.getItem('events')) || [];
      userBookings.forEach(ub => {
        const evt = events.find(e => e.id === ub.eventId);
        if (evt) evt.availableSeats += (ub.quantity || 1); 
      });
      localStorage.setItem('events', JSON.stringify(events));

      bookings = bookings.filter(b => b.userEmail !== email);
      localStorage.setItem('bookings', JSON.stringify(bookings));

      renderAdminUsers();
      renderAdminBookings();
      renderAdminEvents();
    }
  };

  const bookingsTbody = document.getElementById('admin-bookings-tbody');

  function renderAdminBookings() {
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    const events = JSON.parse(localStorage.getItem('events')) || [];
    
    let html = '';
    bookings.forEach(b => {
      const event = events.find(e => e.id === b.eventId);
      html += `
        <tr>
          <td><small>${b.id}</small></td>
          <td>${event ? event.title : '<span class="text-danger">Event Deleted</span>'} <br><small>Qty: ${b.quantity || 1}</small></td>
          <td>${b.userEmail}<br><small>${b.phone || 'No phone'}</small></td>
          <td>${new Date(b.bookedAt).toLocaleDateString()}</td>
          <td>
            <button class="btn btn-outline btn-action" onclick="viewBookingDetails('${b.id}')">View</button>
            <button class="btn btn-outline btn-danger-action" onclick="adminCancelBooking('${b.id}', '${b.eventId}')">Remove</button>
          </td>
        </tr>
      `;
    });
    bookingsTbody.innerHTML = html;
  }

  window.viewBookingDetails = function(bookingId) {
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    const events = JSON.parse(localStorage.getItem('events')) || [];
    const users = JSON.parse(localStorage.getItem('users')) || [];

    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return;

    const event = events.find(e => e.id === booking.eventId) || { title: 'Deleted', location: 'N/A', date: 'N/A', time: 'N/A', price: 0 };
    const user = users.find(u => u.email === booking.userEmail) || { name: 'Unknown User' };

    document.getElementById('bd-user-name').textContent = user.name;
    document.getElementById('bd-user-email').textContent = booking.userEmail;
    document.getElementById('bd-user-phone').textContent = booking.phone || 'N/A';

    document.getElementById('bd-event-title').textContent = event.title;
    document.getElementById('bd-event-location').textContent = event.location;
    document.getElementById('bd-event-datetime').textContent = `${event.date} at ${event.time}`;

    const qty = booking.quantity || 1;
    document.getElementById('bd-booking-id').textContent = booking.id;
    document.getElementById('bd-booking-qty').textContent = qty;
    document.getElementById('bd-booking-total').textContent = `Rs. ${event.price * qty}`;
    document.getElementById('bd-booking-payment').textContent = booking.payment || 'N/A';
    
    let fullAddress = 'N/A';
    if (booking.address) {
      fullAddress = `${booking.address}, ${booking.city || ''} ${booking.zip || ''}`;
    }
    document.getElementById('bd-booking-address').textContent = fullAddress;
    document.getElementById('bd-booking-notes').textContent = booking.notes || 'None';

    document.getElementById('booking-details-modal').classList.add('active');
  };

  window.adminCancelBooking = function(bookingId, eventId) {
    if (confirm('Remove this booking?')) {
      let bookings = JSON.parse(localStorage.getItem('bookings'));
      const bookingToCancel = bookings.find(b => b.id === bookingId);
      const qtyToRestore = bookingToCancel ? (bookingToCancel.quantity || 1) : 1;
      
      bookings = bookings.filter(b => b.id !== bookingId);
      localStorage.setItem('bookings', JSON.stringify(bookings));

      let events = JSON.parse(localStorage.getItem('events'));
      const eventIndex = events.findIndex(e => e.id === eventId);
      if (eventIndex !== -1) {
        events[eventIndex].availableSeats += qtyToRestore;
        localStorage.setItem('events', JSON.stringify(events));
      }

      renderAdminBookings();
      renderAdminEvents();
    }
  };

  renderAdminEvents();
  renderAdminUsers();
  renderAdminBookings();
});
