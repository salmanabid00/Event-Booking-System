document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('register-form');
  const loginForm = document.getElementById('login-form');

  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      const errorMsg = document.getElementById('error-msg');

      if (!name || !email || !password) {
        errorMsg.textContent = "All fields are required.";
        return;
      }

      
      const isStrongPassword = (
        password.length >= 8 &&
        /[A-Z]/.test(password) &&
        /[a-z]/.test(password) &&
        /[0-9]/.test(password) &&
        /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
      );

      if (!isStrongPassword) {
        errorMsg.textContent = "Password must be at least 8 characters, include uppercase, lowercase, number, and special character.";
        return;
      }

      const users = JSON.parse(localStorage.getItem('users')) || [];
      
    
      const userExists = users.some(u => u.email === email);
      if (userExists) {
        errorMsg.textContent = "Email is already registered.";
        return;
      }

      
      const newUser = {
        name,
        email,
        password,
        role: 'user' 
      };

      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      
      alert('Registration successful! Please login.');
      window.location.href = 'login.html';
    });
  }

 
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      const errorMsg = document.getElementById('error-msg');

      if (!email || !password) {
        errorMsg.textContent = "All fields are required.";
        return;
      }

      const users = JSON.parse(localStorage.getItem('users')) || [];
      
      
      const user = users.find(u => u.email === email && u.password === password);
      
      if (user) {
        
        sessionStorage.setItem('loggedInUser', JSON.stringify(user));
        
        
        if (user.role === 'admin') {
          window.location.href = 'admin.html';
        } else {
          window.location.href = 'index.html';
        }
      } else {
        errorMsg.textContent = "Invalid email or password.";
      }
    });
  }
});
