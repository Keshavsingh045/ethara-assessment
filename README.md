# Ethara.AI - Full-Stack Project & Task Management Application

A production-ready Full-Stack MERN application built for the **Ethara.AI Round 1 Assessment**. This application provides a complete Role-Based Access Control (RBAC) system for managing projects and tasks, featuring a clean, responsive, and highly professional user interface.

## 🚀 Features

### **Authentication & Security**
- **JWT-based Authentication**: Secure login and registration.
- **Role-Based Access Control (RBAC)**: Two distinct roles (`Admin` and `Employee`).
- **Secure Password Storage**: Passwords are encrypted using `bcryptjs` before hitting the database.

### **Core Functionality**
- **Admin Dashboard**: Create, view, and delete projects. Assign tasks to specific employees.
- **Employee Portal**: View assigned tasks, track deadlines, and update task statuses.
- **Cascading Deletes**: Deleting a project automatically cleans up all associated tasks.
- **Dynamic Stats**: Real-time dashboard analytics (Total Projects, Pending/Completed Tasks).

### **UI / UX Aesthetics**
- **Modern Design**: Hand-crafted CSS (no boilerplate AI styling like generic Tailwind) using Glassmorphism, soft shadows, and clean layouts.
- **Mobile Responsive**: Fully fluid layout that adapts perfectly from desktop monitors to mobile screens.
- **Graceful Error Handling**: Inline validations, loading spinners, and empty-state illustrations rather than raw browser alerts.

---

## 🛠️ Technology Stack

- **Frontend**: React (Vite), React Router v6, Axios, Lucide-React (Icons), Custom CSS3.
- **Backend**: Node.js, Express.js, JSON Web Tokens (JWT).
- **Database**: MongoDB & Mongoose.

---

## ⚙️ Local Setup & Installation

### Prerequisites
- Node.js (v18+)
- MongoDB running locally on port 27017 (or update the `.env` file with your Mongo URI).

### 1. Installation
The project is configured to easily install dependencies for both the client and server from the root directory.

```bash
# Install dependencies for both frontend and backend
npm install
npm run install-all
```

### 2. Running the Application
We have configured `concurrently` so you only need to run a single command to start both servers.

```bash
# Starts the Express Backend (Port 5000) and Vite Frontend (Port 5173/5174)
npm run dev
```

### 3. Testing the Application
- Navigate to `http://localhost:5173` (or the port Vite provides) in your browser.
- **Important**: To evaluate the RBAC functionality, click on "Sign up here" on the Login page. 
- You can select whether you want to register as an **Admin** or an **Employee** via the dropdown to test the respective dashboards.

---

## 📂 Project Structure

```
Ethara-ai/
├── client/                 # React Frontend (Vite)
│   ├── src/
│   │   ├── components/     # Reusable UI components (Sidebar, Topbar, Layout)
│   │   ├── context/        # Global Auth State Management
│   │   ├── pages/          # Full page views (Dashboard, Login, Projects, Tasks)
│   │   └── index.css       # Custom Design System
│   └── vite.config.js      # Vite config with API Proxy mapping
├── server/                 # Node.js / Express Backend
│   ├── config/             # DB Connection Logic
│   ├── controllers/        # Business logic for Routes
│   ├── middlewares/        # Custom Auth & Error handling
│   ├── models/             # Mongoose Schemas (User, Project, Task)
│   └── routes/             # API Route Definitions
└── package.json            # Root configuration for Concurrently
```

---

*Developed with focus on code quality, scalability, and clean architecture as per Ethara.AI guidelines.*
