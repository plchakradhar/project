import React from 'react';

const UnitToggle = ({ unit, setUnit }) => {
    return (
        <div className="glass-panel" style={{ display: 'flex', borderRadius: '12px', overflow: 'hidden', height: '36px' }}>
            <button
                onClick={() => setUnit('metric')}
                style={{
                    background: unit === 'metric' ? 'rgba(255,255,255,0.2)' : 'transparent',
                    border: 'none',
                    padding: '0 1rem',
                    color: unit === 'metric' ? 'white' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    transition: 'all 0.3s'
                }}
            >
                °C
            </button>
            <button
                onClick={() => setUnit('imperial')}
                style={{
                    background: unit === 'imperial' ? 'rgba(255,255,255,0.2)' : 'transparent',
                    border: 'none',
                    padding: '0 1rem',
                    color: unit === 'imperial' ? 'white' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    transition: 'all 0.3s'
                }}
            >
                °F
            </button>
        </div>
    );
};

export default UnitToggle;
