# Student Registration System

A full-stack Student Registration System built using React (Frontend), Express.js (Backend), and MySQL (Database). This application allows you to manage student records with full CRUD capabilities, form validation, loading states, error handling, and a beautiful premium glassmorphism UI.

## Technologies Used

- **Frontend:** React, Vite, Axios, Lucide React (Icons), Custom CSS (Glassmorphism & Responsive Design)
- **Backend:** Node.js, Express.js, MySQL2, Cors, Dotenv
- **Database:** MySQL

## Features

- ✨ **Register a New Student:** Form to add new students with comprehensive validation.
- 📋 **Display Students:** View all registered students in a responsive table.
- ✏️ **Update Information:** Edit existing student details.
- 🗑️ **Delete Record:** Remove a student with a confirmation prompt.
- 🛡️ **Validation:** Client-side and server-side validation.
- 🚀 **Loading States:** Smooth loading indicators during API requests.
- 🔔 **Toast Notifications:** Success and error messages.
- 💎 **Premium UI:** Glassmorphism, animations, and responsive layout.

## Setup Instructions

### 1. Database Setup

1. Make sure you have a local MySQL server running.
2. Open your MySQL client or CLI and run the SQL script located in `database/schema.sql`:
   ```sql
   CREATE DATABASE IF NOT EXISTS student_registration;
   USE student_registration;

   CREATE TABLE IF NOT EXISTS students (
       id INT AUTO_INCREMENT PRIMARY KEY,
       name VARCHAR(100) NOT NULL,
       email VARCHAR(100) NOT NULL UNIQUE,
       age INT NOT NULL,
       course VARCHAR(100) NOT NULL,
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   ```

### 2. Backend Setup

1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   Open `backend/.env` and update your MySQL credentials:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=student_registration
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```
   *(Assuming you added a dev script, or run `npx nodemon server.js` / `node server.js`)*

### 3. Frontend Setup

1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open the provided local URL (usually `http://localhost:5173`) in your browser to view the app!

## Project Structure

```
├── backend/
│   ├── config/       # Database configuration
│   ├── controllers/  # Request handling logic
│   ├── models/       # Database queries
│   ├── routes/       # API endpoints
│   ├── .env          # Environment variables
│   └── server.js     # Express entry point
├── database/
│   └── schema.sql    # MySQL database schema
├── frontend/
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── services/   # API call wrappers
│   │   ├── App.jsx     # Main application view
│   │   └── index.css   # Premium CSS styling
│   └── package.json
└── README.md
```
