function StudentApp() {
  try {
    const [videos, setVideos] = React.useState([]);
    const [files, setFiles] = React.useState([]);
    const [groupInfo, setGroupInfo] = React.useState(null);
    const [currentView, setCurrentView] = React.useState('videos');

    React.useEffect(() => {
      checkStudentAuth();
      loadStudentData();
    }, []);

    const loadStudentData = async () => {
      try {
        const user = getCurrentUser();
        if (user && user.groupId) {
          const group = await trickleGetObject('group', user.groupId);
          setGroupInfo(group.objectData);
          
          const videosResult = await trickleListObjects(`video:${user.groupId}`, 50, true);
          setVideos(videosResult.items);
          
          const filesResult = await trickleListObjects(`file:${user.groupId}`, 50, true);
          setFiles(filesResult.items);
        }
      } catch (error) {
        console.error('Error loading student data:', error);
      }
    };

    return (
      <div className="min-h-screen bg-[var(--bg-light)]">
        <StudentHeader 
          currentView={currentView}
          onViewChange={setCurrentView}
          groupName={groupInfo?.name}
        />

        <main className="max-w-7xl mx-auto px-4 py-8">
          {currentView === 'videos' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Chemistry Videos</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {videos.map(video => (
                  <VideoCard key={video.objectId} video={video.objectData} />
                ))}
                {videos.length === 0 && (
                  <div className="col-span-full text-center py-12 text-gray-500">
                    No videos available yet
                  </div>
                )}
              </div>
            </div>
          )}

          {currentView === 'files' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Study Materials</h2>
              <div className="space-y-4">
                {files.map(file => (
                  <div key={file.objectId} className="card flex items-center justify-between hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4">
                      {file.objectData.thumbnail ? (
                        <img src={file.objectData.thumbnail} alt={file.objectData.name} className="w-12 h-12 rounded-xl object-cover" />
                      ) : (
                        <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
                          <div className="icon-file-text text-xl text-red-600"></div>
                        </div>
                      )}
                      <div>
                        <h3 className="font-semibold">{file.objectData.name}</h3>
                        <p className="text-sm text-gray-600">{file.objectData.description}</p>
                      </div>
                    </div>
                    <a href={file.objectData.url} target="_blank" className="btn-primary text-sm">
                      Download
                    </a>
                  </div>
                ))}
                {files.length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    No files available yet
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    );
  } catch (error) {
    console.error('StudentApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<StudentApp />);