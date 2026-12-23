const packages = [
  {
    id: 1,
    destination: "Goa, India",
    title: "North & South Goa Beach Retreat",
    category: "Beach & Resort",
    duration: "4 Days / 3 Nights",
    price: 12500,
    emoji: "🏖️",
    summary: "Beachfront resort stay, water sports pass, sunset Mandovi cruise, and Old Goa tour.",
    includes: "3 Nights Beach Resort, Daily Breakfast, Sunset Cruise & Airport Transfers"
  },
  {
    id: 2,
    destination: "Munnar & Alleppey, Kerala",
    title: "Kerala Backwaters & Tea Hills",
    category: "Nature & Hill",
    duration: "5 Days / 4 Nights",
    price: 18500,
    emoji: "🌴",
    summary: "Misty tea plantation resorts in Munnar paired with a private Alleppey houseboat stay.",
    includes: "3 Nights Hill Resort, 1 Night Houseboat, All Meals & Private AC Cab"
  },
  {
    id: 3,
    destination: "Manali & Kasol, Himachal",
    title: "Himalayan Snow & Valley Escape",
    category: "Nature & Hill",
    duration: "5 Days / 4 Nights",
    price: 16000,
    emoji: "🏔️",
    summary: "Solang Valley adventure activities, Atal Tunnel drive, and riverside mountain cottages.",
    includes: "Volvo Transfers from Delhi, 4 Nights Cottage, Breakfast & Dinner, Local Sightseeing"
  },
  {
    id: 4,
    destination: "Jaipur & Udaipur, Rajasthan",
    title: "Royal Palaces & Lakes Heritage Tour",
    category: "Cultural",
    duration: "5 Days / 4 Nights",
    price: 21000,
    emoji: "🏰",
    summary: "Explore Amber Fort, Hawa Mahal, City Palace, and enjoy a Lake Pichola boat ride.",
    includes: "4 Nights Heritage Hotel, Daily Breakfast, Lake Pichola Boat Ride & Guided Tours"
  },
  {
    id: 5,
    destination: "Port Blair & Havelock, Andaman",
    title: "Andaman Coral Island Getaway",
    category: "Beach & Resort",
    duration: "5 Days / 4 Nights",
    price: 32000,
    emoji: "🏝️",
    summary: "Radhanagar Beach sunset, Elephanta Island snorkeling, and private ferry transfers.",
    includes: "4 Nights Island Resort, Breakfast, High-Speed Ferry Tickets & Snorkeling Session"
  },
  {
    id: 6,
    destination: "Mumbai & Lonavala, Maharashtra",
    title: "Mumbai City Lights & Hill Weekend",
    category: "City Break",
    duration: "3 Days / 2 Nights",
    price: 11000,
    emoji: "🏙️",
    summary: "Marine Drive evening walk, Gateway of India tour, and misty Lonavala viewpoint trip.",
    includes: "2 Nights Hotel Stay, Daily Breakfast, City Sightseeing & Lonavala Day Cab"
  }
];


const packagesGrid = document.getElementById("packages-grid");
const noPackagesMsg = document.getElementById("no-packages-msg");
const searchInput = document.getElementById("search-dest");
const categoryFilter = document.getElementById("category-filter");
const maxPriceFilter = document.getElementById("max-price-filter");

const bookingModal = document.getElementById("booking-modal");
const closeBookingBtn = document.getElementById("close-booking-btn");
const bookForm = document.getElementById("book-form");
const travelDateInput = document.getElementById("travel-date");
const ticketQtyInput = document.getElementById("ticket-qty");
const liveTotalEl = document.getElementById("live-total-price");

const ticketModal = document.getElementById("ticket-modal");
const closeTicketBtn = document.getElementById("close-ticket-btn");

const resTbody = document.getElementById("res-tbody");
const resWrapper = document.getElementById("res-table-wrapper");
const noResMsg = document.getElementById("no-res-msg");
const resCountEl = document.getElementById("res-count");

let reservations = JSON.parse(localStorage.getItem("travel_reservations")) || [];
let activePackage = null;

// Set minimum departure date to today
const today = new Date().toISOString().split("T")[0];
travelDateInput.min = today;
travelDateInput.value = today;

function formatInr(amount) {
  return Number(amount).toFixed(3) + " INR";
}

function renderPackages() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const maxPrice = maxPriceFilter.value;

  packagesGrid.innerHTML = "";
  let count = 0;

  for (let i = 0; i < packages.length; i++) {
    const pkg = packages[i];

    const matchesSearch =
      query === "" ||
      pkg.destination.toLowerCase().includes(query) ||
      pkg.title.toLowerCase().includes(query);

    const matchesCategory = category === "All" || pkg.category === category;
    const matchesPrice = maxPrice === "All" || pkg.price <= Number(maxPrice);

    if (!matchesSearch || !matchesCategory || !matchesPrice) {
      continue;
    }
    count++;
    const card = document.createElement("div");
    card.className = "pkg-card";
    card.innerHTML = `
      <div class="pkg-banner">
        <span class="pkg-emoji">${pkg.emoji}</span>
        <span class="badge">${pkg.category}</span>
      </div>
      <div class="pkg-body">
        <div>
          <h3>${pkg.title}</h3>
          <p class="pkg-route">${pkg.destination} • ${pkg.duration}</p>
          <p class="pkg-summary">${pkg.summary}</p>
        </div>
        <div class="pkg-footer">
          <div class="price-tag">
            <strong>${formatInr(pkg.price)}</strong>
            <span>per person</span>
          </div>
          <button type="button" class="btn-primary">View & Book</button>
        </div>
      </div>
    `;

    card.querySelector("button").addEventListener("click", function () {
      openBookingModal(pkg);
    });

    packagesGrid.appendChild(card);
  }

  if (count === 0) {
    noPackagesMsg.classList.remove("hidden");
  } else {
    noPackagesMsg.classList.add("hidden");
  }
}

