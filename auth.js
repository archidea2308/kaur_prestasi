// auth.js
function checkAuth() {
  if (!localStorage.getItem('adminLoggedIn')) {
    window.location.href = 'login.html';
  }
}

function logout() {
  localStorage.removeItem('adminLoggedIn');
  window.location.href = 'login.html';
}