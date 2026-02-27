import React from 'react';
import './MachineCard.css';

const MachineCard = ({ machineData, isUpdated }) => {
    // Convert base64 image to displayable format
    const getImageSrc = (base64String) => {
        if (!base64String) return 'https://placehold.co/600x400/png?text=No+Image';

        // Check if it's already a data URL
        if (base64String.startsWith('data:image')) {
            return base64String;
        }

        // Convert base64 to data URL (assuming WEBP format based on the data)
        return `data:image/webp;base64,${base64String}`;
    };

    // Format date and time
    const formatDateTime = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    };

    // Calculate elapsed time
    const getElapsedTime = (startTime, endTime) => {
        if (!startTime) return 'N/A';

        const start = new Date(startTime);
        const end = endTime ? new Date(endTime) : new Date();
        const diff = Math.floor((end - start) / 1000);

        const hours = Math.floor(diff / 3600);
        const minutes = Math.floor((diff % 3600) / 60);
        const seconds = diff % 60;

        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    const {
        machine_id,
        machine_name,
        machine_image,
        ingest_path,
        status,
        current_run
    } = machineData;

    return (
        <div className={`machine-card${isUpdated ? ' card-updated' : ''}`}>
            <div className="machine-image-container">
                <img
                    src={getImageSrc(machine_image)}
                    alt={machine_name}
                    className="machine-image"
                    onError={(e) => {
                        e.target.src = 'https://placehold.co/600x400/png?text=Image+Error';
                    }}
                />
                <div className={`status-badge ${status.toLowerCase()}`}>
                    {status}
                </div>
            </div>

            <div className="machine-info">
                <h3 className="machine-name">{machine_name}</h3>
                <p className="machine-id">ID: {machine_id}</p>
                <p className="ingest-path">Path: {ingest_path}</p>

                <div className="machine-stats">
                    {current_run ? (
                        <>
                            <div className="stat-item">
                                <span className="stat-label">Production Count</span>
                                <span className="stat-value counter">
                                    {current_run.total_count?.toLocaleString() || '0'}
                                </span>
                            </div>

                            <div className="stat-row">
                                <div className="stat-item">
                                    <span className="stat-label">Start Time</span>
                                    <span className="stat-value">
                                        {formatDateTime(current_run.start_time)}
                                    </span>
                                </div>

                                {current_run.end_time && (
                                    <div className="stat-item">
                                        <span className="stat-label">End Time</span>
                                        <span className="stat-value">
                                            {formatDateTime(current_run.end_time)}
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div className="stat-item">
                                <span className="stat-label">Last Activity</span>
                                <span className="stat-value">
                                    {formatDateTime(current_run.last_activity_time)}
                                </span>
                            </div>

                            <div className="stat-item">
                                <span className="stat-label">Elapsed Time</span>
                                <span className="stat-value elapsed-time">
                                    {getElapsedTime(current_run.start_time, current_run.end_time)}
                                </span>
                            </div>
                        </>
                    ) : (
                        <div className="no-run-data">
                            <p>No active run data available</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MachineCard;
