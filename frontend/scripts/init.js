// Initialize Auth instance
const auth = new Auth();

// Setup logout button
document.querySelector('#logout').addEventListener('click', function() {
  auth.logout();
});

