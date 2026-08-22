# Task Management System

A full-stack web application built to help users manage their daily tasks efficiently. The system provides a modern, responsive interface to create, read, update, and delete tasks, along with a dashboard that gives a quick visual overview of task statuses.

## 📸 Screenshots

### Dashboard Overview
![Dashboard](screenshots/image_a057ee.png)

### Tasks List & Filtering
![Tasks List](screenshots/image_a0584e.png)

### Task Management (Add/Edit Modal)
![Add Task Modal](screenshots/image_a05b13.png)

## 🚀 Features

- **Interactive Dashboard:** View task statistics through dynamic overview cards and a customized pie chart.
- **CRUD Operations:** Easily Add, Edit, Delete, and View tasks.
- **Search & Filter:** Quickly find tasks using the real-time search bar or filter them by status (Pending, In Progress, Completed).
- **Toast Notifications:** Beautiful, real-time success and error feedback for user actions.
- **Responsive Design:** Fully responsive UI built with Tailwind CSS that works on both desktop and mobile devices.

## 💻 Tech Stack

**Frontend:**
- [Next.js](https://nextjs.org/) (React Framework - App Router)
- [Tailwind CSS v4](https://tailwindcss.com/) (Styling)
- [Recharts](https://recharts.org/) (Data Visualization)
- [React Hot Toast](https://react-hot-toast.com/) (Notifications)
- [Axios](https://axios-http.com/) (API Requests)
- [Date-fns](https://date-fns.org/) (Date formatting)

**Backend:**
- [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/) (Server & API)
- [MongoDB](https://www.mongodb.com/) & [Mongoose](https://mongoosejs.com/) (Database & ODM)
- [Cors](https://expressjs.com/en/resources/middleware/cors.html) (Cross-Origin Resource Sharing)
- [Dotenv](https://www.npmjs.com/package/dotenv) (Environment Variables)

## 📁 Project Structure

```text
task-management-system/
├── backend/               # Node.js + Express API
│   ├── config/            # Database configuration
│   ├── controllers/       # API logic
│   ├── models/            # Mongoose schemas
│   ├── routes/            # API endpoints
│   └── server.js          # Entry point
├── frontend/              # Next.js Application
│   ├── src/
│   │   ├── app/           # Pages (Dashboard, Tasks)
│   │   ├── components/    # Reusable UI components
│   │   └── lib/           # Utility functions (Axios instance)
└── screenshots/           # Project screenshots for README
```

## 🛠️ Setup Instructions

Follow these steps to run the project locally on your machine.

### Prerequisites
- Node.js installed on your machine.
- MongoDB installed locally OR a MongoDB Atlas cloud database connection string.

### 1. Backend Setup
Navigate to the backend directory, install dependencies, and set up environment variables.
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` directory and add the following:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string_here
```
Start the backend server:
```bash
npm run dev
```

### 2. Frontend Setup
Open a new terminal, navigate to the frontend directory, install dependencies, and set up environment variables.
```bash
cd frontend
npm install
```
Create a `.env` file in the `frontend` root directory and add the following:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```
Start the frontend development server:
```bash
npm run dev
```

## 🌐 Running Locally
Once both servers are running:
- **Frontend App:** Open `http://localhost:3000` in your browser.
- **Backend API:** Running on `http://localhost:5000`.