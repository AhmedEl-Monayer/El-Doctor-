function UploadVideoModal({ groups, onClose, onSuccess }) {
  try {
    const [title, setTitle] = React.useState('');
    const [description, setDescription] = React.useState('');
    const [videoUrl, setVideoUrl] = React.useState('');
    const [thumbnail, setThumbnail] = React.useState('');
    const [groupId, setGroupId] = React.useState('');
    const [loading, setLoading] = React.useState(false);
    const [uploading, setUploading] = React.useState(false);

    const handleFileUpload = async () => {
      try {
        setUploading(true);
        const url = await uploadToCloudinary('video');
        setVideoUrl(url);
      } catch (error) {
        console.error('Upload error:', error);
        alert('فشل رفع الفيديو');
      } finally {
        setUploading(false);
      }
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      setLoading(true);
      try {
        if (groupId === 'all') {
          for (const group of groups) {
            await trickleCreateObject(`video:${group.objectId}`, {
              title,
              description,
              videoUrl,
              thumbnail,
              uploadedAt: new Date().toISOString()
            });
          }
        } else {
          await trickleCreateObject(`video:${groupId}`, {
            title,
            description,
            videoUrl,
            thumbnail,
            uploadedAt: new Date().toISOString()
          });
        }
        onSuccess();
        onClose();
      } catch (error) {
        console.error('Error uploading video:', error);
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={onClose}>
        <div className="card max-w-md w-full" onClick={(e) => e.stopPropagation()}>
          <h2 className="text-2xl font-bold mb-6">Upload Video</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">Select Group</label>
              <select
                value={groupId}
                onChange={(e) => setGroupId(e.target.value)}
                className="input-field"
                required
              >
                <option value="">Choose a group...</option>
                <option value="all">جميع المجموعات</option>
                {groups.map(group => (
                  <option key={group.objectId} value={group.objectId}>
                    {group.objectData.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">Video Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="input-field"
                placeholder="e.g., Introduction to Acids"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="input-field"
                rows="3"
                placeholder="Brief description of the video"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">Video</label>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  className="input-field flex-1"
                  placeholder="Enter URL or upload file"
                  required
                />
                <button
                  type="button"
                  onClick={handleFileUpload}
                  className="px-4 py-3 rounded-xl bg-gray-100 font-semibold hover:bg-gray-200"
                  disabled={uploading}
                >
                  {uploading ? 'Uploading...' : 'Upload'}
                </button>
              </div>
            </div>
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">Thumbnail Image URL (Optional)</label>
              <input
                type="url"
                value={thumbnail}
                onChange={(e) => setThumbnail(e.target.value)}
                className="input-field"
                placeholder="https://example.com/image.jpg"
              />
              <p className="text-xs text-gray-500 mt-1">Use an image from Unsplash or Pexels</p>
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={onClose} className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 font-semibold hover:bg-gray-50">
                Cancel
              </button>
              <button type="submit" className="flex-1 btn-primary" disabled={loading}>
                {loading ? 'Uploading...' : 'Upload Video'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('UploadVideoModal component error:', error);
    return null;
  }
}
