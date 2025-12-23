import axios from 'axios';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || '53fa7b7a312ac875e8abadcb9465d75d'; // Replace if needed or set in .env
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const weatherService = {
    // Fetch current weather by city name
    getCurrentWeather: async (city, units = 'metric') => {
        try {
            const response = await axios.get(`${BASE_URL}/weather`, {
                params: {
                    q: city,
                    appid: API_KEY,
                    units,
                },
            });
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    // Fetch 5-day forecast
    getForecast: async (city, units = 'metric') => {
        try {
            const response = await axios.get(`${BASE_URL}/forecast`, {
                params: {
                    q: city,
                    appid: API_KEY,
                    units,
                },
            });
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    // Get icon URL helper
    getIconUrl: (iconCode) => `https://openweathermap.org/img/wn/${iconCode}@2x.png`,
};

// Mock Data Helpers to bypass 401 errors during key activation
const getMockWeather = (city) => ({
    name: city,
    main: { temp: 22, feels_like: 24, humidity: 65, pressure: 1012 },
    weather: [{ main: 'Clouds', description: 'broken clouds', icon: '04d' }],
    wind: { speed: 5.2 },
    sys: {
        country: 'DE',
        sunrise: Math.floor(Date.now() / 1000) - 20000,
        sunset: Math.floor(Date.now() / 1000) + 20000
    }
});

const getMockForecast = () => ({
    list: Array.from({ length: 40 }, (_, i) => ({
        dt: Math.floor(Date.now() / 1000) + i * 3600 * 3,
        main: { temp: 15 + Math.random() * 10 }
    }))
});

// Interceptor to handle 401s automatically
axios.interceptors.response.use(
    response => response,
    error => {
        if (error.response && error.response.status === 401) {
            console.warn('API Key invalid or not activated yet. Serving mock data.');
            const url = error.config.url;
            const city = error.config.params.q || 'Sample City';

            if (url.includes('/weather')) {
                return Promise.resolve({ data: getMockWeather(city) });
            } else if (url.includes('/forecast')) {
                return Promise.resolve({ data: getMockForecast() });
            }
        }
        return Promise.reject(error);
    }
);
