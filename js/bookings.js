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
        const qty = booking.quantity || 1;
        html += `
          <div class="booking-card">
            <img src="${event.image}" alt="${event.title}" class="booking-img">
            <div class="booking-details">
              <span class="badge">${event.category}</span>
              <h3 class="mb-10">${event.title} <span style="font-size:16px; font-weight:normal; color:#777;">(x${qty} Tickets)</span></h3>
              <p class="booking-meta">
                <strong>📍 Location:</strong> ${event.location} | <strong>📅 Date:</strong> ${event.date}
              </p>
              <p class="booking-date">Booked on: ${new Date(booking.bookedAt).toLocaleDateString()}</p>
              ${booking.phone ? `<p class="booking-meta" style="margin-top:5px; font-size:13px;">📞 Phone: ${booking.phone}</p>` : ''}
              ${booking.notes ? `<p class="booking-meta" style="font-size:13px; color:#555;">📝 Notes: ${booking.notes}</p>` : ''}
            </div>
            <div class="booking-actions">
              <div class="ticket-price booking-price-tag">Rs. ${event.price * qty}</div>
              <p class="status-confirmed">✓ Confirmed</p>
              <button class="btn btn-outline btn-danger-outline" onclick="cancelBooking('${booking.id}', '${event.id}')">Cancel Booking</button>
            </div>
          </div>
        `;
      }
    });

    container.innerHTML = html;
  }

  window.cancelBooking = function(bookingId, eventId) {
    if (confirm('Are you sure you want to cancel this booking?')) {
      
      let bookings = JSON.parse(localStorage.getItem('bookings'));
      const bookingToCancel = bookings.find(b => b.id === bookingId);
      const qtyToRestore = bookingToCancel ? (bookingToCancel.quantity || 1) : 1;
      
      bookings = bookings.filter(b => b.id !== bookingId);
      localStorage.setItem('bookings', JSON.stringify(bookings));

      const allEvents = JSON.parse(localStorage.getItem('events'));
      const eventIndex = allEvents.findIndex(e => e.id === eventId);
      if (eventIndex !== -1) {
        allEvents[eventIndex].availableSeats += qtyToRestore;
        localStorage.setItem('events', JSON.stringify(allEvents));
      }

      alert('Booking cancelled successfully.');
      
      renderBookings();
    }
  };

  renderBookings();
});