function updateLiveTotal() {
  if (!activePackage) return;
  const qty = Math.max(1, Number(ticketQtyInput.value) || 1);
  liveTotalEl.textContent = formatInr(activePackage.price * qty);
}

function openBookingModal(pkg) {
  activePackage = pkg;
  document.getElementById("pkg-badge").textContent = pkg.category;
  document.getElementById("pkg-title").textContent = pkg.title;
  document.getElementById("pkg-route").textContent = pkg.destination;
  document.getElementById("pkg-duration").textContent = pkg.duration;
  document.getElementById("pkg-price").textContent = formatInr(pkg.price);
  document.getElementById("pkg-desc").textContent = pkg.summary;
  document.getElementById("pkg-includes").textContent = pkg.includes;

  ticketQtyInput.value = 1;
  travelDateInput.value = today;
  updateLiveTotal();
  bookingModal.classList.remove("hidden");
}

function closeBookingModal() {
  bookingModal.classList.add("hidden");
  bookForm.reset();
  activePackage = null;
}

function showTicketDetails(booking) {
  document.getElementById("ticket-details-body").innerHTML = `
    <div class="ticket-header">
      <span class="badge">Confirmed E-Ticket</span>
      <h2>${booking.packageTitle}</h2>
      <p class="modal-sub">Booking ID: ${booking.bookingId}</p>
    </div>
    <div class="ticket-row"><span>Destination:</span><strong>${booking.destination}</strong></div>
    <div class="ticket-row"><span>Duration:</span><strong>${booking.duration}</strong></div>
    <div class="ticket-row"><span>Passenger:</span><strong>${booking.traveler}</strong></div>
    <div class="ticket-row"><span>Email:</span><strong>${booking.email}</strong></div>
    <div class="ticket-row"><span>Departure Date:</span><strong>${booking.date}</strong></div>
    <div class="ticket-row"><span>Tickets:</span><strong>${booking.tickets} Passenger(s)</strong></div>
    <div class="ticket-row"><span>Total Paid:</span><strong>${formatKwd(booking.totalPaid)}</strong></div>
  `;
  ticketModal.classList.remove("hidden");
}

function renderReservations() {
  resTbody.innerHTML = "";
  resCountEl.textContent = reservations.length;

  if (reservations.length === 0) {
    noResMsg.classList.remove("hidden");
    resWrapper.classList.add("hidden");
    return;
  }

  noResMsg.classList.add("hidden");
  resWrapper.classList.remove("hidden");

  for (let i = 0; i < reservations.length; i++) {
    const r = reservations[i];
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${r.bookingId}</strong></td>
      <td>${r.destination}</td>
      <td>${r.traveler}</td>
      <td>${r.date}</td>
      <td>${r.tickets}</td>
      <td><strong>${formatInr(r.totalPaid)}</strong></td>
      <td>
        <button type="button" class="view-btn">Details</button>
        <button type="button" class="cancel-btn">Cancel</button>
      </td>
    `;

    tr.querySelector(".view-btn").addEventListener("click", function () {
      showTicketDetails(r);
    });

    tr.querySelector(".cancel-btn").addEventListener("click", function () {
      reservations.splice(i, 1);
      localStorage.setItem("travel_reservations", JSON.stringify(reservations));
      renderReservations();
    });

    resTbody.appendChild(tr);
  }
}

bookForm.addEventListener("submit", function (e) {
  e.preventDefault();
  if (!activePackage) return;

  const traveler = document.getElementById("traveler-name").value.trim();
  const email = document.getElementById("traveler-email").value.trim();
  const date = travelDateInput.value;
  const tickets = Math.max(1, Number(ticketQtyInput.value) || 1);

  if (traveler === "" || email === "") return;

  const newBooking = {
    bookingId: "SKY-" + Math.floor(1000 + Math.random() * 9000),
    packageTitle: activePackage.title,
    destination: activePackage.destination,
    duration: activePackage.duration,
    traveler,
    email,
    date,
    tickets,
    totalPaid: activePackage.price * tickets
  };

  reservations.unshift(newBooking);
  localStorage.setItem("travel_reservations", JSON.stringify(reservations));

  closeBookingModal();
  renderReservations();
  showTicketDetails(newBooking);
});

ticketQtyInput.addEventListener("input", updateLiveTotal);
searchInput.addEventListener("input", renderPackages);
categoryFilter.addEventListener("change", renderPackages);
maxPriceFilter.addEventListener("change", renderPackages);

closeBookingBtn.addEventListener("click", closeBookingModal);
closeTicketBtn.addEventListener("click", function () {
  ticketModal.classList.add("hidden");
});

bookingModal.addEventListener("click", function (e) {
  if (e.target === bookingModal) closeBookingModal();
});

ticketModal.addEventListener("click", function (e) {
  if (e.target === ticketModal) ticketModal.classList.add("hidden");
});

renderPackages();
renderReservations();
