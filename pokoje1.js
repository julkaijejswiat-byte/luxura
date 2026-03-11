// Sample room data - Premium Hotel Rooms
const rooms = [
  {
    id: 1,
    name: "Royal Suite",
    view: "Sea",
    price: 450,
    stars: 5,
    capacity: 2,
    amenities: ["AC", "WiFi", "Spa", "Ocean View", "Balcony"],
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Cdefs%3E%3ClinearGradient id='grad1' x1='0%25' y1='0%25' x1='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%231a1f3a;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23001a4d;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23grad1)'/%3E%3Ccircle cx='350' cy='80' r='40' fill='rgba(212,175,55,0.3)'/%3E%3Crect x='20' y='20' width='360' height='260' fill='none' stroke='rgba(212,175,55,0.2)' stroke-width='2'/%3E%3Ctext x='200' y='150' font-size='24' fill='rgba(212,175,55,0.6)' text-anchor='middle' font-family='serif'%3ESEABREEZEVIEW%3C/text%3E%3C/svg%3E",
    luxury: true
  },
  {
    id: 2,
    name: "Mountain Retreat",
    view: "Mountain",
    price: 380,
    stars: 5,
    capacity: 4,
    amenities: ["AC", "WiFi", "Fireplace", "Mountain View", "Terrace"],
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Cdefs%3E%3ClinearGradient id='grad2' x1='0%25' y1='0%25' x1='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23264d33;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23052d2b;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23grad2)'/%3E%3Cpolygon points='200,40 380,200 20,200' fill='rgba(212,175,55,0.3)'/%3E%3Crect x='20' y='20' width='360' height='260' fill='none' stroke='rgba(212,175,55,0.2)' stroke-width='2'/%3E%3Ctext x='200' y='150' font-size='20' fill='rgba(212,175,55,0.6)' text-anchor='middle' font-family='serif'%3EMOUNTAINPEAK%3C/text%3E%3C/svg%3E",
    luxury: true
  },
  {
    id: 3,
    name: "Urban Elegance",
    view: "City",
    price: 320,
    stars: 4,
    capacity: 2,
    amenities: ["AC", "WiFi", "City View", "Modern Design", "Mini Bar"],
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Cdefs%3E%3ClinearGradient id='grad3' x1='0%25' y1='0%25' x1='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23333333;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23000000;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23grad3)'/%3E%3Crect x='40' y='80' width='40' height='80' fill='rgba(212,175,55,0.4)'/%3E%3Crect x='100' y='60' width='40' height='100' fill='rgba(212,175,55,0.4)'/%3E%3Crect x='160' y='100' width='40' height='60' fill='rgba(212,175,55,0.4)'/%3E%3Crect x='220' y='50' width='40' height='110' fill='rgba(212,175,55,0.4)'/%3E%3Crect x='280' y='90' width='40' height='70' fill='rgba(212,175,55,0.4)'/%3E%3Crect x='20' y='20' width='360' height='260' fill='none' stroke='rgba(212,175,55,0.2)' stroke-width='2'/%3E%3C/svg%3E",
    luxury: true
  },
  {
    id: 4,
    name: "Garden Paradise",
    view: "Garden",
    price: 280,
    stars: 4,
    capacity: 3,
    amenities: ["AC", "WiFi", "Garden View", "Patio", "Hot Tub"],
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Cdefs%3E%3ClinearGradient id='grad4' x1='0%25' y1='0%25' x1='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%231b5e20;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23003300;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23grad4)'/%3E%3Ccircle cx='100' cy='120' r='35' fill='rgba(212,175,55,0.4)'/%3E%3Ccircle cx='250' cy='150' r='40' fill='rgba(212,175,55,0.4)'/%3E%3Ccircle cx='180' cy='80' r='30' fill='rgba(212,175,55,0.3)'/%3E%3Crect x='20' y='20' width='360' height='260' fill='none' stroke='rgba(212,175,55,0.2)' stroke-width='2'/%3E%3C/svg%3E",
    luxury: true
  },
  {
    id: 5,
    name: "Deluxe Twin",
    view: "Sea",
    price: 250,
    stars: 4,
    capacity: 2,
    amenities: ["AC", "WiFi", "Sea View", "Separate Beds", "Safe"],
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Cdefs%3E%3ClinearGradient id='grad5' x1='0%25' y1='0%25' x1='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%231a1f3a;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23001a4d;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23grad5)'/%3E%3Crect x='50' y='80' width='130' height='120' fill='rgba(212,175,55,0.3)'/%3E%3Crect x='220' y='80' width='130' height='120' fill='rgba(212,175,55,0.3)'/%3E%3Crect x='20' y='20' width='360' height='260' fill='none' stroke='rgba(212,175,55,0.2)' stroke-width='2'/%3E%3C/svg%3E",
    luxury: true
  },
  {
    id: 6,
    name: "Executive Premier",
    view: "City",
    price: 420,
    stars: 5,
    capacity: 4,
    amenities: ["AC", "WiFi", "City View", "Boardroom", "Business Lounge"],
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Cdefs%3E%3ClinearGradient id='grad6' x1='0%25' y1='0%25' x1='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23333333;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23000000;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23grad6)'/%3E%3Crect x='60' y='60' width='280' height='180' fill='rgba(212,175,55,0.2)' stroke='rgba(212,175,55,0.4)' stroke-width='3'/%3E%3Ccircle cx='200' cy='150' r='20' fill='rgba(212,175,55,0.5)'/%3E%3Crect x='20' y='20' width='360' height='260' fill='none' stroke='rgba(212,175,55,0.2)' stroke-width='2'/%3E%3C/svg%3E",
    luxury: true
  },
  {
    id: 7,
    name: "Zenith Penthouse",
    view: "City",
    price: 550,
    stars: 5,
    capacity: 5,
    amenities: [
      "AC",
      "WiFi",
      "Panoramic City View",
      "Private Pool",
      "Concierge"
    ],
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Cdefs%3E%3ClinearGradient id='grad7' x1='0%25' y1='0%25' x1='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23444444;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23111111;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23grad7)'/%3E%3Cpolygon points='200,50 350,150 350,250 50,250 50,150' fill='rgba(212,175,55,0.25)'/%3E%3Crect x='20' y='20' width='360' height='260' fill='none' stroke='rgba(212,175,55,0.2)' stroke-width='2'/%3E%3C/svg%3E",
    luxury: true
  },
  {
    id: 8,
    name: "Oceanview Terrace",
    view: "Sea",
    price: 390,
    stars: 5,
    capacity: 3,
    amenities: ["AC", "WiFi", "Ocean View", "Infinity Pool", "Jacuzzi"],
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Cdefs%3E%3ClinearGradient id='grad8' x1='0%25' y1='0%25' x1='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%230066cc;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23003366;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23grad8)'/%3E%3Cpath d='M 0 200 Q 100 180 200 200 T 400 200 L 400 300 L 0 300' fill='rgba(212,175,55,0.3)'/%3E%3Crect x='20' y='20' width='360' height='260' fill='none' stroke='rgba(212,175,55,0.2)' stroke-width='2'/%3E%3C/svg%3E",
    luxury: true
  }
];

