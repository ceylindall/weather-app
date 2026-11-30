
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const result = document.getElementById("result");

async function getWeather() {
  const city = cityInput.value.trim();

  if (!city) {
    result.textContent = "Please enter a city.";
    return;
  }

  result.textContent = "Loading...";

  try {
    const response = await fetch(
      `/api/weather?city=${encodeURIComponent(city)}`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Weather not found.");
    }

    result.innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <h1>${Math.round(data.main.temp)}°C</h1>
      <p>${data.weather[0].description}</p>
      <p>Feels like: ${Math.round(data.main.feels_like)}°C</p>
      <p>Humidity: ${data.main.humidity}%</p>
      <p>Wind: ${data.wind.speed} m/s</p>
    `;

  } catch (error) {
    result.textContent = error.message;
  }
}

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    getWeather();
  }
});
