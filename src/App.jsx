import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { CloudSun } from 'lucide-react';
import Home from './pages/Home';
import Compare from './pages/Compare';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <header style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1rem 2rem',
          width: '100%',
          boxSizing: 'border-box',
          marginBottom: '2rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <CloudSun size={32} color="var(--text-accent)" />
            <h1 style={{ fontSize: '1.5rem' }}>Classic Weather</h1>
          </div>
          <nav style={{ display: 'flex', gap: '20px' }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Home</Link>
            <Link to="/compare" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Compare</Link>
          </nav>
        </header>

        <main style={{ width: '100%', maxWidth: '1200px', padding: '0 1rem' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/compare" element={<Compare />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
