function Alert({ type, message, onClose }) {
  try {
    const [isVisible, setIsVisible] = React.useState(true);
    
    const bgGradient = type === 'success' 
      ? 'bg-gradient-to-r from-indigo-500 to-purple-600' 
      : 'bg-gradient-to-r from-orange-500 to-red-500';
    const icon = type === 'success' ? 'check-circle' : 'alert-circle';

    React.useEffect(() => {
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onClose, 300);
      }, 3000);
      return () => clearTimeout(timer);
    }, [onClose]);

    return (
      <div 
        className={`fixed top-6 right-6 ${bgGradient} text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 min-w-[320px] z-50 transition-all duration-300 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}
        data-name="alert" 
        data-file="components/Alert.js"
      >
        <div className="w-10 h-10 bg-white bg-opacity-20 rounded-xl flex items-center justify-center flex-shrink-0">
          <div className={`icon-${icon} text-2xl text-white`}></div>
        </div>
        <span className="font-semibold flex-1">{message}</span>
        <button onClick={() => { setIsVisible(false); setTimeout(onClose, 300); }} className="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-1 transition-colors">
          <div className="icon-x text-lg"></div>
        </button>
      </div>
    );
  } catch (error) {
    console.error('Alert component error:', error);
    return null;
  }
}