import http from "http";
import { Server } from "socket.io";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import { ENV } from "./config/env.js";
import { tripSocket } from "./sockets/trip_socket.js";


const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });


io.on("connection", (socket) => {
  tripSocket(io, socket);
});

connectDB();
server.listen(ENV.PORT, () => console.log(`🚀 Server running on ${ENV.PORT}`));
