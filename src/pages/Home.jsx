import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import CurrentWeather from '../components/CurrentWeather';
import WeatherDetails from '../components/WeatherDetails';
import ForecastChart from '../components/ForecastChart';
import UnitToggle from '../components/UnitToggle';
import { useWeather } from '../hooks/useWeather';
import { getBackgroundGradient } from '../utils/weatherUtils';

const Home = () => {
    const { weather, forecast, loading, error, fetchWeather } = useWeather();
    const [unit, setUnit] = useState('metric');
    const [lastCity, setLastCity] = useState('Delhi'); // Default city

    useEffect(() => {
        fetchWeather(lastCity, unit);
    }, [unit]); // Refetch when unit changes, but careful not to loop if fetchWeather isn't stable. 
    // fetchWeather is memoized in useWeather with [], but it depends on 'unit' if we passed it. 
    // Actually, useWeather's fetchWeather takes city and unit as args.

    const handleSearch = (city) => {
        setLastCity(city);
        fetchWeather(city, unit);
    };

    const handleUnitChange = (newUnit) => {
        setUnit(newUnit);
    };

    // Determine background
    const weatherCode = weather?.weather?.[0]?.id;
    const isDay = weather?.dt && weather?.sys ? (weather.dt > weather.sys.sunrise && weather.dt < weather.sys.sunset) : true;
    const background = weather ? getBackgroundGradient(weatherCode, isDay) : 'linear-gradient(to right, #0f2027, #203a43, #2c5364)';

    return (
        <>
            <div style={{
                minHeight: '100vh',
                background: background,
                transition: 'background 1s ease',
                padding: '2rem',
                boxSizing: 'border-box',
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: -1
            }}></div>

            <div style={{
                minHeight: '100vh',
                position: 'relative',
                zIndex: 1,
                padding: '2rem',
                boxSizing: 'border-box'
            }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
                        <UnitToggle unit={unit} setUnit={handleUnitChange} />
                    </div>

                    <SearchBar onSearch={handleSearch} />

                    {loading && (
                        <div style={{ textAlign: 'center', marginTop: '2rem', color: 'white' }}>
                            <div className="loader" style={{ fontSize: '1.5rem' }}>Loading...</div>
                        </div>
                    )}

                    {error && (
                        <div className="glass-panel" style={{ padding: '1rem', color: '#ff6b6b', textAlign: 'center', marginTop: '1rem' }}>
                            {error}
                        </div>
                    )}

                    {weather && !loading && (
                        <div className="animate-fade-in">
                            <CurrentWeather data={weather} unit={unit} />
                            <WeatherDetails data={weather} unit={unit} />
                            <ForecastChart data={forecast} />
                        </div>
                    )}

                </div>
            </div>
        </>
    );
};

export default Home;
