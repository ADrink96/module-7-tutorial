const API_BASE_URL = 'http://localhost:3000/api';

document.addEventListener('DOMContentLoaded', () => {
  const username = localStorage.getItem('username');
  const token = localStorage.getItem('token');
  
  // Display welcome message
  if (username) {
    document.getElementById('welcomeUser').textContent = `Welcome, ${username}`;
  }
  
  // Setup logout button
  document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    window.location.href = 'login.html';
  });
  
  // Setup display status button
  document.getElementById('displayStatusBtn').addEventListener('click', displayStatus);
  
  // Setup update status button
  document.getElementById('updateStatusBtn').addEventListener('click', () => {
    document.getElementById('updateStatusModal').style.display = 'flex';
  });
  
  // Setup modal buttons
  document.getElementById('cancelStatusBtn').addEventListener('click', () => {
    document.getElementById('updateStatusModal').style.display = 'none';
  });
  
  document.getElementById('saveStatusBtn').addEventListener('click', updateStatus);
});

// Display all users and their statuses
async function displayStatus() {
  const token = localStorage.getItem('token');
  const statusList = document.getElementById('statusList');
  
  if (!token) {
    alert('No token found. Please login again.');
    window.location.href = 'login.html';
    return;
  }
  
  try {
    const response = await fetch(`${API_BASE_URL}/status`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'X-Auth': token
      }
    });
    
    const data = await response.json();
    
    if (response.ok) {
      statusList.innerHTML = '<h3>All Users & Statuses</h3>';
      
      if (data.users && data.users.length > 0) {
        const list = document.createElement('ul');
        list.className = 'user-list';
        
        data.users.forEach(user => {
          const item = document.createElement('li');
          item.className = 'user-item';
          item.innerHTML = `
            <span class="user-name">${user.username}</span>
            <span class="user-status status-${user.status}">${user.status}</span>
          `;
          list.appendChild(item);
        });
        
        statusList.appendChild(list);
      } else {
        statusList.innerHTML += '<p>No users found.</p>';
      }
    } else {
      if (data.error === 'Missing X-Auth header' || data.error === 'Please authenticate') {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        window.location.href = 'login.html';
      } else {
        statusList.innerHTML = `<p class="error">${data.error}</p>`;
      }
    }
  } catch (error) {
    console.error('Error fetching status:', error);
    statusList.innerHTML = '<p class="error">Network error. Is the backend running?</p>';
  }
}

// Update current user's status
async function updateStatus() {
  const token = localStorage.getItem('token');
  const status = document.getElementById('statusSelect').value;
  
  try {
    const response = await fetch(`${API_BASE_URL}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'X-Auth': token
      },
      body: JSON.stringify({ status })
    });
    
    const data = await response.json();
    
    if (response.ok) {
      alert('Status updated successfully!');
      document.getElementById('updateStatusModal').style.display = 'none';
      displayStatus(); // Refresh the status list
    } else {
      alert(data.error || 'Failed to update status');
    }
  } catch (error) {
    console.error('Error updating status:', error);
    alert('Network error. Is the backend running?');
  }
}

