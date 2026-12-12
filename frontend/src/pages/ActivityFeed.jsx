import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";

const ActivityFeed = () => {

    const [activities, setActivities] = useState([]);
    const [connected, setConnected] = useState(false);
    const [socketId, setSocketId] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {

        // Connect to backend Socket.io - cookie is sent automatically
       const socket = io(
    import.meta.env.VITE_SOCKET_URL || "http://localhost:5000",
    {
        withCredentials: true
    }
);

        socket.on("connect", () => {
            setConnected(true);
            setSocketId(socket.id);
            setError("");
            console.log("Socket connected, ID:", socket.id);
        });

        socket.on("connect_error", (err) => {
            setConnected(false);
            setSocketId("");
            setError("Could not connect. Please log in first.");
        });

        // Load recent activity history on first connect
        socket.on("activity_history", (data) => {
            setActivities(data);
        });

        // Receive new activities in real time
        socket.on("new_activity", (activity) => {
            setActivities((prev) => [...prev, activity]);
        });

        socket.on("disconnect", () => {
            setConnected(false);
        });

        // Cleanup on unmount
        return () => {
            socket.disconnect();
        };

    }, []);

    // Format timestamp to readable string
    const formatTime = (timestamp) => {
        return new Date(timestamp).toLocaleString();
    };

    // Pick a label colour based on action type
    const getActionStyle = (action) => {
        if (action === "furniture_added") return "text-green-600";
        if (action === "furniture_updated") return "text-blue-600";
        if (action === "furniture_deleted") return "text-red-600";
        if (action === "user_login") return "text-purple-600";
        return "text-gray-600";
    };

    return (
        <div className="p-5 flex-1">

            <h1 className="text-2xl font-bold mb-2">
                Workspace Activity Feed
            </h1>

            <p className="text-gray-500 mb-4 text-sm">
                Status: {connected
                    ? <span className="text-green-600 font-medium">Live</span>
                    : <span className="text-red-500 font-medium">Disconnected</span>
                }
                {socketId && (
                    <span className="ml-2 text-gray-400">
                        Socket ID: <span className="font-mono">{socketId}</span>
                    </span>
                )}
            </p>

            {error && (
                <p className="text-red-500 mb-4">{error}</p>
            )}

            {activities.length === 0 && !error && (
                <p className="text-gray-500">No activity yet.</p>
            )}

            <div className="flex flex-col gap-3">
                {[...activities].reverse().map((item) => (
                    <div
                        key={item._id}
                        className="bg-white shadow-md rounded-lg p-4"
                    >
                        <p className={`font-semibold ${getActionStyle(item.action)}`}>
                            {item.action.replace(/_/g, " ").toUpperCase()}
                        </p>

                        <p className="text-gray-700 mt-1">
                            {item.description}
                        </p>

                        <p className="text-gray-400 text-sm mt-1">
                            By {item.userName} &middot; {formatTime(item.createdAt)}
                        </p>
                    </div>
                ))}
            </div>

        </div>
    );

};

export default ActivityFeed;
