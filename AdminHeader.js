function AdminHeader({ onCreateTeacher }) {
  try {
    return (
      <header className="bg-white border-b border-gray-200" data-name="admin-header" data-file="components/AdminHeader.js">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary-color)] to-[var(--secondary-color)] flex items-center justify-center">
                <div className="icon-flask-conical text-lg text-white"></div>
              </div>
              <h1 className="text-lg font-bold">El-Doctor Chemistry Platform - Admin Dashboard</h1>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={onCreateTeacher} className="btn-primary text-sm flex items-center gap-2">
                <div className="icon-user-plus text-base"></div>
                إضافة معلم
              </button>
              <button onClick={() => window.location.href = 'about.html'} className="text-gray-600 hover:text-gray-900">
                <div className="icon-info text-xl"></div>
              </button>
              <button onClick={() => { localStorage.removeItem('eldoctor_user'); window.location.href = 'index.html'; }} className="text-gray-600 hover:text-gray-900">
                <div className="icon-log-out text-xl"></div>
              </button>
            </div>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('AdminHeader component error:', error);
    return null;
  }
}