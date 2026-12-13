import { Server } from "socket.io";

import Ludo from "../games/Ludo/Ludo.js";
import SnakeAndLadder from "../games/SnakeAndLadder.js";
/**
 * Boots the shared socket.io server and routes each connection to the
 * correct per-game module based on the 'join-games-server' handshake.
 *
 * Adding a new game later = add one case here + one file in /games.
 */
export function initSocket(server) {
  const io = new Server(server, {
    cors: {
        origin: [
            "http://localhost:5173",
            "https://client-ten-gray-68.vercel.app"
        ],
        methods: ["GET", "POST"],
        credentials: true
    },

    transports: ["websocket"],
    pingInterval: 25000,
    pingTimeout: 20000
});

  io.on("connection", (socket) => {
    console.log("Connected:", socket.id);
    console.log("Socket connected:", socket.id);

    socket.on("join-games-server", (data = {}) => {
      console.log('data')
      switch (data.game) {
        case "SnakeAndLadder":
          SnakeAndLadder(io, socket, data);
          break;

        case "Ludo":
          Ludo(io, socket, data);
          break;

        default:
          console.warn(`Unknown game requested by ${socket.id}:`, data.game);
      }
    });

    
    socket.on("disconnect", () => {
      console.log("Disconnected:", socket.id);
      // Per-game cleanup (rooms, matchmaking queues, DB persistence)
      // lives inside each game module's own 'disconnect' handler.
    });
  });

  return io;
}