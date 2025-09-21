function registerUser(e) {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const email = document.getElementById('email').value;
  alert(`Welcome ${username}! Your email: ${email}`);
}
