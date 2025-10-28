function CreateGroupModal({ onClose, onSuccess }) {
  try {
    const [name, setName] = React.useState('');
    const [description, setDescription] = React.useState('');
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = async (e) => {
      e.preventDefault();
      setLoading(true);
      try {
        await trickleCreateObject('group', {
          name,
          description,
          studentCount: 0,
          videoCount: 0,
          createdAt: new Date().toISOString()
        });
        onSuccess();
        onClose();
      } catch (error) {
        console.error('Error creating group:', error);
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={onClose}>
        <div className="card max-w-md w-full" onClick={(e) => e.stopPropagation()}>
          <h2 className="text-2xl font-bold mb-6">Create New Group</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">Group Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field"
                placeholder="e.g., Chemistry 101"
                required
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="input-field"
                rows="3"
                placeholder="Group description"
                required
              />
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={onClose} className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 font-semibold hover:bg-gray-50">
                Cancel
              </button>
              <button type="submit" className="flex-1 btn-primary" disabled={loading}>
                {loading ? 'Creating...' : 'Create Group'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('CreateGroupModal component error:', error);
    return null;
  }
}