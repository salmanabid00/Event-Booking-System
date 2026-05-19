document.addEventListener('DOMContentLoaded', () => {
  const eventsGrid = document.getElementById('events-grid');
  const searchInput = document.getElementById('search-input');
  const categoryFilter = document.getElementById('category-filter');
  const sortSelect = document.getElementById('sort-select');

  
  let allEvents = [];
  const eventsStr = localStorage.getItem('events');
  if (eventsStr) {
    allEvents = JSON.parse(eventsStr);
  }

  
  function renderEvents(eventsToRender) {
    if (!eventsGrid) return;
    
    if (eventsToRender.length === 0) {
      eventsGrid.innerHTML = '<p class="text-center no-events-msg">No events found matching your criteria.</p>';
      return;
    }

    let html = '';
    eventsToRender.forEach(event => {
      html += `
        <div class="card">
          <img src="${event.image}" alt="${event.title}" class="card-img">
          <div class="card-body">
            <span class="badge">${event.category}</span>
            <h3 class="card-title">${event.title}</h3>
            <p class="card-text">${event.description.substring(0, 80)}...</p>
            <p class="event-meta">
              <strong>📍 ${event.location}</strong> | 📅 ${event.date}
            </p>
            <div class="card-footer-flex">
              <span class="text-primary price-tag">Rs. ${event.price}</span>
              <a href="event-detail.html?id=${event.id}" class="btn btn-primary btn-sm">View Details</a>
            </div>
          </div>
        </div>
      `;
    });
    eventsGrid.innerHTML = html;
  }

 
  function applyFilters() {
    let filtered = [...allEvents];
    
    const searchTerm = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    const sortBy = sortSelect.value;

    
    if (searchTerm) {
      filtered = filtered.filter(e => 
        e.title.toLowerCase().includes(searchTerm) || 
        e.location.toLowerCase().includes(searchTerm)
      );
    }

  

    if (category) {
      filtered = filtered.filter(e => e.category === category);
    }

    
    filtered.sort((a, b) => {
      
      if (sortBy === 'date-asc') {
        return new Date(a.date) - new Date(b.date);
      } else if (sortBy === 'date-desc') {
        return new Date(b.date) - new Date(a.date);
      } else if (sortBy === 'price-asc') {
        return a.price - b.price;
      } else if (sortBy === 'price-desc') {
        return b.price - a.price;
      }
      return 0;
    });

    renderEvents(filtered);
  }

  
  if (searchInput && categoryFilter && sortSelect) {
    searchInput.addEventListener('input', applyFilters);
    categoryFilter.addEventListener('change', applyFilters);
    sortSelect.addEventListener('change', applyFilters);
    
    
    applyFilters();
  }
});
