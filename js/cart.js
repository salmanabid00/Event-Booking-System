document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('cart-container');
  const btnCheckout = document.getElementById('btn-checkout');
  
  const userStr = sessionStorage.getItem('loggedInUser');
  const currentUser = userStr ? JSON.parse(userStr) : null;

  if (!currentUser || currentUser.role === 'admin') {
    window.location.href = 'index.html'; 
    return;
  }

  let userCart = [];

  function renderCart() {
    if (!container) return;

    const allCart = JSON.parse(localStorage.getItem('cart')) || [];
    const allEvents = JSON.parse(localStorage.getItem('events')) || [];

    userCart = allCart.filter(c => c.userEmail === currentUser.email);

    if (userCart.length === 0) {
      container.innerHTML = `
        <div class="empty-cart">
          <h3>Your cart is empty</h3>
          <a href="events.html" class="btn btn-primary">Browse Events</a>
        </div>
      `;
      btnCheckout.disabled = true;
      document.getElementById('summary-subtotal').textContent = 'Rs. 0';
      document.getElementById('summary-total').textContent = 'Rs. 0';
      return;
    }

    btnCheckout.disabled = false;
    let html = '';
    let totalCost = 0;

    userCart.forEach(item => {
      const event = allEvents.find(e => e.id === item.eventId);
      if (event) {
        const itemTotal = event.price * item.quantity;
        totalCost += itemTotal;

        html += `
          <div class="cart-item">
            <img src="${event.image}" alt="${event.title}" class="cart-img" style="object-fit: cover;">
            <div class="cart-details">
              <span class="badge">${event.category}</span>
              <h3 class="cart-title">${event.title}</h3>
              <p class="cart-meta">
                📍 ${event.location} | 📅 ${event.date}
              </p>
              
              <div class="cart-actions">
                <div class="qty-control">
                  <label>Qty:</label>
                  <input type="number" min="1" max="${event.availableSeats}" value="${item.quantity}" class="form-control qty-input" onchange="updateQty('${item.id}', this.value, ${event.availableSeats})">
                </div>
                <span class="text-primary price-tag">Rs. ${itemTotal}</span>
                <button class="btn btn-outline btn-danger-action" onclick="removeCartItem('${item.id}')">Remove</button>
              </div>
            </div>
          </div>
        `;
      }
    });

    container.innerHTML = html;
    document.getElementById('summary-subtotal').textContent = `Rs. ${totalCost}`;
    document.getElementById('summary-total').textContent = `Rs. ${totalCost}`;
  }

  window.updateQty = function(cartId, newQty, maxSeats) {
    let allCart = JSON.parse(localStorage.getItem('cart')) || [];
    const idx = allCart.findIndex(c => c.id === cartId);
    if (idx !== -1) {
      let q = parseInt(newQty);
      if (q < 1) q = 1;
      if (q > maxSeats) {
        alert(`Only ${maxSeats} seats available for this event.`);
        q = maxSeats;
      }
      allCart[idx].quantity = q;
      localStorage.setItem('cart', JSON.stringify(allCart));
      renderCart();
      if(typeof updateNavbar === 'function') updateNavbar();
    }
  };

  window.removeCartItem = function(cartId) {
    let allCart = JSON.parse(localStorage.getItem('cart')) || [];
    allCart = allCart.filter(c => c.id !== cartId);
    localStorage.setItem('cart', JSON.stringify(allCart));
    renderCart();
    if(typeof updateNavbar === 'function') updateNavbar();
  };

  const checkoutModal = document.getElementById('checkout-modal');
  const checkoutForm = document.getElementById('checkout-form');

  btnCheckout.addEventListener('click', () => {
    document.getElementById('chk-name').value = currentUser.name;
    document.getElementById('chk-email').value = currentUser.email;
    checkoutModal.classList.add('active');
  });

  document.getElementById('btn-cancel-checkout').addEventListener('click', () => {
    checkoutModal.classList.remove('active');
  });

  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const phone = document.getElementById('chk-phone').value;
    const address = document.getElementById('chk-address').value;
    const city = document.getElementById('chk-city').value;
    const zip = document.getElementById('chk-zip').value;
    const payment = document.getElementById('chk-payment').value;
    const notes = document.getElementById('chk-notes').value;

    let allEvents = JSON.parse(localStorage.getItem('events')) || [];
    let bookings = JSON.parse(localStorage.getItem('bookings')) || [];

    for (let item of userCart) {
      const eventIndex = allEvents.findIndex(e => e.id === item.eventId);
      if (eventIndex !== -1) {
        if (allEvents[eventIndex].availableSeats < item.quantity) {
          alert(`Error: Not enough seats left for ${allEvents[eventIndex].title}`);
          return;
        }

        allEvents[eventIndex].availableSeats -= item.quantity;

        bookings.push({
          id: 'BKG-' + Date.now() + Math.floor(Math.random()*1000),
          eventId: item.eventId,
          userEmail: currentUser.email,
          quantity: item.quantity,
          phone: phone,
          address: address,
          city: city,
          zip: zip,
          payment: payment,
          notes: notes,
          bookedAt: new Date().toISOString()
        });
      }
    }

    localStorage.setItem('events', JSON.stringify(allEvents));
    localStorage.setItem('bookings', JSON.stringify(bookings));

    let allCart = JSON.parse(localStorage.getItem('cart')) || [];
    allCart = allCart.filter(c => c.userEmail !== currentUser.email);
    localStorage.setItem('cart', JSON.stringify(allCart));

    if(typeof updateNavbar === 'function') updateNavbar();

    alert('Checkout successful! Your tickets have been booked.');
    window.location.href = 'bookings.html';
  });

  renderCart();
});