let currentBooking = null;
let selectedServices = {};

// 3D Animation Canvas
class Canvas3D {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext("2d");
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.particles = [];
    this.time = 0;
    this.init();
    this.animate();
    window.addEventListener("resize", () => this.onWindowResize());
  }

  init() {
    for (let i = 0; i < 30; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        z: Math.random() * 100,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.5 + 0.2
      });
    }
  }

  animate = () => {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.time += 0.01;

    this.particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.z += 0.5;

      if (p.x < 0 || p.x > this.canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > this.canvas.height) p.vy *= -1;
      if (p.z > 100) {
        p.z = 0;
        p.x = Math.random() * this.canvas.width;
        p.y = Math.random() * this.canvas.height;
      }

      const scale = p.z / 100;
      const size = p.size * scale;
      const opacity = p.opacity * (1 - scale);

      this.ctx.fillStyle = `rgba(212, 175, 55, ${opacity})`;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
      this.ctx.fill();
    });

    requestAnimationFrame(this.animate);
  };

  onWindowResize = () => {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  };
}

// Initialize 3D canvas
const canvas3d = new Canvas3D("canvas3d");

// Initialize particles
function createParticles() {
  const container = document.getElementById("particles");
  for (let i = 0; i < 50; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration = Math.random() * 3 + 4 + "s";
    particle.style.animationDelay = Math.random() * 2 + "s";
    container.appendChild(particle);
  }
}

// Render rooms
function renderRooms(roomsToRender = rooms) {
  const grid = document.getElementById("rooms-grid");
  grid.innerHTML = roomsToRender
    .map(
      (room) => `
<div class="room-card">
<div class="room-image-wrapper">
<img src="${room.image}" alt="${room.name}" class="room-image">
<div class="room-badge">LUXURY ${room.stars}⭐</div>
</div>
<div class="room-details">
<h3 class="room-title">${room.name}${
        room.luxury ? '<span class="luxury-badge">Premium</span>' : ""
      }</h3>
<p class="room-view">${room.view} View</p>

<div class="room-stars">
${[...Array(room.stars)].map(() => '<span class="star">★</span>').join("")}
</div>

<div class="room-info">
<div class="info-item">
<span class="info-icon">👥</span>
<span>${room.capacity} ${room.capacity === 1 ? "Guest" : "Guests"}</span>
</div>
<div class="info-item">
<span class="info-icon">👁️</span>
<span>${room.view}</span>
</div>
</div>

<div class="room-price">
<div>
<div class="price-tag">
$${room.price}<span class="currency">/night</span>
</div>
</div>
<button class="book-btn" onclick="openBookingModal(${room.id})">BOOK</button>
</div>
</div>
</div>
`
    )
    .join("");
}

