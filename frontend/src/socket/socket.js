import { io } from "socket.io-client";

const socket = io("https://realtime-chat-b182.onrender.com", {
  autoConnect: false,
});

export default socket;
