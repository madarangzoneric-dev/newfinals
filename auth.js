// ✅ auth.js
document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('registerForm');

  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const username = document.getElementById('username').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value.trim();

      if (!username || !email || !password) {
        alert('Please fill in all fields.');
        return;
      }

      let users = JSON.parse(localStorage.getItem('users')) || [];

      // Check if user already exists
      if (users.some(u => u.username === username || u.email === email)) {
        alert('Username or Email already taken.');
        return;
      }

      const newUser = { username, email, password, createdAt: new Date().toLocaleString() };
      users.push(newUser);

      localStorage.setItem('users', JSON.stringify(users));

      alert('Account created successfully!');
      registerForm.reset();
    });
  }
});
