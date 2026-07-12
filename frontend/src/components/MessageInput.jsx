import { useState, useRef } from "react";

function MessageInput({ socket, selectedUser }) {
  const [message, setMessage] = useState("");

  const typingTimeout = useRef(null);

  const handleChange = (e) => {
    const value = e.target.value;

    setMessage(value);

    if (!selectedUser) return;

    // Tell receiver that I'm typing
    socket.emit("typing", {
      receiverId: selectedUser._id,
    });

    // Reset timer
    clearTimeout(typingTimeout.current);

    // Stop typing after 1 second
    typingTimeout.current = setTimeout(() => {
      socket.emit("stopTyping", {
        receiverId: selectedUser._id,
      });
    }, 1000);
  };

  const handleSend = () => {
    if (!message.trim() || !selectedUser) return;

    socket.emit("sendMessage", {
      receiverId: selectedUser._id,
      text: message,
    });

    // Stop typing immediately
    socket.emit("stopTyping", {
      receiverId: selectedUser._id,
    });

    clearTimeout(typingTimeout.current);

    setMessage("");
  };

  return (
    <div className="bg-white border-t p-4 flex gap-3">

      <input
        type="text"
        placeholder="Type a message..."
        value={message}
        onChange={handleChange}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSend();
          }
        }}
        className="flex-1 border rounded-full px-5 py-3 outline-none"
      />

      <button
        onClick={handleSend}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-full"
      >
        Send
      </button>

    </div>
  );
}

export default MessageInput;