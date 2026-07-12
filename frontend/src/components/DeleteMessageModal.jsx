function DeleteMessageModal({
  open,
  onClose,
  onConfirm,
}) {

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">

      <div className="bg-white w-[380px] rounded-2xl shadow-2xl p-6 animate-[fadeIn_.2s_ease]">

        <h2 className="text-2xl font-bold text-gray-800">
          Delete Message
        </h2>

        <p className="mt-3 text-gray-600">
          Are you sure you want to delete this message for everyone?
        </p>

        <div className="flex justify-end gap-3 mt-8">

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white transition"
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}

export default DeleteMessageModal;