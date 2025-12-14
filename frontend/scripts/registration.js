const API_BASE_URL = 'http://localhost:3000/api';

window.onload = function() {
  // Register button click handler
  document.querySelector('#register').addEventListener('click', async function() {
    const username = document.querySelector('#username').value;
    const password = document.querySelector('#password').value;
    
    // Run register function
    register(username, password);
  });
};

// Register function
async function register(username, password) {
  const userCredentials = { username, password, status: 'active' };
  
  try {
    // Send registration POST request to backend
    const response = await fetch(`${API_BASE_URL}/user`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(userCredentials)
    });
    
    if (response.ok) {
      // Show success message
      alert('User registered successfully!');
      
      // Redirect to login page
      window.location.replace('login.html');
    } else {
      const data = await response.json();
      document.querySelector('#error').innerHTML = data.error || 'Registration failed';
      document.querySelector('#error').style.display = 'block';
    }
  } catch (error) {
    console.error('Registration error:', error);
    document.querySelector('#error').innerHTML = 'Cannot connect to server. Make sure MongoDB is running!';
    document.querySelector('#error').style.display = 'block';
  }
}
