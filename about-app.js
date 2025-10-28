function AboutApp() {
  try {
    const user = getCurrentUser();
    const goBack = () => {
      if (user) {
        if (user.role === 'admin') window.location.href = 'admin.html';
        else if (user.role === 'teacher') window.location.href = 'teacher.html';
        else window.location.href = 'student.html';
      } else {
        window.location.href = 'index.html';
      }
    };

    return (
      <div className="min-h-screen bg-[var(--bg-light)]">
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary-color)] to-[var(--secondary-color)] flex items-center justify-center">
                <div className="icon-flask-conical text-lg text-white"></div>
              </div>
              <h1 className="text-xl font-bold">حول المنصة</h1>
            </div>
            <button onClick={goBack} className="text-gray-600 hover:text-gray-900">
              <div className="icon-arrow-right text-xl"></div>
            </button>
          </div>
        </header>
        <main className="max-w-4xl mx-auto px-4 py-12">
          <div className="card">
            <h2 className="text-3xl font-bold mb-6 text-center">الدكتور في الكيمياء</h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">منصة تعليمية حديثة متخصصة في تدريس الكيمياء، تهدف إلى ربط المعلمين والطلاب من خلال تقديم محتوى تعليمي عالي الجودة يتضمن فيديوهات تعليمية ومواد دراسية متنوعة.</p>
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 mb-6">
              <p className="text-center text-gray-700 font-semibold mb-4">هذه المنصة تم تصميمها وتطويرها بواسطة</p>
              <div className="flex justify-center mb-4">
                <img src="https://app.trickle.so/storage/public/images/usr_16e289af58000001/bf4cd417-935f-4691-a97d-a29e76df3c54.jpeg" alt="Developer" className="w-32 h-32 rounded-full object-cover shadow-lg" />
              </div>
              <p className="text-center text-xl font-bold text-[var(--primary-color)] mb-2">Ahmed Mohammed Saleh Ahmed El-Monayer</p>
              <p className="text-center text-gray-600 mb-2">(Web Developer)</p>
              <p className="text-center text-gray-700 font-semibold">Nickname: 𝔈𝔫𝔤.𝔄𝔥𝔪𝔢𝔡 𝔐𝔬𝔥𝔞𝔪𝔢𝔡 𝐄 𝟑𝟑</p>
              <p className="text-center text-gray-700 mt-4">خصيصاً إلى الدكتور إسلام عادل</p>
            </div>
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-xl font-bold mb-4 text-center">معلومات الاتصال</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 bg-white p-4 rounded-xl border border-gray-200">
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <div className="icon-user text-lg text-green-600"></div>
                  </div>
                  <div>
                    <p className="font-semibold">المدرس: د/ إسلام عادل</p>
                    <p className="text-gray-600 flex items-center gap-2"><div className="icon-phone text-sm"></div>01093728319</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-200">
                  <p className="font-semibold mb-2">أرقام هواتف مساعدي الدكتور:</p>
                  <div className="space-y-2">
                    <p className="text-gray-700 flex items-center gap-2"><div className="icon-phone text-sm"></div>01033425868</p>
                    <p className="text-gray-700 flex items-center gap-2"><div className="icon-phone text-sm"></div>01098781917</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-gray-200 text-center">
              <p className="text-gray-600 font-semibold">Developed by Ahmed El-Monayer</p>
            </div>
          </div>
        </main>
      </div>
    );
  } catch (error) {
    console.error('AboutApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AboutApp />);