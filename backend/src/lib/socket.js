import {Server} from "socket.io";
import express from "express";
import * as http from "node:http";

const app = express()
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
             origin: "http://localhost:5173",
             methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
             credentials: true
         }
});

export function getReceiverSocketId(userId) {
    return userSocketMap[userId];
}
//storing online users
const userSocketMap = {};


io.on("connection", socket => {
    const userId = socket.handshake.query.userId;

    if(userId) userSocketMap[userId] = socket.id;

    io.emit("getOnlineUsers", Object.keys(userSocketMap));
    console.log("User connected", socket.id);

    socket.on("disconnect", () => {
        console.log("User disconnected", socket.id);
        delete userSocketMap[userId];
        io.emit("getOnlineUsers", Object.keys(userSocketMap));
    })
})

export {io, app, server};