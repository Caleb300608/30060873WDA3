const houses = {
    // This what Users see when View details is clicked
  house1: { 
    agent: "Mr. Daniel",
    rooms: 4,
    toilets: 3,
    price: 700000,
    location: "Lekki Phase 1",
    type: "Duplex"
  },

  house2: { 
    agent: "Mrs. Sarah",
    rooms: 3,
    toilets: 2,
    price: 1000000,
    location: "Parkview Estate",
    type: "Duplex"
  },

  house3: { 
    agent: "Mr. Mike",
    rooms: 4,
    toilets: 3,
    price: 1500000,
    location: "Westminister London",
    type: "Duplex"
  },

  house4: { 
    agent: "Mrs. Grace",
    rooms: 5,
    toilets: 4,
    price: 5000000,
    location: "Eko Atlantic",
    type: "Bungalow"
  },

  house5: { 
    agent: "Mr. John",
    rooms: 7,
    toilets: 5,
    price: 6000000,
    location: "Clinton Road",
    type: "Bungalow"
  },

  house6: { 
    agent: "Mrs. Jane",
    rooms: 7,
    toilets: 6,
    price: 10000000,
    location: "South Africa",
    type: "Bungalow"
  },

  house7: { 
    agent: "Mr. Paul",
    rooms: 5,
    toilets: 4,
    price: 3000000,
    location: "Victoria Island",
    type: "Duplex"
  },

  house8: { 
    agent: "Mrs. Linda",
    rooms: 6,
    toilets: 5,
    price: 4000000,
    location: "Switzerland",
    type: "Bungalow"
  },

  house9: { 
    agent: "Mr. Alex",
    rooms: 4,
    toilets: 3,
    price: 8000000,
    location: "Chelsea South London",
    type: "Duplex"
  },

  house10: { 
    agent: "Mrs. Ruth",
    rooms: 4,
    toilets: 3,
    price: 900000,
    location: "Manchester",
    type: "Bungalow"
  },

  house11: { 
    agent: "Mr. Daniel",
    rooms: 6,
    toilets: 4,
    price: 11000000,
    location: "Ibeju Lekki",
    type: "Apartment"
  },

  house12: { 
    agent: "Mrs. Sarah",
    rooms: 6,
    toilets: 4,
    price: 500000,
    location: "Croydon",
    type: "Apartment"
  },

  house13: { 
    agent: "Mr. Mike",
    rooms: 5,
    toilets: 4,
    price: 30000000,
    location: "Buckingham Palace Rd",
    type: "Mansion"
  },

  house14: { 
    agent: "Mrs. Grace",
    rooms: 3,
    toilets: 2,
    price: 1000000,
    location: "Parkview Estate",
    type: "Apartment"
  },

  house15: { 
    agent: "Mr. John",
    rooms: 6,
    toilets: 4,
    price: 800000,
    location: "Eti-Osa",
    type: "Bungalow"
  }
};


const buttons = document.querySelectorAll(".card-btn");

buttons.forEach((btn, index) => {
  // This goes through each houses like a loop
  const cardId = "house" + (index + 1);
  
// This means when the button is clicked it runs the function
  btn.addEventListener("click", () => {
    showDetails(cardId);
  });
});

function showDetails(cardId) {
  const card = document.getElementById(cardId);
  if (!card) return;

  const image = card.querySelector(".card-img").src;
  const title = card.querySelector(".card-title").textContent;
  const price = card.querySelector(".card-price").textContent;
  const location = card.querySelector(".card-location").textContent;

  const agent = houses[cardId].agent;
  const rooms = houses[cardId].rooms;
  const toilets = houses[cardId].toilets;

  const modal = document.getElementById("details-panel");
  const content = modal.querySelector(".modal-content");

  content.innerHTML = `
    <span class="close-btn">&times;</span>
    <h2>${title} in ${location}</h2>
    <img src="${image}" width="100%" style="border-radius:8px;margin:10px 0;">
    <p><strong>Price:</strong> ${price}</p>
    <p><strong>Beds:</strong> ${rooms} | <strong>Baths:</strong> ${toilets}</p>
    <p><strong>Agent:</strong> ${agent} <br> +234 801 234 5678</p>
    <button class="contact-btn">Contact Agent</button>
    <button class="favorite-btn">Add to Favorites</button>
  `;

//CSS styling
  modal.style.display = "flex";

  // Add close event
  modal.querySelector(".close-btn").onclick = () => {
    modal.style.display = "none";
  };
}

//  click outside (The x sign) closes it
window.onclick = function(event) {
  const modal = document.getElementById("details-panel");
  if (event.target === modal) {
    modal.style.display = "none";
  }
};

document.getElementById("searchForm").addEventListener("submit", function(e) {
  e.preventDefault(); //stops the page from reloading when the search button is clicked
// Finds the form with the ID searchForm
// listens for when the user presses Search
// When the form is submitted, it runs the function

  const locationInput = document.getElementById("searchLocation").value.toLowerCase();
  const priceInput = document.getElementById("searchPrice").value;
  const typeInput = document.getElementById("searchType").value;

  let results = [];
//This empty array will store every house that matches the filters

  // Loop through houses
  for (let id in houses) {
    const house = houses[id];

    const matchesLocation =
      locationInput === "" ||
      house.location.toLowerCase().includes(locationInput);

    const matchesPrice =
      priceInput === "" ||
      house.price <= Number(priceInput);

    const matchesType =
      typeInput === "" ||
      house.type === typeInput;

    if (matchesLocation && matchesPrice && matchesType) {
      results.push(id);
    }
  }

  renderFilteredHouses(results);
});


function renderFilteredHouses(results) {
  const cards = document.querySelectorAll(".card");

  // Hide all
  cards.forEach(c => c.style.display = "none");

  if (results.length === 0) {
    document.getElementById("details-panel").innerHTML = 
      `<p style="padding:20px;font-size:20px;">No results found</p>`;
    return;
  }

  // Shows only matching houses
  results.forEach(id => {
    const card = document.getElementById(id);
    if (card) card.style.display = "block";
  });
}
