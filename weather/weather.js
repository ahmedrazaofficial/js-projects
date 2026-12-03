const input = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");
const errorMessage = document.getElementById("errorMessage");

const getWeather = async function () {

    const city = input.value.trim();

    if (city === "") {
        alert("Please enter city name");
        return;
    }

    const apiKey = "1133fc90d2ff054544cdf4570cfbbb73";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        cityName.textContent = data.name;
        temperature.textContent = `${Math.round(data.main.temp)}°C`;
        condition.textContent = data.weather[0].description;
        humidity.textContent = `${data.main.humidity}%`;
        wind.textContent = `${data.wind.speed} km/h`;
        input.value = ""

        // Weather Icon
        const weather = data.weather[0];

        weatherIcon.src = `https://openweathermap.org/img/wn/${weather.icon}@4x.png`;

        // Background Change
        const conditions = weather.main;

        switch (conditions) {
            case "Clear":
                document.body.style.background = "#FFD166";
                break;

            case "Clouds":
                document.body.style.background = "#A9B8C8";
                break;

            case "Rain":
            case "Drizzle":
                document.body.style.background = "#527A9B";
                break;

            case "Thunderstorm":
                document.body.style.background = "#343A50";
                break;

            case "Snow":
                document.body.style.background = "#DDEAF5";
                break;

            case "Mist":
            case "Fog":
            case "Haze":
                document.body.style.background = "#B7C4C8";
                break;

            default:
                document.body.style.background = "#87CEEB";
        }

    } catch (error) {
        alert(error.message);
    }
};

searchBtn.addEventListener("click", getWeather);
input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        getWeather();
    }
});