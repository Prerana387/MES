import React, { useState, useEffect } from 'react';
import './MachineCard.css';

const MachineCard = ({ machineName, machineImage, initialCounter = 0 }) => {
    const [counter, setCounter] = useState(initialCounter);
    const [timer, setTimer] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        let interval = null;
        if (isRunning) {
            interval = setInterval(() => {
                setTimer((prev) => prev + 1);
            }, 1000);
        } else {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [isRunning]);

    const handleStart = () => {
        setIsRunning(true);
    };

    const handleStop = () => {
        setIsRunning(false);
    };

    const handleReset = () => {
        setIsRunning(false);
        setTimer(0);
    };

    const formatTime = (totalSeconds) => {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        const pad = (num) => num.toString().padStart(2, '0');
        return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
    };

    return (
        <div className="machine-card">
            <div className="card-header">
                <h3>{machineName}</h3>
                <span className={`status-badge ${isRunning ? 'active' : 'inactive'}`}>
                    {isRunning ? 'Running' : 'Stopped'}
                </span>
            </div>

            <div className="image-wrapper">
                <img src={machineImage} alt={machineName} className="machine-img" />
            </div>

            <div className="card-body">
                <div className="metrics-grid">
                    <div className="metric-item">
                        <span className="metric-label">Production Count</span>
                        <span className="metric-value">{counter}</span>
                    </div>

                    <div className="metric-item timer-display">
                        <span className="metric-label">Active Time</span>
                        <span className="metric-value font-mono">{formatTime(timer)}</span>
                    </div>
                </div>

                <div className="controls">
                    {!isRunning ? (
                        <button className="btn btn-primary" onClick={handleStart}>
                            Start Timer
                        </button>
                    ) : (
                        <button className="btn btn-danger" onClick={handleStop}>
                            End Timer
                        </button>
                    )}
                    <button className="btn btn-secondary" onClick={handleReset} disabled={isRunning}>
                        Reset
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MachineCard;
