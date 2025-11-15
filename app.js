const locationName = document.getElementById("location");
const temperature = document.getElementById("main-temperature");
const weatherIcon = document.getElementById("weather-icon");
const weatherMain = document.getElementById("weather-main");
const humidity = document.getElementById("humidity");
const feelsLike = document.getElementById("feels-like");
const wind = document.getElementById("wind");
const windGust = document.getElementById("wind-gust");
const selectedCity = document.getElementById("selected-city");
const getWeatherBtn = document.getElementById("get-weather-btn");

async function getWeather(city) {
  try {
    const response = await fetch(
      `https://weather-proxy.freecodecamp.rocks/api/city/${city}`,
    );
    if (!response.ok) {
      throw new Error(`City not found: ${city}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.log("Error fetching weather:", error);
    alert("Something went wrong, please try again later");
    return null;
  }
}

async function showWeather(city) {
  const data = await getWeather(city);

  if (!data) {
    return;
  }

  locationName.textContent = data.name || "N/A";
  temperature.textContent = `Temperature: ${data.main?.temp ?? "N/A"} °C`;
  humidity.textContent = `Humidity: ${data.main?.humidity ?? "N/A"}%`;
  feelsLike.textContent = `Feels Like: ${data.main?.feels_like ?? "N/A"} °C`;
  wind.textContent = `Wind Speed: ${data.wind?.speed ?? "N/A"} m/s`;
  windGust.textContent = `Wind Gust: ${data.wind?.gust ?? "N/A"} m/s`;
  weatherMain.textContent =
    toTitleCase(data.weather?.[0]?.description) ?? "N/A";
  weatherIcon.src = data.weather?.[0]?.icon ?? "";
  weatherIcon.alt = data.weather?.[0]?.description ?? "N/A";
}

function toTitleCase(str) {
  if (!str) return "N/A";
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
getWeatherBtn.addEventListener("click", () => {
  showWeather(selectedCity.value);
});
