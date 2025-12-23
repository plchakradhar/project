import React from 'react';
import { Droplets, Wind, Sunrise, Sunset, Gauge } from 'lucide-react';

const WeatherDetails = ({ data, unit }) => {
    if (!data) return null;

    const { main, wind, sys } = data;
    const speedUnit = unit === 'metric' ? 'm/s' : 'mph';
    const sunrise = new Date(sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const sunset = new Date(sys.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const details = [
        { label: 'Humidity', value: `${main.humidity}%`, icon: <Droplets size={24} /> },
        { label: 'Wind Speed', value: `${Math.round(wind.speed)} ${speedUnit}`, icon: <Wind size={24} /> },
        { label: 'Pressure', value: `${main.pressure} hPa`, icon: <Gauge size={24} /> },
        { label: 'Sunrise', value: sunrise, icon: <Sunrise size={24} /> },
        { label: 'Sunset', value: sunset, icon: <Sunset size={24} /> },
    ];

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem', marginTop: '2rem' }}>
            {details.map((item, index) => (
                <div key={index} className="glass-panel" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ color: 'var(--text-accent)' }}>{item.icon}</div>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{item.label}</span>
                    <span style={{ fontSize: '1.2rem', fontWeight: '600' }}>{item.value}</span>
                </div>
            ))}
        </div>
    );
};

export default WeatherDetails;
