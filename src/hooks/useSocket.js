import { useEffect, useRef, useState, useCallback } from 'react';
import { io } from 'socket.io-client';

// Socket.IO server URL — uses the same host as the REST API
const SOCKET_URL = 'http://10.1.11.110:3000';
const NAMESPACE = '/machines';

/**
 * Custom hook to manage Socket.IO connection for machine real-time updates.
 *
 * Returns:
 *   - socket: the raw socket instance (or null)
 *   - isConnected: boolean connection status
 *   - connectionError: error message string or null
 *   - lastUpdate: the most recent `machine:update` payload
 *   - fetchAllMachines: emits `machine:getAll` and returns a Promise of machines
 *   - fetchDashboard: emits `machine:getDashboard` and returns a Promise
 */
export default function useSocket() {
    const socketRef = useRef(null);
    const [isConnected, setIsConnected] = useState(false);
    const [connectionError, setConnectionError] = useState(null);
    const [lastUpdate, setLastUpdate] = useState(null);

    // ── Connect on mount, disconnect on unmount ──────────────────────
    useEffect(() => {
        const socket = io(`${SOCKET_URL}${NAMESPACE}`, {
            transports: ['websocket', 'polling'],
            reconnection: true,
            reconnectionAttempts: Infinity,
            reconnectionDelay: 1000,
            reconnectionDelayMax: 5000,
            timeout: 10000,
        });

        socketRef.current = socket;

        // Connection lifecycle
        socket.on('connect', () => {
            console.log('[Socket.IO] Connected:', socket.id);
            setIsConnected(true);
            setConnectionError(null);
        });

        socket.on('disconnect', (reason) => {
            console.log('[Socket.IO] Disconnected:', reason);
            setIsConnected(false);
        });

        socket.on('connect_error', (err) => {
            console.error('[Socket.IO] Connection error:', err.message);
            setIsConnected(false);
            setConnectionError(err.message);
        });

        // ★ Real-time broadcast listener ★
        socket.on('machine:update', (payload) => {
            console.log('[Socket.IO] machine:update received:', payload);
            setLastUpdate(payload);
        });

        // Cleanup
        return () => {
            socket.off('connect');
            socket.off('disconnect');
            socket.off('connect_error');
            socket.off('machine:update');
            socket.disconnect();
            socketRef.current = null;
        };
    }, []);

    // ── Fetch all machines via socket (returns a Promise) ────────────
    const fetchAllMachines = useCallback(() => {
        return new Promise((resolve, reject) => {
            const socket = socketRef.current;
            if (!socket || !socket.connected) {
                return reject(new Error('Socket not connected'));
            }

            // Use the acknowledgement callback pattern
            socket.emit('machine:getAll', {}, (response) => {
                if (response?.success) {
                    resolve(response.data);
                } else {
                    reject(new Error(response?.error?.message || 'Failed to fetch machines'));
                }
            });

            // Also listen for the event emission (fallback if server doesn't use callback)
            const timeout = setTimeout(() => {
                reject(new Error('Timeout: server did not respond'));
            }, 10000);

            const handler = (response) => {
                clearTimeout(timeout);
                if (response?.success) {
                    resolve(response.data);
                }
            };

            socket.once('machine:allMachines', handler);

            // Cleanup the one-off listener on timeout
            setTimeout(() => {
                socket.off('machine:allMachines', handler);
            }, 10500);
        });
    }, []);

    // ── Fetch dashboard for single machine ───────────────────────────
    const fetchDashboard = useCallback((machineId) => {
        return new Promise((resolve, reject) => {
            const socket = socketRef.current;
            if (!socket || !socket.connected) {
                return reject(new Error('Socket not connected'));
            }

            socket.emit('machine:getDashboard', { machineId }, (response) => {
                if (response?.success) {
                    resolve(response.data);
                } else {
                    reject(new Error(response?.error?.message || 'Failed to fetch dashboard'));
                }
            });
        });
    }, []);

    // ── Subscribe to a specific machine's room ──────────────────────
    const subscribeMachine = useCallback((machineId) => {
        const socket = socketRef.current;
        if (socket && socket.connected) {
            socket.emit('machine:subscribe', { machineId });
        }
    }, []);

    // ── Unsubscribe from a specific machine's room ──────────────────
    const unsubscribeMachine = useCallback((machineId) => {
        const socket = socketRef.current;
        if (socket && socket.connected) {
            socket.emit('machine:unsubscribe', { machineId });
        }
    }, []);

    return {
        socket: socketRef.current,
        isConnected,
        connectionError,
        lastUpdate,
        fetchAllMachines,
        fetchDashboard,
        subscribeMachine,
        unsubscribeMachine,
    };
}
