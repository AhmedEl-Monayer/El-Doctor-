function VideoCard({ video }) {
  try {
    const [showPlayer, setShowPlayer] = React.useState(false);

    const getEmbedUrl = (url) => {
      if (url.includes('youtube.com') || url.includes('youtu.be')) {
        const videoId = url.includes('youtu.be') 
          ? url.split('youtu.be/')[1]?.split('?')[0]
          : url.split('v=')[1]?.split('&')[0];
        return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`;
      }
      if (url.includes('drive.google.com')) {
        const fileId = url.match(/\/d\/(.+?)\//)?.[1] || url.split('id=')[1];
        return `https://drive.google.com/file/d/${fileId}/preview`;
      }
      if (url.includes('vimeo.com')) {
        const videoId = url.split('vimeo.com/')[1];
        return `https://player.vimeo.com/video/${videoId}`;
      }
      return url;
    };

    return (
      <>
        <div className="card hover:shadow-md transition-shadow cursor-pointer" onClick={() => setShowPlayer(true)} data-name="video-card" data-file="components/VideoCard.js">
          <div className="aspect-video bg-gradient-to-br from-purple-100 to-blue-100 rounded-xl mb-4 flex items-center justify-center overflow-hidden relative">
            {video.thumbnail ? (
              <>
                <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                  <div className="icon-play-circle text-5xl text-white"></div>
                </div>
              </>
            ) : (
              <div className="icon-play-circle text-5xl text-[var(--primary-color)]"></div>
            )}
          </div>
          <h3 className="font-bold text-lg mb-2">{video.title}</h3>
          <p className="text-sm text-gray-600 mb-4">{video.description}</p>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <div className="icon-video text-base"></div>
              Watch Video
            </span>
            <span>{new Date(video.uploadedAt).toLocaleDateString()}</span>
          </div>
        </div>

        {showPlayer && (
          <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center p-4 z-50" onClick={() => setShowPlayer(false)}>
            <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
              <div className="bg-white rounded-2xl overflow-hidden">
                <div className="p-4 border-b flex items-center justify-between">
                  <h3 className="font-bold text-lg">{video.title}</h3>
                  <button onClick={() => setShowPlayer(false)} className="text-gray-600 hover:text-gray-900">
                    <div className="icon-x text-xl"></div>
                  </button>
                </div>
                <div className="aspect-video bg-black">
                  <iframe
                    src={getEmbedUrl(video.videoUrl)}
                    className="w-full h-full"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="p-4">
                  <p className="text-gray-600">{video.description}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    );
  } catch (error) {
    console.error('VideoCard component error:', error);
    return null;
  }
}