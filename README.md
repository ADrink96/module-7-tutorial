# Module 7 Tutorial - JWT Authentication

A full-stack authentication system with Node.js/Express backend and vanilla JavaScript frontend.

## Project Structure

```
├── backend/
│   ├── models/
│   │   └── user.js          # User model with JWT methods
│   ├── app.js               # Express server with routes
│   ├── package.json         # Backend dependencies
│   └── .gitignore
├── frontend/
│   ├── scripts/
│   │   ├── auth.js          # Authentication check for protected pages
│   │   ├── config.js        # API configuration
│   │   ├── dashboard.js     # Dashboard functionality
│   │   ├── login.js         # Login handling
│   │   └── registration.js  # Registration handling
│   ├── styles/
│   │   └── style.css        # Application styles
│   ├── index.html           # Protected dashboard page
│   ├── login.html           # Login page
│   └── registration.html    # Registration page
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)

### Backend Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Optional) Create a `.env` file with your settings:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/module7db
   JWT_SECRET=your-secret-key
   ```

4. Start the server:
   ```bash
   npm start
   ```

The backend will run on **Port 3000**.

### Frontend Setup

1. Open the `frontend` folder in VS Code
2. Use the **Live Server** extension to serve the HTML files
3. Open `registration.html` to create a new account

## API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/register` | Register new user | No |
| POST | `/api/login` | Login user | No |
| GET | `/api/status` | Get all users & statuses | Yes (X-Auth) |
| PUT | `/api/status` | Update user status | Yes (X-Auth) |
| GET | `/api/me` | Get current user | Yes (X-Auth) |
| GET | `/api/health` | Health check | No |

## Authentication Flow

1. **Register**: Create a new account at `registration.html`
2. **Login**: Login at `login.html` to receive a JWT token
3. **Token Storage**: Token is saved in `localStorage`
4. **Protected Routes**: Send token via `X-Auth` header

## Testing the Application

### Step 1: Registration
1. Open `registration.html` with Live Server
2. Enter a username and password
3. Click "Register"
4. You should see "User registered successfully!" alert

### Step 2: Login & Token
1. Go to `login.html`
2. Enter your credentials
3. Open Developer Tools (F12) → Application → Local Storage
4. Verify the `token` key exists

### Step 3: Protected Routes
1. After logging in, click "Display Status"
2. The list of users and their statuses should appear
3. This proves the backend accepted your JWT token

## Troubleshooting

### "Missing X-Auth header" Error
- Ensure you're logged in
- Check that the token exists in Local Storage
- Try clearing Local Storage and logging in again

### "Bad username/pass" Error
- Make sure you registered first
- Check MongoDB connection in backend terminal

### Network Errors
- Ensure backend is running (`npm start` in backend folder)
- Check that MongoDB is running
- Verify the API URL is `http://localhost:3000`

## Technologies Used

- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Authentication**: JSON Web Tokens (JWT)

