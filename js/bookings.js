document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('bookings-container');
  const userStr = sessionStorage.getItem('loggedInUser');
  const currentUser = userStr ? JSON.parse(userStr) : null;

  if (!currentUser) {
    window.location.href = 'login.html';
    return;
  }

  function renderBookings() {
    if (!container) return;

    const allBookings = JSON.parse(localStorage.getItem('bookings')) || [];
    const allEvents = JSON.parse(localStorage.getItem('events')) || [];

    // Filter bookings for current user
    const userBookings = allBookings.filter(b => b.userEmail === currentUser.email);

    if (userBookings.length === 0) {
      container.innerHTML = `
        <div class="text-center empty-state">
          <h3 class="mb-20">You haven't booked any events yet.</h3>
          <a href="events.html" class="btn btn-primary">Browse Events</a>
        </div>
      `;
      return;
    }

    let html = '';
    userBookings.forEach(booking => {
      const event = allEvents.find(e => e.id === booking.eventId);
      if (event) {
        html += `
          <div class="booking-card">
            <img src="${event.image}" alt="${event.title}" class="booking-img">
            <div class="booking-details">
              <span class="badge">${event.category}</span>
              <h3 class="mb-10">${event.title}</h3>
              <p class="booking-meta">
                <strong>📍 Location:</strong> ${event.location} | <strong>📅 Date:</strong> ${event.date}
              </p>
              <p class="booking-date">Booked on: ${new Date(booking.bookedAt).toLocaleDateString()}</p>
            </div>
            <div class="booking-actions">
              <div class="ticket-price booking-price-tag">Rs. ${event.price}</div>
              <p class="status-confirmed">✓ Confirmed</p>
              <button class="btn btn-outline btn-danger-outline" onclick="cancelBooking('${booking.id}', '${event.id}')">Cancel Booking</button>
            </div>
          </div>
        `;
      }
    });

    container.innerHTML = html;
  }

  // Make function global so inline onclick works
  window.cancelBooking = function(bookingId, eventId) {
    if (confirm('Are you sure you want to cancel this booking?')) {
      // Remove booking
      let bookings = JSON.parse(localStorage.getItem('bookings'));
      bookings = bookings.filter(b => b.id !== bookingId);
      localStorage.setItem('bookings', JSON.stringify(bookings));

      // Increase seats
      const allEvents = JSON.parse(localStorage.getItem('events'));
      const eventIndex = allEvents.findIndex(e => e.id === eventId);
      if (eventIndex !== -1) {
        allEvents[eventIndex].availableSeats += 1;
        localStorage.setItem('events', JSON.stringify(allEvents));
      }

      alert('Booking cancelled successfully.');
      renderBookings();
    }
  };

  renderBookings();
});
