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

  document.getElementById('event-header').style.backgroundImage = `url('${event.image}')`;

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
      </div>
    </div>
  `;

  const bookingSection = document.getElementById('booking-section');
  
  const userStr = sessionStorage.getItem('loggedInUser');
  let currentUser = userStr ? JSON.parse(userStr) : null;

  function renderAddToCartButton() {
    if (!currentUser) {
      bookingSection.innerHTML = `
        <div class="alert-warning">Please login to add to cart.</div>
        <a href="login.html" class="btn btn-primary btn-block">Login</a>
      `;
      return;
    }

    if (currentUser.role === 'admin') {
      bookingSection.innerHTML = `
        <div class="alert-success">Admins cannot book tickets.</div>
      `;
      return;
    }

    if (event.availableSeats <= 0) {
      bookingSection.innerHTML = `
        <button class="btn btn-disabled btn-block" disabled>Sold Out</button>
      `;
      return;
    }

    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const inCartItem = cart.find(c => c.eventId === event.id && c.userEmail === currentUser.email);
    
    let infoHtml = '';
    if (inCartItem) {
      infoHtml = `<p style="font-size: 14px; margin-bottom: 10px; color: var(--primary-color);">You currently have ${inCartItem.quantity} ticket(s) in your cart.</p>`;
    }

    bookingSection.innerHTML = `
      ${infoHtml}
      <div style="display: flex; gap: 10px; margin-bottom: 15px; align-items: center;">
        <label for="qty" style="font-weight: bold;">Quantity:</label>
        <input type="number" id="qty" value="1" min="1" max="${event.availableSeats}" class="form-control" style="width: 80px; text-align: center;">
      </div>
      <button id="add-cart-btn" class="btn btn-primary btn-block">Add to Cart 🛒</button>
    `;

    document.getElementById('add-cart-btn').addEventListener('click', handleAddToCart);
  }

  function handleAddToCart() {
    const qty = parseInt(document.getElementById('qty').value);
    if (isNaN(qty) || qty < 1) {
      alert("Please enter a valid quantity.");
      return;
    }

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartIndex = cart.findIndex(c => c.eventId === event.id && c.userEmail === currentUser.email);
    
    let currentCartQty = cartIndex !== -1 ? parseInt(cart[cartIndex].quantity) : 0;

    if (currentCartQty + qty > event.availableSeats) {
      alert(`Cannot add ${qty} tickets. You already have ${currentCartQty} in your cart, and only ${event.availableSeats} are available total.`);
      return;
    }

    if (cartIndex !== -1) {
      cart[cartIndex].quantity += qty;
    } else {
      cart.push({
        id: 'CRT-' + Date.now(),
        eventId: event.id,
        userEmail: currentUser.email,
        quantity: qty,
        addedAt: new Date().toISOString()
      });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${qty} ticket(s) for ${event.title} added to your cart!`);
    
    if (typeof updateNavbar === 'function') {
      updateNavbar();
    }
    
    renderAddToCartButton();
  }

  renderAddToCartButton();
});
