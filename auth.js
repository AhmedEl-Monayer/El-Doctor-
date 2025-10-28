// Authentication utilities
async function loginUser(email, password) {
  try {
    const users = await trickleListObjects('user', 100, true);
    const user = users.items.find(u => 
      u.objectData.email === email && u.objectData.password === password
    );

    if (user) {
      localStorage.setItem('eldoctor_user', JSON.stringify({
        id: user.objectId,
        name: user.objectData.name,
        email: user.objectData.email,
        role: user.objectData.role,
        groupId: user.objectData.groupId
      }));
      return { success: true, user: user.objectData };
    }
    return { success: false, message: 'Invalid email or password' };
  } catch (error) {
    console.error('Login error:', error);
    return { success: false, message: 'Login failed. Please try again.' };
  }
}

function getCurrentUser() {
  const userData = localStorage.getItem('eldoctor_user');
  return userData ? JSON.parse(userData) : null;
}

function checkAdminAuth() {
  const user = getCurrentUser();
  if (!user || user.role !== 'admin') {
    window.location.href = 'index.html';
  }
}

function checkTeacherAuth() {
  const user = getCurrentUser();
  if (!user || user.role !== 'teacher') {
    window.location.href = 'index.html';
  }
}

function checkStudentAuth() {
  const user = getCurrentUser();
  if (!user || user.role !== 'student') {
    window.location.href = 'index.html';
  }
}