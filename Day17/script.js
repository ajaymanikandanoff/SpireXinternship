function getWeatherDetails(code) {
    if (code === 0) {
        return { text: "Sunny", icon: "☀️", theme: "sunny" };
    } else if (code === 1 || code === 2) {
        return { text: "Partly Cloudy", icon: "⛅", theme: "cloudy" };
    } else if (code === 3) {
        return { text: "Cloudy", icon: "☁️", theme: "cloudy" };
    } else if (code === 45 || code === 48) {
        return { text: "Foggy", icon: "🌫️", theme: "cloudy" };
    } else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
        return { text: "Rainy", icon: "🌧️", theme: "rainy" };
    } else if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
        return { text: "Snowy", icon: "❄️", theme: "snowy" };
    } else if (code >= 95 && code <= 99) {
        return { text: "Thunderstorm", icon: "⛈️", theme: "stormy" };
    } else {
        return { text: "Clear", icon: "🌤️", theme: "sunny" };
    }
}

function formatDayName(dateString) {
    let date = new Date(dateString + "T00:00:00");
    return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

function showError(msg) {
    let status = document.getElementById("statusMessage");
    status.style.color = "#dc2626";
    status.textContent = msg;
    document.getElementById("weatherCard").style.display = "none";
    document.getElementById("forecastSection").style.display = "none";
    document.body.className = "default-bg";
}

function showLoading(msg) {
    let status = document.getElementById("statusMessage");
    status.style.color = "#2563eb";
    status.textContent = msg;
}

function displayWeather(locationLabel, data) {
    let current = data.current;
    let info = getWeatherDetails(current.weather_code);

    document.getElementById("statusMessage").textContent = "";
    document.getElementById("weatherIcon").textContent = info.icon;
    document.getElementById("cityName").textContent = locationLabel;
    document.getElementById("temperature").textContent = Math.round(current.temperature_2m) + "°C";
    document.getElementById("condition").textContent = info.text;
    document.getElementById("humidity").textContent = current.relative_humidity_2m + "%";
    document.getElementById("windSpeed").textContent = current.wind_speed_10m + " km/h";

    document.body.className = info.theme;
    document.getElementById("weatherCard").style.display = "block";

    // Build 3-day forecast (skip index 0 which is today)
    let forecastBox = document.getElementById("forecastCards");
    forecastBox.innerHTML = "";

    let daily = data.daily;
    for (let i = 1; i <= 3 && i < daily.time.length; i++) {
        let dayInfo = getWeatherDetails(daily.weather_code[i]);

        let card = document.createElement("div");
        card.className = "forecast-card";

        let dayTitle = document.createElement("div");
        dayTitle.className = "forecast-day";
        dayTitle.textContent = formatDayName(daily.time[i]);

        let iconEl = document.createElement("div");
        iconEl.className = "forecast-icon";
        iconEl.textContent = dayInfo.icon;

        let condEl = document.createElement("div");
        condEl.className = "forecast-cond";
        condEl.textContent = dayInfo.text;

        let tempEl = document.createElement("div");
        tempEl.className = "forecast-temp";
        tempEl.textContent =
            Math.round(daily.temperature_2m_max[i]) + "° / " + Math.round(daily.temperature_2m_min[i]) + "°C";

        card.appendChild(dayTitle);
        card.appendChild(iconEl);
        card.appendChild(condEl);
        card.appendChild(tempEl);
        forecastBox.appendChild(card);
    }

    document.getElementById("forecastSection").style.display = "block";
}

async function fetchWeatherByCoords(lat, lon, label) {
    let url =
        "https://api.open-meteo.com/v1/forecast?latitude=" +
        lat +
        "&longitude=" +
        lon +
        "&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m" +
        "&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=4";

    let response = await fetch(url);
    if (!response.ok) {
        throw new Error("Weather fetch failed");
    }
    let data = await response.json();
    displayWeather(label, data);
}

async function loadCityWeather(city) {
    showLoading("Loading weather...");
    try {
        let geoUrl =
            "https://geocoding-api.open-meteo.com/v1/search?name=" +
            encodeURIComponent(city) +
            "&count=1&language=en&format=json";

        let geoRes = await fetch(geoUrl);
        if (!geoRes.ok) {
            throw new Error("Geocoding failed");
        }
        let geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            showError("City not found. Please enter a valid city name.");
            return;
        }

        let place = geoData.results[0];
        let label = place.country ? place.name + ", " + place.country : place.name;
        await fetchWeatherByCoords(place.latitude, place.longitude, label);
    } catch (err) {
        showError("Unable to fetch weather right now. Please try again.");
    }
}

function searchWeather() {
    let city = document.getElementById("cityInput").value.trim();
    if (city === "") {
        showError("Please enter a city name.");
        return;
    }
    loadCityWeather(city);
}

function getLocationWeather() {
    if (!navigator.geolocation) {
        showError("Geolocation is not supported by your browser.");
        return;
    }

    showLoading("Getting your location...");
    navigator.geolocation.getCurrentPosition(
        function (position) {
            fetchWeatherByCoords(
                position.coords.latitude,
                position.coords.longitude,
                "Your Current Location"
            ).catch(function () {
                showError("Unable to fetch weather for your location.");
            });
        },
        function () {
            showError("Location permission denied. Please search by city name.");
        }
    );
}

document.getElementById("cityInput").addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        searchWeather();
    }
});

// Load a default city on startup
loadCityWeather("Chennai");
