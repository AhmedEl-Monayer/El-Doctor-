function EditTeacherModal({ teacher, onClose, onSuccess }) {
  try {
    const [name, setName] = React.useState(teacher.objectData.name);
    const [email, setEmail] = React.useState(teacher.objectData.email);
    const [phone, setPhone] = React.useState(teacher.objectData.phone || '');
    const [password, setPassword] = React.useState('');
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = async (e) => {
      e.preventDefault();
      setLoading(true);
      try {
        const updateData = { ...teacher.objectData, name, email, phone };
        if (password) updateData.password = password;
        await trickleUpdateObject('user', teacher.objectId, updateData);
        onSuccess();
        onClose();
      } catch (error) {
        console.error('Error updating teacher:', error);
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={onClose}>
        <div className="card max-w-md w-full" onClick={(e) => e.stopPropagation()}>
          <h2 className="text-2xl font-bold mb-6">تعديل المعلم</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">الاسم</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-field" required />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">البريد الإلكتروني</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" required />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">رقم الهاتف</label>
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="input-field" placeholder="اختياري" />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">كلمة المرور الجديدة (اتركه فارغاً للإبقاء على الحالية)</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-field" placeholder="اختياري" />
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
    console.error('EditTeacherModal component error:', error);
    return null;
  }
}