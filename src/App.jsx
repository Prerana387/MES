import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import MachineCard from './components/MachineCard';
import './App.css';

const API_URL = 'http://10.1.11.110:3000/api/machines/';

function App() {
  const [machines, setMachines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMachines();
  }, []);

  const fetchMachines = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setMachines(response.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching machines:', err);
      setError('Failed to fetch machine data. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-layout">
      <Navbar onRefresh={fetchMachines} />
      <main className="content">
        <div className="dashboard-header">
          <h1>Machine Dashboard</h1>
          <button onClick={fetchMachines} className="refresh-btn">
            🔄 Refresh
          </button>
        </div>

        {loading && (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading machines...</p>
          </div>
        )}

        {error && (
          <div className="error-container">
            <p className="error-message">{error}</p>
            <button onClick={fetchMachines} className="retry-btn">
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && machines.length === 0 && (
          <div className="no-data-container">
            <p>No machines found</p>
          </div>
        )}

        {!loading && !error && machines.length > 0 && (
          <div className="dashboard-grid">
            {machines.map((machine) => (
              <MachineCard
                key={machine.machine_id}
                machineData={machine}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
