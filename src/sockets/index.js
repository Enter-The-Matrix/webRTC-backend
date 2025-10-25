import { Server } from "socket.io";

let io;

export const initSocket = (server) => {
  try {
    io = new Server(server, {
      cors: { origin: "*", methods: ["GET", "POST"] },
      transports: ["websocket", "polling"],
    });

    io.on("connection", (socket) => {
      console.log(`[CONNECTED] Client ID: ${socket.id}`);

      socket.onAny((event, ...args) => {
        console.log(`📨 [SOCKET EVENT] '${event}' from ${socket.id}`, args);
      });

      // JOIN ROOM
      socket.on("joinRoom", (room) => {
        socket.join(room);
        console.log(`✅ [ROOM JOIN] Socket ${socket.id} joined '${room}'`);
      });

      // LEAVE ROOM
      socket.on("leaveRoom", (room) => {
        socket.leave(room);
        console.log(`🚪 Socket ${socket.id} left '${room}'`);
      });

      // CHAT MESSAGES
      socket.on("sendMessage", ({ room, message, sender }) => {
        socket.to(room).emit("receiveMessage", { message, sender });
      });

      // CALL REQUEST
      socket.on("callRequest", ({ room, caller }) => {
        socket.to(room).emit("incomingCall", { caller });
      });

      // WEBRTC SIGNALING
      socket.on("offer", ({ room, offer }) => {
        socket.to(room).emit("offer", { roomName: room, offer });
      });

      socket.on("answer", ({ room, answer }) => {
        socket.to(room).emit("answer", { roomName: room, answer });
      });

      socket.on("iceCandidate", ({ room, candidate }) => {
        socket.to(room).emit("iceCandidate", { roomName: room, candidate });
      });

      // CALL END
      socket.on("callEnded", ({ room }) => {
        socket.to(room).emit("callEnded");
      });

      socket.on("disconnect", (reason) =>
        console.log(`❌ [DISCONNECTED] Socket ${socket.id}, Reason: ${reason}`)
      );

      socket.on("error", (err) =>
        console.error(`🚨 [ERROR] Socket ${socket.id}:`, err.message)
      );
    });

    console.log("✅ Socket.IO server successfully initialized.");
  } catch (error) {
    console.error("🚨 [INIT ERROR] Failed to initialize Socket.IO:", error.message);
  }
};

export const getIO = () => {
  if (!io) throw new Error("❌ Socket.IO not initialized!");
  return io;
};
