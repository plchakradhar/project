import React, { useState, useEffect, useRef } from 'react';
import { Search, History, X, MapPin } from 'lucide-react';

const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState('');
    const [history, setHistory] = useState([]);
    const [showHistory, setShowHistory] = useState(false);
    const inputRef = useRef(null);

    useEffect(() => {
        const saved = localStorage.getItem('weatherHistory');
        if (saved) {
            setHistory(JSON.parse(saved));
        }
    }, []);

    const handleLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    // Weather service needs to support coords now, or we can use a reverse geocoding API.
                    // For simplicity, standard OpenWeatherMap API works with coords but our service methods currently expect city name.
                    // Let's pass a special object or handle it in service.
                    // Simpler: Fetch weather by coords directly here if service supports it?
                    // Or pass a string "lat,lon" and handle in service?
                    // Actually, let's just pass "lat={lat}&lon={lon}" string as city if we want, or better:
                    // Let's modify onSearch to accept coords object, OR (easiest) Use a reverse geocode mock for now or assume service handles it.
                    // Wait, OpenWeatherMap 'weather' endpoint accepts ?lat=...&lon=... instead of q=...

                    // Let's emit a special "current-location" signal or handle it in Home.
                    // For now, I'll assume onSearch handles city names. I should probably add reverse geocoding to get "Proddatur".

                    try {
                        // Quick reverse geocoding using OWM
                        const { latitude, longitude } = position.coords;
                        const response = await fetch(`https://api.openweathermap.org/geo/1.0/reverse?lat=${latitude}&lon=${longitude}&limit=1&appid=${import.meta.env.VITE_OPENWEATHER_API_KEY}`);
                        const data = await response.json();
                        if (data && data[0]) {
                            handleSearch(data[0].name);
                        }
                    } catch (e) {
                        console.error("Geolocation error", e);
                        alert("Could not detect location. Please search manually.");
                    }
                },
                (error) => {
                    console.error(error);
                    alert("Location access denied.");
                }
            );
        } else {
            alert("Geolocation is not supported by this browser.");
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            handleSearch(query.trim());
        }
    };

    // Trigger submit manually for icon click
    const handleIconClick = () => {
        if (query.trim()) {
            handleSearch(query.trim());
        }
    };

    const handleSearch = (city) => {
        onSearch(city);
        const newHistory = [city, ...history.filter(h => h.toLowerCase() !== city.toLowerCase())].slice(0, 5);
        setHistory(newHistory);
        localStorage.setItem('weatherHistory', JSON.stringify(newHistory));
        setQuery('');
        setShowHistory(false);
    };

    const clearHistory = (e) => {
        e.stopPropagation();
        setHistory([]);
        localStorage.removeItem('weatherHistory');
    };

    return (
        <div style={{ position: 'relative', width: '100%', maxWidth: '500px', margin: '0 auto 2rem' }}>
            <form onSubmit={handleSubmit}>
                <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => setShowHistory(true)}
                    onBlur={() => setTimeout(() => setShowHistory(false), 200)} // Delay to allow click
                    placeholder="Search for a city..."
                    className="glass-panel"
                    style={{
                        width: '100%',
                        paddingLeft: '3rem',
                        paddingRight: '3rem', // Added padding for the MapPin icon
                        fontSize: '1.1rem',
                        color: 'white'
                    }}
                />
                <Search
                    size={20}
                    onClick={handleIconClick}
                    style={{
                        position: 'absolute',
                        left: '1rem',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'var(--text-secondary)',
                        cursor: 'pointer'
                    }}
                />
                <MapPin
                    size={20}
                    onClick={handleLocation}
                    style={{
                        position: 'absolute',
                        right: '1rem',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'var(--text-accent)',
                        cursor: 'pointer'
                    }}
                    title="Use my location"
                />
            </form>

            {showHistory && history.length > 0 && (
                <div className="glass-panel animate-fade-in" style={{
                    position: 'absolute',
                    top: '110%',
                    left: 0,
                    right: 0,
                    zIndex: 10,
                    padding: '0.5rem 0',
                    overflow: 'hidden'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 1rem', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                        <span>Recent Searches</span>
                        <span onClick={clearHistory} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                            Clear <X size={12} />
                        </span>
                    </div>
                    {history.map((city, index) => (
                        <div
                            key={index}
                            onClick={() => handleSearch(city)}
                            style={{
                                padding: '0.8rem 1rem',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                transition: 'background 0.2s'
                            }}
                            onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.1)'}
                            onMouseLeave={(e) => e.target.style.background = 'transparent'}
                        >
                            <History size={16} color="var(--text-secondary)" />
                            {city}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SearchBar;
