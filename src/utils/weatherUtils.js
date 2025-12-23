export const getBackgroundGradient = (weatherCode, isDay = true) => {
    // Codes: https://openweathermap.org/weather-conditions
    // 2xx Thunderstorm, 3xx Drizzle, 5xx Rain, 6xx Snow, 7xx Atmosphere, 800 Clear, 80x Clouds

    if (!isDay) return 'linear-gradient(to bottom, #0f2027, #203a43, #2c5364)'; // Night

    const code = Number(weatherCode);

    if (code >= 200 && code < 300) return 'linear-gradient(to bottom, #232526, #414345)'; // Thunder
    if (code >= 300 && code < 600) return 'linear-gradient(to bottom, #3a7bd5, #3a6073)'; // Rain
    if (code >= 600 && code < 700) return 'linear-gradient(to bottom, #E6DADA, #274046)'; // Snow
    if (code >= 700 && code < 800) return 'linear-gradient(to bottom, #3E5151, #DECBA4)'; // Fog/Mist
    if (code === 800) return 'linear-gradient(to bottom, #2980b9, #6dd5fa, #ffffff)'; // Clear
    if (code > 800) return 'linear-gradient(to bottom, #bdc3c7, #2c3e50)'; // Clouds

    return 'linear-gradient(to right, #0f2027, #203a43, #2c5364)'; // Default
};
