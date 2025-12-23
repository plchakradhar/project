import React from 'react';

const CurrentWeather = ({ data, unit }) => {
    if (!data) return null;

    const { name, main, weather, wind, sys } = data;
    const temp = Math.round(main.temp);
    const condition = weather[0].main;
    const description = weather[0].description;
    const iconCode = weather[0].icon;
    const country = sys.country;
    const feelsLike = Math.round(main.feels_like);
    const tempUnit = unit === 'metric' ? 'C' : 'F';

    return (
        <div className="glass-panel animate-fade-in" style={{
            padding: '2.5rem',
            textAlign: 'center',
            marginBottom: '2rem',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Decorative blurred circle behind */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '200px',
                height: '200px',
                background: 'radial-gradient(circle, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 70%)',
                borderRadius: '50%',
                zIndex: 0,
                pointerEvents: 'none'
            }} />

            <div style={{ position: 'relative', zIndex: 1 }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '0.2rem', fontWeight: 800 }}>{name}</h2>
                <span style={{ fontSize: '1.2rem', opacity: 0.8, fontWeight: 500 }}>{country}</span>

                <div style={{ margin: '2rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <img
                        src={`https://openweathermap.org/img/wn/${iconCode}@4x.png`}
                        alt={condition}
                        style={{
                            width: '140px',
                            height: '140px',
                            filter: 'drop-shadow(0 0 15px rgba(255,255,255,0.3))',
                            marginBottom: '-20px'
                        }}
                    />
                    <h1 style={{
                        fontSize: '6rem',
                        margin: 0,
                        lineHeight: 1,
                        fontWeight: 700,
                        backgroundImage: 'linear-gradient(to bottom, #fff, #ddd)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>{temp}°</h1>
                    <p style={{
                        fontSize: '1.2rem',
                        marginTop: '10px',
                        color: 'var(--text-accent)',
                        textTransform: 'capitalize',
                        fontWeight: 600,
                        letterSpacing: '1px'
                    }}>{description}</p>
                </div>

                <div style={{
                    display: 'inline-flex',
                    gap: '20px',
                    background: 'rgba(0,0,0,0.2)',
                    padding: '0.8rem 1.5rem',
                    borderRadius: '50px',
                    backdropFilter: 'blur(5px)'
                }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Feels like <strong>{feelsLike}°</strong></span>
                    <span style={{ color: 'var(--text-secondary)', borderLeft: '1px solid rgba(255,255,255,0.2)', paddingLeft: '20px' }}>
                        High/Low <strong>{Math.round(data.main.temp_max)}°/{Math.round(data.main.temp_min)}°</strong>
                    </span>
                </div>
            </div>
        </div>
    );
};

export default CurrentWeather;
