function EditFileModal({ file, onClose, onSuccess }) {
  try {
    const [name, setName] = React.useState(file.objectData.name);
    const [description, setDescription] = React.useState(file.objectData.description);
    const [url, setUrl] = React.useState(file.objectData.url);
    const [thumbnail, setThumbnail] = React.useState(file.objectData.thumbnail || '');
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = async (e) => {
      e.preventDefault();
      setLoading(true);
      try {
        await trickleUpdateObject(`file:${file.groupId}`, file.objectId, {
          ...file.objectData,
          name,
          description,
          url,
          thumbnail
        });
        onSuccess();
        onClose();
      } catch (error) {
        console.error('Error updating file:', error);
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={onClose}>
        <div className="card max-w-md w-full" onClick={(e) => e.stopPropagation()}>
          <h2 className="text-2xl font-bold mb-6">تعديل الملف</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">الاسم</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-field" required />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">الوصف</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="input-field" rows="3" required />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">رابط الملف</label>
              <input type="url" value={url} onChange={(e) => setUrl(e.target.value)} className="input-field" required />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">رابط صورة الغلاف (اختياري)</label>
              <input type="url" value={thumbnail} onChange={(e) => setThumbnail(e.target.value)} className="input-field" placeholder="https://..." />
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={onClose} className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 font-semibold hover:bg-gray-50">إلغاء</button>
              <button type="submit" className="flex-1 btn-primary" disabled={loading}>{loading ? 'جاري الحفظ...' : 'حفظ التغييرات'}</button>
            </div>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('EditFileModal component error:', error);
    return null;
  }
}