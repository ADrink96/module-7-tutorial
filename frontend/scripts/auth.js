// Authentication Class
class Auth {
  constructor() {
    // Hide the body by default
    document.querySelector('body').style.display = 'none';
    
    // Get auth from localStorage
    const auth = localStorage.getItem('auth');
    
    // Validate auth
    this.validate(auth);
  }
  
  validate(auth) {
    // If auth does not equal 1, redirect to login
    if (auth != 1) {
      window.location.replace('login.html');
    } else {
      // Show the body - display block
      document.querySelector('body').style.display = 'block';
    }
  }
  
  logout() {
    // Remove items from localStorage
    localStorage.removeItem('auth');
    localStorage.removeItem('token');
    localStorage.removeItem('uname');
    
    // Redirect to login page
    window.location.replace('login.html');
  }
}
