function AdminApp() {
  try {
    const [teachers, setTeachers] = React.useState([]);
    const [showCreateTeacher, setShowCreateTeacher] = React.useState(false);
    const [showEditTeacher, setShowEditTeacher] = React.useState(false);
    const [selectedTeacher, setSelectedTeacher] = React.useState(null);
    const [showConfirm, setShowConfirm] = React.useState(false);
    const [confirmAction, setConfirmAction] = React.useState(null);
    const [alert, setAlert] = React.useState(null);

    React.useEffect(() => {
      checkAdminAuth();
      loadTeachers();
    }, []);

    const loadTeachers = async () => {
      try {
        const result = await trickleListObjects('user', 100, true);
        const teacherList = result.items.filter(u => u.objectData.role === 'teacher');
        setTeachers(teacherList);
      } catch (error) {
        console.error('Error loading teachers:', error);
      }
    };

    const handleDeleteTeacher = async (teacher) => {
      setSelectedTeacher(teacher);
      setConfirmAction(() => async () => {
        try {
          await trickleDeleteObject('user', teacher.objectId);
          loadTeachers();
          setAlert({type: 'success', message: 'تم حذف المعلم بنجاح'});
        } catch (error) {
          setAlert({type: 'error', message: 'فشل حذف المعلم'});
        }
      });
      setShowConfirm(true);
    };

    return (
      <div className="min-h-screen bg-[var(--bg-light)]">
        <AdminHeader onCreateTeacher={() => setShowCreateTeacher(true)} />
        <main className="max-w-7xl mx-auto px-4 py-8">
          {alert && <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
          <h2 className="text-2xl font-bold mb-6">المعلمين</h2>
          <div className="space-y-4">
            {teachers.map(teacher => (
              <div key={teacher.objectId} className="card flex items-center justify-between hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                    <div className="icon-user text-xl text-green-600"></div>
                  </div>
                  <div>
                    <h3 className="font-bold">{teacher.objectData.name}</h3>
                    <p className="text-sm text-gray-600">{teacher.objectData.email}</p>
                    {teacher.objectData.phone && <p className="text-sm text-gray-600">{teacher.objectData.phone}</p>}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setSelectedTeacher(teacher); setShowEditTeacher(true); }} className="text-blue-600 hover:text-blue-800">
                    <div className="icon-edit text-lg"></div>
                  </button>
                  <button onClick={() => handleDeleteTeacher(teacher)} className="text-red-600 hover:text-red-800">
                    <div className="icon-trash-2 text-lg"></div>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
        {showCreateTeacher && <CreateTeacherModal onClose={() => setShowCreateTeacher(false)} onSuccess={() => { loadTeachers(); setAlert({type: 'success', message: 'تم إنشاء حساب المعلم بنجاح'}); }} />}
        {showEditTeacher && selectedTeacher && <EditTeacherModal teacher={selectedTeacher} onClose={() => { setShowEditTeacher(false); setSelectedTeacher(null); }} onSuccess={() => { loadTeachers(); setAlert({type: 'success', message: 'تم تحديث المعلم بنجاح'}); }} />}
        {showConfirm && <ConfirmDialog title="تأكيد الحذف" message="هل أنت متأكد من حذف هذا العنصر؟ لا يمكن التراجع عن هذا الإجراء." onConfirm={() => { confirmAction(); setShowConfirm(false); }} onCancel={() => setShowConfirm(false)} />}
      </div>
    );
  } catch (error) {
    console.error('AdminApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AdminApp />);