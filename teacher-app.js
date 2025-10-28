function TeacherApp() {
  try {
    const [currentView, setCurrentView] = React.useState('groups');
    const [showCreateGroup, setShowCreateGroup] = React.useState(false);
    const [showUploadVideo, setShowUploadVideo] = React.useState(false);
    const [showUploadFile, setShowUploadFile] = React.useState(false);
    const [showCreateStudent, setShowCreateStudent] = React.useState(false);
    const [showCreateTeacher, setShowCreateTeacher] = React.useState(false);
    const [showEditGroup, setShowEditGroup] = React.useState(false);
    const [showEditStudent, setShowEditStudent] = React.useState(false);
    const [showEditTeacher, setShowEditTeacher] = React.useState(false);
    const [showEditVideo, setShowEditVideo] = React.useState(false);
    const [showEditFile, setShowEditFile] = React.useState(false);
    const [showConfirm, setShowConfirm] = React.useState(false);
    const [selectedVideo, setSelectedVideo] = React.useState(null);
    const [selectedFile, setSelectedFile] = React.useState(null);
    const [selectedGroup, setSelectedGroup] = React.useState(null);
    const [selectedStudent, setSelectedStudent] = React.useState(null);
    const [selectedTeacher, setSelectedTeacher] = React.useState(null);
    const [confirmAction, setConfirmAction] = React.useState(null);
    const [groups, setGroups] = React.useState([]);
    const [students, setStudents] = React.useState([]);
    const [teachers, setTeachers] = React.useState([]);
    const [videos, setVideos] = React.useState([]);
    const [files, setFiles] = React.useState([]);
    const [alert, setAlert] = React.useState(null);

    React.useEffect(() => {
      checkTeacherAuth();
      loadGroups();
      loadStudents();
      loadTeachers();
      if (currentView === 'content') {
        loadAllContent();
      }
    }, [currentView]);

    const loadGroups = async () => {
      try {
        const result = await trickleListObjects('group', 50, true);
        setGroups(result.items);
      } catch (error) {
        console.error('Error loading groups:', error);
      }
    };

    const loadStudents = async () => {
      try {
        const result = await trickleListObjects('user', 100, true);
        const studentList = result.items.filter(u => u.objectData.role === 'student');
        setStudents(studentList);
      } catch (error) {
        console.error('Error loading students:', error);
      }
    };

    const loadTeachers = async () => {
      try {
        const result = await trickleListObjects('user', 100, true);
        const teacherList = result.items.filter(u => u.objectData.role === 'teacher');
        setTeachers(teacherList);
      } catch (error) {
        console.error('Error loading teachers:', error);
      }
    };

    const loadAllContent = async () => {
      try {
        const allVideos = [];
        const allFiles = [];
        for (const group of groups) {
          const videosResult = await trickleListObjects(`video:${group.objectId}`, 50, true);
          videosResult.items.forEach(v => {
            allVideos.push({...v, groupName: group.objectData.name, groupId: group.objectId});
          });
          const filesResult = await trickleListObjects(`file:${group.objectId}`, 50, true);
          filesResult.items.forEach(f => {
            allFiles.push({...f, groupName: group.objectData.name, groupId: group.objectId});
          });
        }
        setVideos(allVideos);
        setFiles(allFiles);
      } catch (error) {
        console.error('Error loading content:', error);
      }
    };

    const handleDeleteGroup = async (group) => {
      setSelectedGroup(group);
      setConfirmAction(() => async () => {
        try {
          await trickleDeleteObject('group', group.objectId);
          loadGroups();
          setAlert({type: 'success', message: 'Group deleted successfully'});
        } catch (error) {
          setAlert({type: 'error', message: 'Failed to delete group'});
        }
      });
      setShowConfirm(true);
    };

    const handleDeleteStudent = async (student) => {
      setSelectedStudent(student);
      setConfirmAction(() => async () => {
        try {
          await trickleDeleteObject('user', student.objectId);
          loadStudents();
          setAlert({type: 'success', message: 'Student deleted successfully'});
        } catch (error) {
          setAlert({type: 'error', message: 'Failed to delete student'});
        }
      });
      setShowConfirm(true);
    };

    const handleDeleteTeacher = async (teacher) => {
      setSelectedTeacher(teacher);
      setConfirmAction(() => async () => {
        try {
          await trickleDeleteObject('user', teacher.objectId);
          loadTeachers();
          setAlert({type: 'success', message: 'Teacher deleted successfully'});
        } catch (error) {
          setAlert({type: 'error', message: 'Failed to delete teacher'});
        }
      });
      setShowConfirm(true);
    };

    const handleDeleteVideo = async (video) => {
      setSelectedVideo(video);
      setConfirmAction(() => async () => {
        try {
          await trickleDeleteObject(`video:${video.groupId}`, video.objectId);
          loadAllContent();
          setAlert({type: 'success', message: 'Video deleted successfully'});
        } catch (error) {
          setAlert({type: 'error', message: 'Failed to delete video'});
        }
      });
      setShowConfirm(true);
    };

    const handleDeleteFile = async (file) => {
      setSelectedFile(file);
      setConfirmAction(() => async () => {
        try {
          await trickleDeleteObject(`file:${file.groupId}`, file.objectId);
          loadAllContent();
          setAlert({type: 'success', message: 'File deleted successfully'});
        } catch (error) {
          setAlert({type: 'error', message: 'Failed to delete file'});
        }
      });
      setShowConfirm(true);
    };

    return (
      <div className="min-h-screen bg-[var(--bg-light)]">
        <TeacherHeader 
          currentView={currentView}
          onViewChange={setCurrentView}
          onCreateGroup={() => setShowCreateGroup(true)}
          onUploadVideo={() => setShowUploadVideo(true)}
          onUploadFile={() => setShowUploadFile(true)}
          onCreateStudent={() => setShowCreateStudent(true)}
          onCreateTeacher={() => setShowCreateTeacher(true)}
        />

        <main className="max-w-7xl mx-auto px-4 py-8">
          {alert && <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
          
          {currentView === 'groups' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {groups.map(group => (
                <div key={group.objectId} className="card hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">{group.objectData.name}</h3>
                      <p className="text-sm text-gray-600">{group.objectData.description}</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                      <div className="icon-users text-xl text-purple-600"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-4 text-sm text-gray-600">
                      <span>{group.objectData.studentCount || 0} students</span>
                      <span>{group.objectData.videoCount || 0} videos</span>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => { setSelectedGroup(group); setShowEditGroup(true); }} className="text-blue-600 hover:text-blue-800">
                        <div className="icon-edit text-lg"></div>
                      </button>
                      <button onClick={() => handleDeleteGroup(group)} className="text-red-600 hover:text-red-800">
                        <div className="icon-trash-2 text-lg"></div>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {currentView === 'students' && (
            <div className="space-y-4">
              {students.map(student => (
                <div key={student.objectId} className="card flex items-center justify-between hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                      <div className="icon-user text-xl text-blue-600"></div>
                    </div>
                    <div>
                      <h3 className="font-bold">{student.objectData.name}</h3>
                      <p className="text-sm text-gray-600">{student.objectData.email}</p>
                      {student.objectData.phone && (
                        <p className="text-sm text-gray-600">{student.objectData.phone}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => { setSelectedStudent(student); setShowEditStudent(true); }} className="text-blue-600 hover:text-blue-800">
                      <div className="icon-edit text-lg"></div>
                    </button>
                    <button onClick={() => handleDeleteStudent(student)} className="text-red-600 hover:text-red-800">
                      <div className="icon-trash-2 text-lg"></div>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {currentView === 'content' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Videos</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {videos.map(video => (
                  <div key={video.objectId} className="card">
                    <div className="aspect-video bg-gradient-to-br from-purple-100 to-blue-100 rounded-xl mb-3 flex items-center justify-center overflow-hidden relative">
                      {video.objectData.thumbnail ? (
                        <>
                          <img src={video.objectData.thumbnail} alt={video.objectData.title} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                            <div className="icon-video text-4xl text-white"></div>
                          </div>
                        </>
                      ) : (
                        <div className="icon-video text-4xl text-[var(--primary-color)]"></div>
                      )}
                    </div>
                    <h3 className="font-bold mb-1">{video.objectData.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{video.groupName}</p>
                    <div className="flex gap-2">
                      <button onClick={() => { setSelectedVideo(video); setShowEditVideo(true); }} className="flex-1 px-3 py-2 bg-blue-100 text-blue-600 rounded-lg text-sm font-semibold hover:bg-blue-200">Edit</button>
                      <button onClick={() => handleDeleteVideo(video)} className="flex-1 px-3 py-2 bg-red-100 text-red-600 rounded-lg text-sm font-semibold hover:bg-red-200">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
              <h2 className="text-2xl font-bold mb-4">Files</h2>
              <div className="space-y-3">
                {files.map(file => (
                  <div key={file.objectId} className="card flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {file.objectData.thumbnail ? (
                        <img src={file.objectData.thumbnail} alt={file.objectData.name} className="w-12 h-12 rounded-xl object-cover" />
                      ) : (
                        <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
                          <div className="icon-file-text text-xl text-red-600"></div>
                        </div>
                      )}
                      <div>
                        <h3 className="font-semibold">{file.objectData.name}</h3>
                        <p className="text-sm text-gray-600">{file.groupName}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => { setSelectedFile(file); setShowEditFile(true); }} className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg text-sm font-semibold hover:bg-blue-200">Edit</button>
                      <button onClick={() => handleDeleteFile(file)} className="px-4 py-2 bg-red-100 text-red-600 rounded-lg text-sm font-semibold hover:bg-red-200">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentView === 'teachers' && (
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
                      {teacher.objectData.phone && (
                        <p className="text-sm text-gray-600">{teacher.objectData.phone}</p>
                      )}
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
          )}
        </main>

        {showCreateGroup && (
          <CreateGroupModal 
            onClose={() => setShowCreateGroup(false)}
            onSuccess={() => { loadGroups(); setAlert({type: 'success', message: 'Group created successfully'}); }}
          />
        )}

        {showUploadVideo && (
          <UploadVideoModal 
            groups={groups}
            onClose={() => setShowUploadVideo(false)}
            onSuccess={() => setAlert({type: 'success', message: 'Video uploaded successfully'})}
          />
        )}

        {showUploadFile && (
          <UploadFileModal 
            groups={groups}
            onClose={() => setShowUploadFile(false)}
            onSuccess={() => setAlert({type: 'success', message: 'File uploaded successfully'})}
          />
        )}

        {showCreateStudent && (
          <CreateStudentModal 
            groups={groups}
            onClose={() => setShowCreateStudent(false)}
            onSuccess={() => { loadStudents(); setAlert({type: 'success', message: 'Student account created successfully'}); }}
          />
        )}

        {showEditGroup && selectedGroup && (
          <EditGroupModal 
            group={selectedGroup}
            onClose={() => { setShowEditGroup(false); setSelectedGroup(null); }}
            onSuccess={() => { loadGroups(); setAlert({type: 'success', message: 'Group updated successfully'}); }}
          />
        )}

        {showEditStudent && selectedStudent && (
          <EditStudentModal 
            student={selectedStudent}
            groups={groups}
            onClose={() => { setShowEditStudent(false); setSelectedStudent(null); }}
            onSuccess={() => { loadStudents(); setAlert({type: 'success', message: 'Student updated successfully'}); }}
          />
        )}

        {showCreateTeacher && (
          <CreateTeacherModal 
            onClose={() => setShowCreateTeacher(false)}
            onSuccess={() => { loadTeachers(); setAlert({type: 'success', message: 'Teacher account created successfully'}); }}
          />
        )}

        {showEditTeacher && selectedTeacher && (
          <EditTeacherModal 
            teacher={selectedTeacher}
            onClose={() => { setShowEditTeacher(false); setSelectedTeacher(null); }}
            onSuccess={() => { loadTeachers(); setAlert({type: 'success', message: 'Teacher updated successfully'}); }}
          />
        )}

        {showEditVideo && selectedVideo && (
          <EditVideoModal 
            video={selectedVideo}
            onClose={() => { setShowEditVideo(false); setSelectedVideo(null); }}
            onSuccess={() => { loadAllContent(); setAlert({type: 'success', message: 'Video updated successfully'}); }}
          />
        )}

        {showEditFile && selectedFile && (
          <EditFileModal 
            file={selectedFile}
            onClose={() => { setShowEditFile(false); setSelectedFile(null); }}
            onSuccess={() => { loadAllContent(); setAlert({type: 'success', message: 'File updated successfully'}); }}
          />
        )}

        {showConfirm && (
          <ConfirmDialog 
            title="Confirm Delete"
            message="Are you sure you want to delete this item? This action cannot be undone."
            onConfirm={() => { confirmAction(); setShowConfirm(false); }}
            onCancel={() => setShowConfirm(false)}
          />
        )}
      </div>
    );
  } catch (error) {
    console.error('TeacherApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<TeacherApp />);