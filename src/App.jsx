import React, { useState, useEffect, useCallback, useRef } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import MachineCard from './components/MachineCard';
import useSocket from './hooks/useSocket';
import './App.css';

const API_URL = 'http://10.1.11.110:3000/api/machines/';

function App() {
  const [machines, setMachines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Track which machine IDs just got updated (for flash animation)
  const [updatedIds, setUpdatedIds] = useState(new Set());

  // Socket.IO hook
  const {
    isConnected,
    connectionError,
    lastUpdate,
    fetchAllMachines: socketFetchAll,
  } = useSocket();

  // ── Initial data fetch via REST (reliable first load) ───────────
  const fetchMachines = useCallback(async () => {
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
  }, []);

  // Initial load
  useEffect(() => {
    fetchMachines();
  }, [fetchMachines]);

  // ── Once the socket connects, re-fetch via socket for freshest data ──
  const didSocketFetch = useRef(false);
  useEffect(() => {
    if (isConnected && !didSocketFetch.current) {
      didSocketFetch.current = true;
      socketFetchAll()
        .then((data) => {
          if (data && data.length > 0) {
            setMachines(data);
            setError(null);
            setLoading(false);
          }
        })
        .catch((err) => {
          console.warn('[Socket] Initial fetch failed, using REST data:', err.message);
        });
    }
    if (!isConnected) {
      didSocketFetch.current = false;
    }
  }, [isConnected, socketFetchAll]);

  // ── Handle real-time updates from Socket.IO ─────────────────────
  useEffect(() => {
    if (!lastUpdate) return;

    const { event, data } = lastUpdate;

    switch (event) {
      // A machine was created → add it to the list
      case 'machine_created': {
        setMachines((prev) => {
          const exists = prev.some((m) => m.machine_id === data.machine_id);
          if (exists) return prev;
          return [...prev, data];
        });
        flashUpdate(data.machine_id);
        break;
      }

      // Ingest received → update the specific machine's dashboard data
      case 'ingest_received': {
        const { machine_id, dashboard } = data;
        if (dashboard) {
          setMachines((prev) =>
            prev.map((m) =>
              m.machine_id === machine_id
                ? {
                  ...m,
                  status: dashboard.status,
                  current_run: dashboard.current_run,
                }
                : m
            )
          );
          flashUpdate(machine_id);
        }
        break;
      }

      // Machine stopped → update status
      case 'machine_stopped': {
        const { machine_id } = data;
        setMachines((prev) =>
          prev.map((m) =>
            m.machine_id === machine_id
              ? {
                ...m,
                status: 'STOPPED',
                current_run: m.current_run
                  ? { ...m.current_run, end_time: new Date().toISOString() }
                  : null,
              }
              : m
          )
        );
        flashUpdate(machine_id);
        break;
      }

      default:
        // For any unknown event, do a full re-fetch as a safety net
        fetchMachines();
        break;
    }
  }, [lastUpdate, fetchMachines]);

  // Briefly highlight the card that was just updated
  const flashUpdate = (machineId) => {
    setUpdatedIds((prev) => new Set(prev).add(machineId));
    setTimeout(() => {
      setUpdatedIds((prev) => {
        const next = new Set(prev);
        next.delete(machineId);
        return next;
      });
    }, 1500);
  };

  return (
    <div className="app-layout">
      <Navbar onRefresh={fetchMachines} isConnected={isConnected} connectionError={connectionError} />
      <main className="content">
        <div className="dashboard-header">
          <h1>Machine Dashboard</h1>
          <div className="header-actions">
            <div className={`socket-status ${isConnected ? 'connected' : 'disconnected'}`}>
              <span className="status-dot" />
              <span className="status-text">
                {isConnected ? 'Live' : 'Offline'}
              </span>
            </div>
            <button onClick={fetchMachines} className="refresh-btn">
              🔄 Refresh
            </button>
          </div>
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
                isUpdated={updatedIds.has(machine.machine_id)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
