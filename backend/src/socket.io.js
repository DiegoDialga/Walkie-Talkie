import {Server} from "socket.io";
import express from "express";
import * as http from "node:http";
import cors from "cors";

const app = express()
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
             origin: "http://localhost:5173",
             methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
             credentials: true
         }
});
//storing online users
const userSocketMap = {};


io.on("connection", socket => {
    const userId = socket.handshake.query.userId;
    console.log("User connected", socket.id);

    socket.on("disconnect", () => {
        console.log("User disconnected", socket.id);
    })
})

export {io, app, server};