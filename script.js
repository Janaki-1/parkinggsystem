document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.querySelector('.hero input');
  const searchButton = document.querySelector('.hero button');
  const searchResults = document.getElementById('searchResultsContainer');
  const relatedSearches = document.getElementById('relatedSearchesContainer');

  const parkingData = [
    { location: "Alappuzha Bus Stand", name: "Alappuzha Bus Stand Parking", slots: 150, available: 45, img: "https://via.placeholder.com/400x200?text=Parking" },
    { location: "City Mall", name: "City Mall Parking", slots: 300, available: 112, img: "https://via.placeholder.com/400x200?text=Parking" },
    { location: "Beach Road", name: "Beach Road Parking", slots: 80, available: 12, img: "https://via.placeholder.com/400x200?text=Parking" }
  ];

  searchButton.addEventListener('click', () => {
    const query = searchInput.value.trim().toLowerCase();
    searchResults.innerHTML = '';
    relatedSearches.innerHTML = '';

    if (!query) {
      searchResults.innerHTML = '<p>Please enter a location to search.</p>';
      return;
    }

    const results = parkingData.filter(p => p.location.toLowerCase().includes(query));

    if (results.length > 0) {
      results.forEach(p => {
        const card = document.createElement('div');
        card.className = 'card p-3 shadow mb-3';
        card.innerHTML = `
          <img src="${p.img}" class="card-img-top" alt="${p.name}">
          <div class="card-body">
            <h5 class="card-title">${p.name}</h5>
            <p class="card-text">Total Slots: ${p.slots} • Available: <span class="text-success">${p.available}</span></p>
            <button class="btn btn-primary">Book Now</button>
          </div>
        `;
        searchResults.appendChild(card);
      });

      const related = parkingData
        .filter(p => p.location.toLowerCase() !== query && p.location.toLowerCase().includes(query.split(' ')[0]))
        .map(p => p.location);

      if (related.length > 0) {
        relatedSearches.innerHTML = '<strong>Related searches:</strong> ' + related.join(', ');
      }
    } else {
      searchResults.innerHTML = '<p>No parking slots found for this location.</p>';
    }
  });
});