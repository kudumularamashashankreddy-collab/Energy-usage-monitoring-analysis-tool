// CO3 & CO4: JavaScript Programming + DOM Manipulation - Authentication Module

const USERS = [
  { id: 1, username: 'admin',  password: 'admin123', name: 'Admin User',     role: 'admin', avatar: 'AU', flatNo: 'HQ' },
  { id: 2, username: 'john',   password: 'pass123',  name: 'John Doe',       role: 'user',  avatar: 'JD', flatNo: 'Flat 101' },
  { id: 3, username: 'sarah',  password: 'pass123',  name: 'Sarah Connor',   role: 'user',  avatar: 'SC', flatNo: 'Flat 202' },
  { id: 4, username: 'rahul',  password: 'pass123',  name: 'Rahul Sharma',   role: 'user',  avatar: 'RS', flatNo: 'Flat 303' },
];

function login(username, password) {
  const user = USERS.find(u => u.username === username && u.password === password);
  if (user) {
    const { password: _, ...safeUser } = user;
    localStorage.setItem('energyUser', JSON.stringify(safeUser));
    localStorage.setItem('loginTime', new Date().toISOString());
    return { success: true, user: safeUser };
  }
  return { success: false, message: 'Invalid username or password.' };
}

function logout() {
  localStorage.removeItem('energyUser');
  localStorage.removeItem('loginTime');
  window.location.href = 'index.html';
}

function checkAuth() {
  const user = localStorage.getItem('energyUser');
  if (!user) { window.location.href = 'index.html'; return null; }
  return JSON.parse(user);
}

function getCurrentUser() {
  const user = localStorage.getItem('energyUser');
  return user ? JSON.parse(user) : null;
}

function populateUserInfo() {
  const user = checkAuth();
  if (!user) return;
  const nameEls  = document.querySelectorAll('.user-name');
  const roleEls  = document.querySelectorAll('.user-role');
  const flatEls  = document.querySelectorAll('.user-flat');
  const avatarEls= document.querySelectorAll('.user-avatar');
  nameEls.forEach(el  => el.textContent = user.name);
  roleEls.forEach(el  => el.textContent = user.role.charAt(0).toUpperCase() + user.role.slice(1));
  flatEls.forEach(el  => el.textContent = user.flatNo);
  avatarEls.forEach(el=> el.textContent = user.avatar);
}