// Filter rooms
function filterRooms() {
  const checkIn = document.getElementById("check-in").value;
  const checkOut = document.getElementById("check-out").value;
  const guests = document.getElementById("guests").value;
  const view = document.getElementById("view-filter").value;
  const price = document.getElementById("price-filter").value;

  let filtered = rooms;

  if (guests) {
    filtered = filtered.filter((r) => r.capacity >= parseInt(guests));
  }

  if (view) {
    filtered = filtered.filter((r) => r.view === view);
  }

  if (price) {
    filtered = filtered.filter((r) => r.price <= parseInt(price));
  }

  if (!filtered.length) {
    const grid = document.getElementById("rooms-grid");
    grid.innerHTML =
      '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #D4AF37;">No rooms match your criteria</p>';
    return;
  }

  renderRooms(filtered);
}

// Open booking modal
function openBookingModal(roomId) {
  currentBooking = rooms.find((r) => r.id === roomId);
  selectedServices = {};
  const checkIn = document.getElementById("check-in").value;
  const checkOut = document.getElementById("check-out").value;

  document.getElementById("modal-room-title").textContent = currentBooking.name;

  let summary = `
<div class="summary-row">
<span>Room:</span>
<span>${currentBooking.name}</span>
</div>
<div class="summary-row">
<span>View:</span>
<span>${currentBooking.view}</span>
</div>
<div class="summary-row">
<span>Capacity:</span>
<span>${currentBooking.capacity} Guests</span>
</div>
`;

  if (checkIn && checkOut) {
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    const nights = Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24));
    const total = nights * currentBooking.price;

    summary += `
<div class="summary-row">
<span>Check-in:</span>
<span>${checkIn}</span>
</div>
<div class="summary-row">
<span>Check-out:</span>
<span>${checkOut}</span>
</div>
<div class="summary-row">
<span>Nights:</span>
<span>${nights}</span>
</div>
<div class="summary-row">
<span>$${currentBooking.price} × ${nights} nights</span>
<span>$${total}</span>
</div>
`;
  } else {
    summary += `
<div class="summary-row">
<span>Price per night:</span>
<span>$${currentBooking.price}</span>
</div>
`;
  }

  document.getElementById("booking-summary").innerHTML = summary;

  // Add event listeners to service checkboxes
  setTimeout(() => {
    const checkboxes = document.querySelectorAll(".service-checkbox");
    checkboxes.forEach((checkbox) => {
      checkbox.addEventListener("change", calculateTotal);
    });
    document
      .getElementById("kids-count")
      .addEventListener("change", calculateTotal);
  }, 100);

  document.getElementById("bookingModal").classList.add("show");
}

// Calculate total price with services
function calculateTotal() {
  const checkIn = document.getElementById("check-in").value;
  const checkOut = document.getElementById("check-out").value;
  let roomTotal = currentBooking.price;

  if (checkIn && checkOut) {
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    const nights = Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24));
    roomTotal *= nights;
  }

  let servicesTotal = 0;
  const checkboxes = document.querySelectorAll(".service-checkbox:checked");
  const nights =
    checkIn && checkOut
      ? Math.ceil(
          (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)
        )
      : 1;

  checkboxes.forEach((checkbox) => {
    const price = parseInt(checkbox.dataset.price);
    const service = checkbox.dataset.service;

    // Kids services multiply by number of nights
    if (checkbox.closest("#kids-services")) {
      servicesTotal += price * nights;
    } else {
      servicesTotal += price * nights;
    }
  });

  const total = roomTotal + servicesTotal;
  document.getElementById("total-price").textContent = `$${total}`;
}

// Close modal
function closeModal() {
  document.getElementById("bookingModal").classList.remove("show");
  document.getElementById("successMessage").style.display = "none";
}

// Submit booking
function submitBooking(e) {
  e.preventDefault();

  const name = document.getElementById("guest-name").value;
  const email = document.getElementById("guest-email").value;
  const phone = document.getElementById("guest-phone").value;
  const kidsCount = document.getElementById("kids-count").value;

  const selectedServicesArray = [];
  document.querySelectorAll(".service-checkbox:checked").forEach((checkbox) => {
    selectedServicesArray.push(checkbox.dataset.service);
  });

  // Show success message
  document.getElementById("successMessage").style.display = "block";

  // Clear form
  setTimeout(() => {
    document.getElementById("guest-name").value = "";
    document.getElementById("guest-email").value = "";
    document.getElementById("guest-phone").value = "";
    document
      .querySelectorAll(".service-checkbox")
      .forEach((cb) => (cb.checked = false));
  }, 500);

  // Log booking
  console.log("Booking confirmed:", {
    room: currentBooking.name,
    guest: name,
    email: email,
    phone: phone,
    kids: kidsCount,
    services: selectedServicesArray,
    totalPrice: document.getElementById("total-price").textContent
  });

  setTimeout(() => {
    closeModal();
  }, 2000);
}

// Modal close on background click
window.onclick = function (event) {
  const modal = document.getElementById("bookingModal");
  if (event.target === modal) {
    closeModal();
  }
};

// Set minimum dates
const today = new Date().toISOString().split("T")[0];
document.getElementById("check-in").min = today;
document.getElementById("check-out").min = today;

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  createParticles();
  renderRooms();
});
