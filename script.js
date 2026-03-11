const apiKey = '0563fc5ded362e3b308322ea7d53fe0c'; // Replace with your actual API key
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');

searchBtn.addEventListener('click', () => {
    const city = cityInput.value;
    if (city) {
        getWeatherData(city);
    }
});

async function getWeatherData(city) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        const data = await response.json();

        if (data.cod === 200) {
            cityName.textContent = data.name;
            temperature.textContent = `${Math.round(data.main.temp)}°C`;
            description.textContent = data.weather[0].description;
        } else {
            cityName.textContent = 'City not found';
            temperature.textContent = '';
            description.textContent = '';
        }
    } catch (error) {
        console.error('Error fetching weather data:', error);
        cityName.textContent = 'Error fetching data';
        temperature.textContent = '';
        description.textContent = '';
    }
}