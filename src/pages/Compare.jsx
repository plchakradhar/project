import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import CurrentWeather from '../components/CurrentWeather';
import WeatherDetails from '../components/WeatherDetails';
import { useWeather } from '../hooks/useWeather';

const CityColumn = ({ title }) => {
    const { weather, loading, error, fetchWeather } = useWeather();
    const [hasSearched, setHasSearched] = useState(false);

    const handleSearch = (city) => {
        fetchWeather(city);
        setHasSearched(true);
    };

    return (
        <div className="glass-panel" style={{ padding: '1.5rem', minHeight: '400px' }}>
            <h3 style={{ textAlign: 'center', marginBottom: '1rem', color: 'var(--text-secondary)' }}>{title}</h3>
            <SearchBar onSearch={handleSearch} />

            {loading && <div style={{ textAlign: 'center' }}>Loading...</div>}

            {error && (
                <div style={{ color: '#ff6b6b', textAlign: 'center' }}>{error}</div>
            )}

            {weather && !loading && (
                <div className="animate-fade-in">
                    <CurrentWeather data={weather} unit="metric" />
                    <WeatherDetails data={weather} unit="metric" />
                </div>
            )}

            {!hasSearched && !loading && (
                <div style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '2rem' }}>
                    Select a city to compare
                </div>
            )}
        </div>
    );
};

const Compare = () => {
    return (
        <div className="animate-fade-in">
            <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Compare Cities</h2>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '2rem'
            }}>
                <CityColumn title="City 1" />
                <CityColumn title="City 2" />
            </div>
        </div>
    );
};

export default Compare;
