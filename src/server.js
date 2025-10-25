import dotenv from "dotenv";
import http from "http";
import app from "./app.js";
import connectDB from "./config/db.js";
import { initSocket } from "./sockets/index.js";

dotenv.config();
connectDB();

const port = process.env.PORT || 3000;
const server = http.createServer(app);

// Initialize Socket.IO
initSocket(server);

server.listen(port, "0.0.0.0", () => {
  console.log(`✅ Server running on port ${port}`);
});
