const form = document.getElementById("search-form");
const input = document.getElementById("city-input");
const statusEl = document.getElementById("status");
const card = document.getElementById("weather-card");

const cityEl = document.getElementById("city-name");
const iconEl = document.getElementById("weather-icon");
const tempEl = document.getElementById("temperature");
const conditionEl = document.getElementById("condition");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");

function describeWeather(code) {
  if (code === 0) return { text: "Clear Sky", icon: "☀️" };
  if (code <= 3) return { text: "Partly Cloudy", icon: "⛅" };
  if (code <= 48) return { text: "Foggy", icon: "🌫️" };
  if (code <= 67) return { text: "Rainy", icon: "🌧️" };
  if (code <= 77) return { text: "Snowy", icon: "❄️" };
  if (code <= 82) return { text: "Rain Showers", icon: "🌦️" };
  return { text: "Thunderstorm", icon: "⛈️" };
}

async function getWeather(city) {
  statusEl.textContent = "Loading...";
  card.classList.add("hidden");

  try {
    const geoUrl =
      "https://geocoding-api.open-meteo.com/v1/search?name=" +
      encodeURIComponent(city) +
      "&count=1&language=en&format=json";

    const geoRes = await fetch(geoUrl);
    if (!geoRes.ok) throw new Error("Geocoding failed");

    const geoData = await geoRes.json();
    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("City not found");
    }
    const place = geoData.results[0];
    const weatherUrl =
      "https://api.open-meteo.com/v1/forecast?latitude=" +
      place.latitude +
      "&longitude=" +
      place.longitude +
      "&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m";

    const weatherRes = await fetch(weatherUrl);
    if (!weatherRes.ok) throw new Error("Weather fetch failed");

    const weatherData = await weatherRes.json();
    const current = weatherData.current;
    const info = describeWeather(current.weather_code);

    cityEl.textContent = place.name + ", " + place.country;
    iconEl.textContent = info.icon;
    tempEl.textContent = Math.round(current.temperature_2m) + "°C";
    conditionEl.textContent = info.text;
    humidityEl.textContent = current.relative_humidity_2m + "%";
    windEl.textContent = current.wind_speed_10m + " km/h";

    statusEl.textContent = "";
    card.classList.remove("hidden");
  }
  catch (error) {
    statusEl.textContent = "City not found. Try another city name.";
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const city = input.value.trim();
  if (city !== "") {
    getWeather(city);
  }
});
