const countries = [
  {
    name: "Kuwait",
    capital: "Kuwait City",
    region: "Asia",
    population: "4,310,108",
    currency: "Kuwaiti Dinar (KWD)",
    flag: "https://static.vecteezy.com/system/resources/thumbnails/034/716/403/small/kuwait-national-flag-transparent-free-png.png"
  },
  {
    name: "India",
    capital: "New Delhi",
    region: "Asia",
    population: "1,428,627,663",
    currency: "Indian Rupee (INR)",
    flag: "https://t3.ftcdn.net/jpg/02/95/05/10/360_F_295051081_kLAUYvkdsMR3jRFLPShl9WrGgRV9zSda.jpg"
  },
  {
    name: "United States",
    capital: "Washington, D.C.",
    region: "Americas",
    population: "331,893,745",
    currency: "US Dollar (USD)",
    flag: "https://m.media-amazon.com/images/I/613Wfew4P0L._AC_SX569_.jpg"
  },
  {
    name: "United Kingdom",
    capital: "London",
    region: "Europe",
    population: "67,326,569",
    currency: "British Pound (GBP)",
    flag: "https://m.media-amazon.com/images/I/61lU7hifGCL._AC_UF894,1000_QL80_.jpg"
  },
  {
    name: "Japan",
    capital: "Tokyo",
    region: "Asia",
    population: "125,124,989",
    currency: "Japanese Yen (JPY)",
    flag: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrIekG-ENV6fXftvxHtfH6GfdXJ4DS5qJENf_T8t6AB_c8M_Fi_rXaKhp8&s=10"
  },
  {
    name: "Saudi Arabia",
    capital: "Riyadh",
    region: "Asia",
    population: "36,408,820",
    currency: "Saudi Riyal (SAR)",
    flag: "https://media.assettype.com/gulfnews%2Fimport%2F2024%2F01%2F27%2FSaudi-flag_18d4a4066ff_medium.jpg?w=1200&ar=40%3A21&auto=format%2Ccompress&ogImage=true&mode=crop&enlarge=true&overlay=false&overlay_position=bottom&overlay_width=100"
  },
  {
    name: "United Arab Emirates",
    capital: "Abu Dhabi",
    region: "Asia",
    population: "9,441,129",
    currency: "UAE Dirham (AED)",
    flag: "https://cdn.microless.com/products/53c96e7c112f80ba08d95c5bf40769a3-hi.jpg"
  },
  {
    name: "Germany",
    capital: "Berlin",
    region: "Europe",
    population: "83,294,633",
    currency: "Euro (EUR)",
    flag: "https://t3.ftcdn.net/jpg/05/35/14/50/360_F_535145055_0iyqKI4JRanj8UyT613zqSM8k957JmVw.jpg"
  }
];

const form = document.getElementById("search-form");
const input = document.getElementById("country-input");
const statusEl = document.getElementById("status");
const card = document.getElementById("country-card");

const flagEl = document.getElementById("flag");
const nameEl = document.getElementById("country-name");
const capitalEl = document.getElementById("capital");
const regionEl = document.getElementById("region");
const populationEl = document.getElementById("population");
const currencyEl = document.getElementById("currency");

function searchCountry(query) {
  const cleanQuery = query.trim().toLowerCase();
  let found = null;

  for (let i = 0; i < countries.length; i++) {
    if (countries[i].name.toLowerCase() === cleanQuery) {
      found = countries[i];
      break;
    }
  }

  if (found) {
    flagEl.src = found.flag;
    flagEl.alt = "Flag of " + found.name;
    nameEl.textContent = found.name;
    capitalEl.textContent = found.capital;
    regionEl.textContent = found.region;
    populationEl.textContent = found.population;
    currencyEl.textContent = found.currency;
    statusEl.textContent = "Countries available: India,Kuwait, Japan, United States, United Kingdom, Germany, Saudi Arabia, or United Arab Emirates.";
    card.classList.remove("hidden");
  } else {
    card.classList.add("hidden");
    statusEl.textContent = "Country not in list...";
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  searchCountry(input.value);
});
searchCountry("india");
