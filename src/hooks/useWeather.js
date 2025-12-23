import { useState, useCallback } from 'react';
import { weatherService } from '../services/weatherService';

export const useWeather = () => {
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchWeather = useCallback(async (city, units = 'metric') => {
        setLoading(true);
        setError(null);
        try {
            const [weatherData, forecastData] = await Promise.all([
                weatherService.getCurrentWeather(city, units),
                weatherService.getForecast(city, units)
            ]);
            setWeather(weatherData);
            setForecast(forecastData);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch weather data');
        } finally {
            setLoading(false);
        }
    }, []);

    return { weather, forecast, loading, error, fetchWeather, setError };
};
