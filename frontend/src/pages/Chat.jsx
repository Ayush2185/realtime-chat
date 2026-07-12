import { useEffect, useState } from "react";
import api from "../services/api";
import socket from "../socket/socket";

import Sidebar from "../components/Sidebar";
import ChatHeader from "../components/ChatHeader";
import MessageList from "../components/MessageList";
import MessageInput from "../components/MessageInput";
import DeleteMessageModal from "../components/DeleteMessageModal";

function Chat() {

  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [typingUser, setTypingUser] = useState(null);

  // NEW
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedMessageId, setSelectedMessageId] = useState(null);

  useEffect(() => {

    fetchUsers();

    const token = localStorage.getItem("token");

    socket.auth = { token };

    if (!socket.connected) socket.connect();

    socket.on("receiveMessage", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    socket.on("messageSent", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    socket.on("onlineUsers", (users) => {
      setOnlineUsers(users);
    });

    socket.on("typing", ({ senderId }) => {
      setTypingUser(senderId);
    });

    socket.on("stopTyping", () => {
      setTypingUser(null);
    });

    socket.on("messageDeleted", (updatedMessage) => {

      setMessages((prev) =>
        prev.map((msg) =>
          msg._id === updatedMessage._id
            ? updatedMessage
            : msg
        )
      );

    });

    return () => {

      socket.off("receiveMessage");
      socket.off("messageSent");
      socket.off("onlineUsers");
      socket.off("typing");
      socket.off("stopTyping");
      socket.off("messageDeleted");

    };

  }, []);

  useEffect(() => {

    if (selectedUser) {
      fetchMessages(selectedUser._id);
    }

  }, [selectedUser]);

  const fetchUsers = async () => {

    const res = await api.get("/users");

    setUsers(res.data);

    if (res.data.length > 0) {
      setSelectedUser(res.data[0]);
    }

  };

  const fetchMessages = async (receiverId) => {

    const res = await api.get(`/messages/${receiverId}`);

    setMessages(res.data);

  };

  // Open Modal
  const handleDelete = (messageId) => {

    setSelectedMessageId(messageId);

    setShowDeleteModal(true);

  };

  // Confirm Delete
  const confirmDelete = () => {

    socket.emit("deleteMessage", {
      messageId: selectedMessageId,
    });

    setShowDeleteModal(false);

    setSelectedMessageId(null);

  };

  return (
    <div className="h-screen flex bg-gray-100">

      <Sidebar
        users={users}
        selectedUser={selectedUser}
        setSelectedUser={setSelectedUser}
        onlineUsers={onlineUsers}
      />

      <div className="flex flex-col flex-1">

        <ChatHeader
          selectedUser={selectedUser}
          typingUser={typingUser}
        />

        <MessageList
          messages={messages}
          onDelete={handleDelete}
        />

        <MessageInput
          socket={socket}
          selectedUser={selectedUser}
        />

      </div>

      <DeleteMessageModal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={confirmDelete}
      />

    </div>
  );
}

export default Chat;