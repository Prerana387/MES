import React, { useState, useEffect } from 'react';
import './MachineCard.css';

const MachineCard = () => {
    const [counter, setCounter] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [startTime, setStartTime] = useState(null);
    const [endTime, setEndTime] = useState(null);
    const [elapsedTime, setElapsedTime] = useState(0);

    // Timer effect
    useEffect(() => {
        let interval;
        if (isRunning && startTime) {
            interval = setInterval(() => {
                const now = new Date();
                const elapsed = Math.floor((now - startTime) / 1000);
                setElapsedTime(elapsed);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isRunning, startTime]);

    const handleStartTimer = () => {
        setStartTime(new Date());
        setEndTime(null);
        setIsRunning(true);
    };

    const handleEndTimer = () => {
        setEndTime(new Date());
        setIsRunning(false);
    };

    const handleResetTimer = () => {
        setStartTime(null);
        setEndTime(null);
        setElapsedTime(0);
        setIsRunning(false);
    };

    const handleIncrementCounter = () => {
        setCounter(prev => prev + 1);
    };

    const handleDecrementCounter = () => {
        setCounter(prev => Math.max(0, prev - 1));
    };

    const handleResetCounter = () => {
        setCounter(0);
    };

    const formatTime = (seconds) => {
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    };

    const formatDateTime = (date) => {
        if (!date) return 'Not set';
        return date.toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    };

    return (
        <div className="machine-card">
            <div className="machine-card-header">
                <div className="machine-status-badge">
                    <span className={`status-indicator ${isRunning ? 'running' : 'stopped'}`}></span>
                    <span className="status-text">{isRunning ? 'Running' : 'Stopped'}</span>
                </div>
                <h2 className="machine-name">CNC Machine - Model X500</h2>
            </div>

            <div className="machine-image-container">
                <div className="machine-image">
                    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="20" y="40" width="160" height="120" rx="8" fill="url(#machineGradient)" />
                        <rect x="40" y="60" width="120" height="80" rx="4" fill="#1e293b" />
                        <circle cx="100" cy="100" r="25" fill="url(#centerGradient)" />
                        <circle cx="100" cy="100" r="15" fill="#1e40af" />
                        <rect x="60" y="150" width="80" height="4" rx="2" fill="#64748b" />
                        <rect x="70" y="156" width="60" height="4" rx="2" fill="#64748b" />
                        <defs>
                            <linearGradient id="machineGradient" x1="20" y1="40" x2="180" y2="160">
                                <stop offset="0%" stopColor="#3b82f6" />
                                <stop offset="100%" stopColor="#2563eb" />
                            </linearGradient>
                            <linearGradient id="centerGradient" x1="75" y1="75" x2="125" y2="125">
                                <stop offset="0%" stopColor="#60a5fa" />
                                <stop offset="100%" stopColor="#3b82f6" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>
                <div className="machine-overlay">
                    <span className="machine-id">ID: MCH-001</span>
                </div>
            </div>

            <div className="machine-details">
                {/* Counter Section */}
                <div className="detail-section">
                    <div className="section-header">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" />
                        </svg>
                        <h3>Production Counter</h3>
                    </div>
                    <div className="counter-display">
                        <div className="counter-value">{counter}</div>
                        <span className="counter-label">Units Produced</span>
                    </div>
                    <div className="counter-controls">
                        <button className="btn btn-success" onClick={handleIncrementCounter}>
                            <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                            </svg>
                            Increment
                        </button>
                        <button className="btn btn-danger" onClick={handleDecrementCounter}>
                            <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" clipRule="evenodd" />
                            </svg>
                            Decrement
                        </button>
                        <button className="btn btn-secondary" onClick={handleResetCounter}>
                            Reset
                        </button>
                    </div>
                </div>

                {/* Timer Section */}
                <div className="detail-section">
                    <div className="section-header">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                        <h3>Operation Timer</h3>
                    </div>

                    <div className="timer-display">
                        <div className={`timer-value ${isRunning ? 'running' : ''}`}>
                            {formatTime(elapsedTime)}
                        </div>
                        <span className="timer-label">Elapsed Time</span>
                    </div>

                    <div className="timer-controls">
                        <button
                            className="btn btn-success"
                            onClick={handleStartTimer}
                            disabled={isRunning}
                        >
                            <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                            </svg>
                            Start Timer
                        </button>
                        <button
                            className="btn btn-danger"
                            onClick={handleEndTimer}
                            disabled={!isRunning}
                        >
                            <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" clipRule="evenodd" />
                            </svg>
                            End Timer
                        </button>
                        <button className="btn btn-secondary" onClick={handleResetTimer}>
                            Reset
                        </button>
                    </div>

                    <div className="time-info">
                        <div className="time-info-item">
                            <span className="time-label">Start Time:</span>
                            <span className="time-value">{formatDateTime(startTime)}</span>
                        </div>
                        <div className="time-info-item">
                            <span className="time-label">End Time:</span>
                            <span className="time-value">{formatDateTime(endTime)}</span>
                        </div>
                    </div>
                </div>

                {/* Additional Details */}
                <div className="detail-section">
                    <div className="section-header">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                        <h3>Machine Information</h3>
                    </div>

                    <div className="info-grid">
                        <div className="info-item">
                            <span className="info-label">Model:</span>
                            <span className="info-value">X500 Series</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Location:</span>
                            <span className="info-value">Floor A - Bay 3</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Operator:</span>
                            <span className="info-value">John Doe</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Shift:</span>
                            <span className="info-value">Morning (6AM - 2PM)</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Efficiency:</span>
                            <span className="info-value efficiency-high">95.5%</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Last Maintenance:</span>
                            <span className="info-value">Jan 28, 2026</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MachineCard;
