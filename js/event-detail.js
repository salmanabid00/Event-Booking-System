document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const eventId = urlParams.get('id');
  
  if (!eventId) {
    window.location.href = 'events.html';
    return;
  }

  const events = JSON.parse(localStorage.getItem('events')) || [];
  const event = events.find(e => e.id === eventId);

  if (!event) {
    document.getElementById('detail-content').innerHTML = '<h2>Event not found</h2>';
    return;
  }

  // Set Header Image
  document.getElementById('event-header').style.backgroundImage = `url('${event.image}')`;

  // Render Content
  const detailContent = document.getElementById('detail-content');
  detailContent.innerHTML = `
    <div class="detail-left">
      <span class="badge badge-primary">${event.category}</span>
      <h1 class="detail-title">${event.title}</h1>
      <p class="detail-date">
        Posted on ${new Date(event.createdAt).toLocaleDateString()}
      </p>
      
      <h3>About this Event</h3>
      <p class="detail-desc">${event.description}</p>
    </div>
    
    <div class="detail-right">
      <div class="ticket-price">Rs. ${event.price}</div>
      <ul class="info-list">
        <li><strong>📅 Date:</strong> ${event.date}</li>
        <li><strong>⏰ Time:</strong> ${event.time}</li>
        <li><strong>📍 Location:</strong> ${event.location}</li>
        <li><strong>🪑 Available Seats:</strong> <span id="seats-count">${event.availableSeats}</span></li>
      </ul>
      
      <div id="booking-section" class="booking-section-wrapper">
        <!-- Booking logic will render here -->
      </div>
    </div>
  `;

  // Booking Logic
  const bookingSection = document.getElementById('booking-section');
  const userStr = sessionStorage.getItem('loggedInUser');
  let currentUser = userStr ? JSON.parse(userStr) : null;

  function renderBookingButton() {
    if (!currentUser) {
      bookingSection.innerHTML = `
        <div class="alert-warning">
          Please login to book tickets.
        </div>
        <a href="login.html" class="btn btn-primary btn-block">Login to Book</a>
      `;
      return;
    }

    if (currentUser.role === 'admin') {
      bookingSection.innerHTML = `
        <div class="alert-success">
          Admins cannot book tickets. Go to dashboard to manage events.
        </div>
      `;
      return;
    }

    // Check if user already booked this event
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    const alreadyBooked = bookings.find(b => b.eventId === event.id && b.userEmail === currentUser.email);

    if (alreadyBooked) {
      bookingSection.innerHTML = `
        <div class="alert-success">
          You have already booked this event!
        </div>
        <a href="bookings.html" class="btn btn-outline btn-block">View My Bookings</a>
      `;
      return;
    }

    if (event.availableSeats <= 0) {
      bookingSection.innerHTML = `
        <button class="btn btn-disabled" disabled>Sold Out</button>
      `;
      return;
    }

    bookingSection.innerHTML = `
      <button id="book-btn" class="btn btn-primary btn-block">Book Ticket</button>
    `;

    document.getElementById('book-btn').addEventListener('click', handleBooking);
  }

  function handleBooking() {
    if (confirm(`Confirm booking for ${event.title} (Rs. ${event.price})?`)) {
      // Create booking record
      const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
      const newBooking = {
        id: 'BKG-' + Date.now(),
        eventId: event.id,
        userEmail: currentUser.email,
        bookedAt: new Date().toISOString()
      };
      bookings.push(newBooking);
      localStorage.setItem('bookings', JSON.stringify(bookings));

      // Decrease seats
      event.availableSeats -= 1;
      const allEvents = JSON.parse(localStorage.getItem('events'));
      const eventIndex = allEvents.findIndex(e => e.id === event.id);
      allEvents[eventIndex] = event;
      localStorage.setItem('events', JSON.stringify(allEvents));

      // Update UI
      document.getElementById('seats-count').textContent = event.availableSeats;
      alert('Booking successful!');
      renderBookingButton();
    }
  }

  renderBookingButton();
});
