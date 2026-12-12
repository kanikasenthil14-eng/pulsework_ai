import React, { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";
import { Button } from "../components/ui/button";

const WorkspaceChat = () => {

    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [connected, setConnected] = useState(false);
    const [socketId, setSocketId] = useState("");
    const [error, setError] = useState("");

    // Keep a ref to the socket so we can emit from the send handler
    const socketRef = useRef(null);

    // Keep a ref to the bottom of the message list for auto-scroll
    const bottomRef = useRef(null);

    // Get current user from localStorage
    const storedUser = localStorage.getItem("user");
    const currentUser = storedUser ? JSON.parse(storedUser) : null;

    useEffect(() => {

        // Connect to backend Socket.io - cookie is sent automatically
       const socket = io(
    import.meta.env.VITE_SOCKET_URL || "http://localhost:5000",
    {
        withCredentials: true
    }
);

        socketRef.current = socket;

        socket.on("connect", () => {
            setConnected(true);
            setSocketId(socket.id);
            setError("");
            console.log("Socket connected, ID:", socket.id);
        });

        socket.on("connect_error", () => {
            setConnected(false);
            setSocketId("");
            setError("Could not connect. Please log in first.");
        });

        // Load recent chat history on first connect
        socket.on("chat_history", (data) => {
            setMessages(data);
        });

        // Receive new messages in real time
        socket.on("new_message", (msg) => {
            setMessages((prev) => [...prev, msg]);
        });

        socket.on("disconnect", () => {
            setConnected(false);
        });

        return () => {
            socket.disconnect();
        };

    }, []);

    // Auto-scroll to bottom when messages update
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = () => {

        if (!input.trim()) return;

        if (!socketRef.current?.connected) {
            setError("Not connected. Please log in first.");
            return;
        }

        // Emit message to backend
        socketRef.current.emit("send_message", { message: input.trim() });
        setInput("");

    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const formatTime = (timestamp) => {
        return new Date(timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    return (
        <div className="p-5 flex-1 flex flex-col" style={{ maxHeight: "calc(100vh - 80px)" }}>

            <h1 className="text-2xl font-bold mb-2">
                Workspace Chat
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
                <p className="text-red-500 mb-3">{error}</p>
            )}

            {/* Message list */}
            <div className="flex-1 overflow-y-auto flex flex-col gap-3 mb-4 pr-1">

                {messages.length === 0 && !error && (
                    <p className="text-gray-500">No messages yet. Say hello!</p>
                )}

                {messages.map((msg) => {

                    const isMe = currentUser && msg.senderId === currentUser.id;

                    return (
                        <div
                            key={msg._id}
                            className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                        >
                            <div className={`bg-white shadow-md rounded-lg p-3 max-w-xs ${isMe ? "bg-blue-50" : ""}`}>
                                <p className="text-xs text-gray-400 mb-1">
                                    {isMe ? "You" : msg.senderName} &middot; {formatTime(msg.createdAt)}
                                </p>
                                <p className="text-gray-800">{msg.message}</p>
                            </div>
                        </div>
                    );

                })}

                <div ref={bottomRef} />

            </div>

            {/* Input area */}
            <div className="flex gap-2">
                <input
                    type="text"
                    className="border p-2 rounded flex-1"
                    placeholder="Type a message..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    maxLength={500}
                    disabled={!connected}
                />

                <Button onClick={handleSend} disabled={!connected || !input.trim()}>
                    Send
                </Button>
            </div>

        </div>
    );

};

export default WorkspaceChat;
