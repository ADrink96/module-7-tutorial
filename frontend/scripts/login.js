const API_BASE_URL = 'http://localhost:3000/api';

let token;

window.onload = function() {
  // Login button click handler
  document.querySelector('#login').addEventListener('click', async function() {
    const username = document.querySelector('#username').value;
    const password = document.querySelector('#password').value;
    
    // Run login function
    login(username, password);
  });
  
  // Display status button click handler (if exists)
  const statusBtn = document.querySelector('#displayStatus');
  if (statusBtn) {
    statusBtn.addEventListener('click', displayStatus);
  }
};

// Login function
async function login(username, password) {
  const loginCredentials = { username, password };
  
  // Send login POST request to backend
  const response = await fetch(`${API_BASE_URL}/auth`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(loginCredentials)
  });
  
  if (response.ok) {
    // Get token response
    const tokenResponse = await response.json();
    
    token = tokenResponse.token;
    const uname = tokenResponse.username2;
    const auth = tokenResponse.auth;
    
    // Log token to console for debugging
    console.log(tokenResponse);
    
    // Save to localStorage
    localStorage.setItem('token', token);
    localStorage.setItem('uname', uname);
    localStorage.setItem('auth', auth);
    
    // Redirect to index page
    window.location.replace('index.html');
  } else {
    // Show error message
    document.querySelector('#error').innerHTML = 'Bad username and password';
  }
}

// Display status function - calls protected route
async function displayStatus() {
  const token = localStorage.getItem('token');
  
  const response = await fetch(`${API_BASE_URL}/status`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'X-Auth': token
    }
  });
  
  if (response.ok) {
    const users = await response.json();
    
    let html = '<h3>Users & Status</h3><ul>';
    for (let user of users) {
      html += `<li><strong>${user.username}</strong> - ${user.status}</li>`;
    }
    html += '</ul>';
    
    document.querySelector('#status').innerHTML = html;
  } else {
    document.querySelector('#status').innerHTML = 'Error fetching status';
  }
}
