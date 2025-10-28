function ConfirmDialog({ title, message, onConfirm, onCancel }) {
  try {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={onCancel}>
        <div className="card max-w-md w-full" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
              <div className="icon-alert-triangle text-xl text-red-600"></div>
            </div>
            <h2 className="text-xl font-bold">{title}</h2>
          </div>
          <p className="text-gray-600 mb-6">{message}</p>
          <div className="flex gap-3">
            <button onClick={onCancel} className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 font-semibold hover:bg-gray-50">
              Cancel
            </button>
            <button onClick={onConfirm} className="flex-1 px-4 py-3 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700">
              Delete
            </button>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ConfirmDialog component error:', error);
    return null;
  }
}