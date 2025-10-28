function EditStudentModal({ student, groups, onClose, onSuccess }) {
  try {
    const [name, setName] = React.useState(student.objectData.name);
    const [email, setEmail] = React.useState(student.objectData.email);
    const [phone, setPhone] = React.useState(student.objectData.phone || '');
    const [password, setPassword] = React.useState('');
    const [groupId, setGroupId] = React.useState(student.objectData.groupId);
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = async (e) => {
      e.preventDefault();
      setLoading(true);
      try {
        const updateData = {
          ...student.objectData,
          name,
          email,
          phone,
          groupId
        };
        if (password) {
          updateData.password = password;
        }
        await trickleUpdateObject('user', student.objectId, updateData);
        onSuccess();
        onClose();
      } catch (error) {
        console.error('Error updating student:', error);
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={onClose}>
        <div className="card max-w-md w-full" onClick={(e) => e.stopPropagation()}>
          <h2 className="text-2xl font-bold mb-6">Edit Student</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-field" required />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" required />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">Phone</label>
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="input-field" placeholder="Optional" />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">New Password (leave empty to keep current)</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-field" placeholder="Optional" />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">Group</label>
              <select value={groupId} onChange={(e) => setGroupId(e.target.value)} className="input-field" required>
                {groups.map(group => (
                  <option key={group.objectId} value={group.objectId}>{group.objectData.name}</option>
                ))}
              </select>
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={onClose} className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 font-semibold hover:bg-gray-50">Cancel</button>
              <button type="submit" className="flex-1 btn-primary" disabled={loading}>{loading ? 'Saving...' : 'Save Changes'}</button>
            </div>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('EditStudentModal component error:', error);
    return null;
  }
}