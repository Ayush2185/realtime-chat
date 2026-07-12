function MessageBubble({
  message,
  own,
  onDelete,
}) {
  return (
    <div
      className={`flex ${
        own ? "justify-end" : "justify-start"
      } mb-3`}
    >
      <div
        className={`relative max-w-sm px-4 py-3 rounded-2xl ${
          message.isDeleted
            ? "bg-gray-300 text-gray-700 italic"
            : own
            ? "bg-blue-600 text-white"
            : "bg-white border"
        }`}
      >

        {/* Three Dot Menu */}
        {own && !message.isDeleted && (
          <button
            onClick={() => onDelete(message._id)}
            className={`absolute top-2 right-2 text-lg ${
              own
                ? "text-white hover:text-gray-200"
                : "text-gray-600 hover:text-black"
            }`}
          >
            ⋮
          </button>
        )}

        {/* Message */}
        <p className="pr-6 break-words">
          {message.isDeleted
            ? "🚫 This message was deleted"
            : message.text}
        </p>

      </div>
    </div>
  );
}

export default MessageBubble;