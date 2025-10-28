function TeacherHeader({ currentView, onViewChange, onCreateGroup, onUploadVideo, onUploadFile, onCreateStudent, onCreateTeacher }) {
  try {
    return (
      <header className="bg-white border-b border-gray-200" data-name="teacher-header" data-file="components/TeacherHeader.js">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary-color)] to-[var(--secondary-color)] flex items-center justify-center">
                <div className="icon-flask-conical text-lg text-white"></div>
              </div>
              <h1 className="text-lg font-bold">El-Doctor Chemistry Platform - Teacher Dashboard</h1>
            </div>

            <div className="flex items-center gap-3">
              <button onClick={() => onViewChange('groups')} className={`px-4 py-2 rounded-lg font-semibold transition-colors ${currentView === 'groups' ? 'bg-[var(--primary-color)] text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
                Groups
              </button>
              <button onClick={() => onViewChange('students')} className={`px-4 py-2 rounded-lg font-semibold transition-colors ${currentView === 'students' ? 'bg-[var(--primary-color)] text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
                Students
              </button>
              <button onClick={() => onViewChange('teachers')} className={`px-4 py-2 rounded-lg font-semibold transition-colors ${currentView === 'teachers' ? 'bg-[var(--primary-color)] text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
                Teachers
              </button>
              <button onClick={() => onViewChange('content')} className={`px-4 py-2 rounded-lg font-semibold transition-colors ${currentView === 'content' ? 'bg-[var(--primary-color)] text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
                Content
              </button>
              <div className="w-px h-8 bg-gray-200"></div>
              <button onClick={onCreateGroup} className="btn-primary text-sm flex items-center gap-2">
                <div className="icon-plus text-base"></div>
                Create Group
              </button>
              <button onClick={onUploadVideo} className="btn-primary text-sm flex items-center gap-2">
                <div className="icon-video text-base"></div>
                Upload Video
              </button>
              <button onClick={onUploadFile} className="btn-primary text-sm flex items-center gap-2">
                <div className="icon-file-text text-base"></div>
                Upload PDF
              </button>
              <button onClick={onCreateTeacher} className="btn-primary text-sm flex items-center gap-2">
                <div className="icon-users text-base"></div>
                Add Teacher
              </button>
              <button onClick={onCreateStudent} className="btn-primary text-sm flex items-center gap-2">
                <div className="icon-user-plus text-base"></div>
                Add Student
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
    console.error('TeacherHeader component error:', error);
    return null;
  }
}