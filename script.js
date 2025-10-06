// script.js
// Ganti dengan API Key Anda dari OpenWeatherMap
const apiKey = "f8ccceb412be47fd665938cd8782d3d5"; 
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

// Selektor DOM
const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const loadingElement = document.getElementById("loading");
const errorElement = document.getElementById("error-message");
const weatherResultElement = document.getElementById("weather-result");

// Selektor untuk elemen hasil cuaca
const cityNameElement = document.getElementById("city-name");
const countryNameElement = document.getElementById("country-name");
const temperatureElement = document.getElementById("temperature");
const weatherDescriptionElement = document.getElementById("weather-description");
const weatherIconElement = document.getElementById("weather-icon");
const feelsLikeElement = document.getElementById("feels-like");
const humidityElement = document.getElementById("humidity");
const windSpeedElement = document.getElementById("wind-speed");

// Event listener untuk form pencarian
searchForm.addEventListener("submit", (event) => {
    event.preventDefault(); // Mencegah form dari reload halaman
    const city = cityInput.value.trim();
    if (city) {
        fetchWeather(city);
    }
});

// Fungsi untuk mengambil data cuaca
async function fetchWeather(city) {
    showLoading();
    hideError();
    hideWeatherResult();

    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        
        // Jika respons tidak OK (misal 404 Not Found)
        if (!response.ok) {
            throw new Error("Kota tidak ditemukan");
        }

        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        showError(error.message);
    } finally {
        hideLoading();
    }
}

// Fungsi untuk menampilkan data cuaca ke DOM
function displayWeather(data) {
    cityNameElement.textContent = `${data.name},`;
    countryNameElement.textContent = data.sys.country;
    temperatureElement.textContent = `${Math.round(data.main.temp)}°C`;
    weatherDescriptionElement.textContent = data.weather[0].description;
    feelsLikeElement.textContent = `${Math.round(data.main.feels_like)}°C`;
    humidityElement.textContent = `${data.main.humidity}%`;
    windSpeedElement.textContent = `${data.wind.speed} m/s`;

    // Mengambil ikon cuaca
    const iconCode = data.weather[0].icon;
    weatherIconElement.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    weatherIconElement.alt = data.weather[0].description;

    showWeatherResult();
}

// Fungsi-fungsi untuk mengontrol tampilan (loading, error, result)
function showLoading() {
    loadingElement.classList.remove("hidden");
}

function hideLoading() {
    loadingElement.classList.add("hidden");
}

function showError(message) {
    errorElement.querySelector("p").textContent = message;
    errorElement.classList.remove("hidden");
}

function hideError() {
    errorElement.classList.add("hidden");
}

function showWeatherResult() {
    weatherResultElement.classList.remove("hidden");
}

function hideWeatherResult() {
    weatherResultElement.classList.add("hidden");
}

// Memuat cuaca untuk kota default saat halaman dibuka
window.addEventListener("DOMContentLoaded", () => {
    fetchWeather("Jakarta");
});