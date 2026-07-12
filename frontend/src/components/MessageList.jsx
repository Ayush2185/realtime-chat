import MessageBubble from "./MessageBubble";

function MessageList({
  messages,
  onDelete,
}) {

  const currentUser = JSON.parse(
    localStorage.getItem("user")
  );

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3">

      {messages.map((message) => (

        <MessageBubble
          key={message._id}
          message={message}
          own={message.sender === currentUser.id}
          onDelete={onDelete}
        />

      ))}

    </div>
  );
}

export default MessageList;