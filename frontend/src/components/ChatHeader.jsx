import { useNavigate } from "react-router-dom";

function ChatHeader({
  selectedUser,
  typingUser,
}) {
  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem("user")
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const isTyping =
    selectedUser &&
    typingUser === selectedUser._id;

  return (
    <div className="bg-white border-b p-4 flex justify-between items-center">

      <div>

        <h2 className="text-xl font-bold">
          {selectedUser ? selectedUser.name : "Select a User"}
        </h2>

        {selectedUser ? (
          isTyping ? (
            <p className="text-sm text-green-600 animate-pulse">
              Typing...
            </p>
          ) : (
            <p className="text-sm text-gray-500">
              {selectedUser.email}
            </p>
          )
        ) : null}

      </div>

      <button
        onClick={handleLogout}
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
      >
        Logout
      </button>

    </div>
  );
}

export default ChatHeader;