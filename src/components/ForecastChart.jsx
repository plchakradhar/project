import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { format } from 'date-fns';

const ForecastChart = ({ data }) => {
    if (!data || !data.list) return null;

    // Process data for the chart: formatting date and extracting temp
    const chartData = data.list.map(item => ({
        time: format(new Date(item.dt * 1000), 'EEE HH:mm'),
        temp: Math.round(item.main.temp),
    }));

    return (
        <div className="glass-panel animate-fade-in" style={{ padding: '2rem', marginTop: '2rem', height: '300px' }}>
            <h3 style={{ marginBottom: '1rem' }}>5-Day Forecast</h3>
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                    <defs>
                        <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="var(--text-accent)" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="var(--text-accent)" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--glass-border)" vertical={false} />
                    <XAxis
                        dataKey="time"
                        stroke="var(--text-secondary)"
                        tick={{ fontSize: 12 }}
                        interval={7} // Show fewer ticks to avoid clutter
                    />
                    <YAxis
                        stroke="var(--text-secondary)"
                        tick={{ fontSize: 12 }}
                        unit="°"
                    />
                    <Tooltip
                        contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px', color: 'white' }}
                    />
                    <Area
                        type="monotone"
                        dataKey="temp"
                        stroke="var(--text-accent)"
                        fillOpacity={1}
                        fill="url(#colorTemp)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default ForecastChart;
