import { useState } from "react";

function Sidebar({
  users,
  selectedUser,
  setSelectedUser,
  onlineUsers,
}) {

  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) => {

    const keyword = search.toLowerCase();

    return (
      user.name.toLowerCase().includes(keyword) ||
      user.email.toLowerCase().includes(keyword)
    );

  });

  return (
    <div className="w-80 bg-white border-r flex flex-col">

      {/* Header */}
      <div className="p-4 border-b">
        <h1 className="text-2xl font-bold">
          💬 Realtime Chat
        </h1>
      </div>

      {/* Search */}
      <div className="p-4">
        <input
          type="text"
          placeholder="Search user..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Users */}
      <div className="flex-1 overflow-y-auto">

        {filteredUsers.length === 0 ? (

          <div className="text-center text-gray-500 mt-10">
            No users found
          </div>

        ) : (

          filteredUsers.map((user) => {

            const isOnline = onlineUsers.includes(user._id);

            return (

              <div
                key={user._id}
                onClick={() => setSelectedUser(user)}
                className={`flex items-center gap-3 p-4 cursor-pointer transition ${
                  selectedUser?._id === user._id
                    ? "bg-blue-100"
                    : "hover:bg-gray-100"
                }`}
              >

                {/* Avatar */}
                <div className="relative">

                  <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>

                  {/* Online Dot */}
                  <span
                    className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white ${
                      isOnline
                        ? "bg-green-500"
                        : "bg-gray-400"
                    }`}
                  ></span>

                </div>

                {/* User Details */}
                <div className="flex-1">

                  <h3 className="font-semibold">
                    {user.name}
                  </h3>

                  <p className="text-sm text-gray-500 truncate">
                    {user.email}
                  </p>

                  <p
                    className={`text-xs font-medium ${
                      isOnline
                        ? "text-green-600"
                        : "text-gray-500"
                    }`}
                  >
                    {isOnline ? "🟢 Online" : "⚪ Offline"}
                  </p>

                </div>

              </div>

            );

          })

        )}

      </div>

    </div>
  );
}

export default Sidebar;