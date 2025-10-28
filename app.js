class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-4">We're sorry, but something unexpected happened.</p>
            <button onClick={() => window.location.reload()} className="btn-primary">
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  try {
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [alert, setAlert] = React.useState(null);
    const [loading, setLoading] = React.useState(false);

    const handleLogin = async (e) => {
      e.preventDefault();
      setLoading(true);
      setAlert(null);

      try {
        const result = await loginUser(email, password);
        if (result.success) {
          if (result.user.role === 'admin') {
            window.location.href = 'admin.html';
          } else if (result.user.role === 'teacher') {
            window.location.href = 'teacher.html';
          } else {
            window.location.href = 'student.html';
          }
        } else {
          setAlert({ type: 'error', message: result.message });
        }
      } catch (error) {
        setAlert({ type: 'error', message: 'An error occurred. Please try again.' });
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl overflow-hidden shadow-lg mb-4">
              <img src="https://app.trickle.so/storage/public/images/usr_16e289af58000001/f3d7b26c-21f4-41db-8116-8086b7d2cfcc.jpeg" alt="Logo" className="w-full h-full object-cover" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">الدكتور في الكيمياء</h1>
            <p className="text-purple-100 text-lg">د/ إسلام عادل</p>
          </div>

          <div className="card">
            <h2 className="text-2xl font-bold mb-6 text-center">مرحباً بك</h2>
            
            {alert && <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
            
            <form onSubmit={handleLogin}>
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2 text-gray-700">البريد الإلكتروني</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field"
                  placeholder="أدخل بريدك الإلكتروني"
                  required
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2 text-gray-700">كلمة المرور</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field"
                  placeholder="أدخل كلمة المرور"
                  required
                />
              </div>

              <button type="submit" className="w-full btn-primary" disabled={loading}>
                {loading ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-600">
              <p>معلم؟ تواصل مع المسؤول لإنشاء حساب</p>
              <p className="mt-1">طالب؟ سيقوم معلمك بإنشاء حسابك</p>
            </div>
          </div>

          <div className="text-center mt-6 text-purple-100 text-sm">
            © 2025 الدكتور في الكيمياء. جميع الحقوق محفوظة.
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);