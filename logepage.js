function showForm(type) {
  const signinForm = document.getElementById('signinForm');
  const signupForm = document.getElementById('signupForm');
  const signinBtn = document.getElementById('signinBtn');
  const signupBtn = document.getElementById('signupBtn');

  if (type === 'signin') {
    signinForm.classList.add('active');
    signupForm.classList.remove('active');
    signinBtn.classList.add('active');
    signupBtn.classList.remove('active');
  } else {
    signupForm.classList.add('active');
    signinForm.classList.remove('active');
    signupBtn.classList.add('active');
    signinBtn.classList.remove('active');
  }
}
