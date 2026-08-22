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

**DevOps:**

- [Docker](https://www.docker.com/) & [Docker Compose](https://docs.docker.com/compose/)

## 📁 Project Structure

```
task-management-system/
├── backend/               # Node.js + Express API
│   ├── config/            # Database configuration
│   ├── controllers/       # API logic
│   ├── models/            # Mongoose schemas
│   ├── routes/            # API endpoints
│   ├── Dockerfile         # Backend Docker image
│   └── server.js          # Entry point
├── frontend/              # Next.js Application
│   ├── src/
│   │   ├── app/           # Pages (Dashboard, Tasks)
│   │   ├── components/    # Reusable UI components
│   │   └── lib/           # Utility functions (Axios instance)
│   └── Dockerfile         # Frontend Docker image
├── screenshots/           # Project screenshots for README
└── docker-compose.yml     # Multi-container orchestration
```

## 🛠️ Setup Instructions

### Run with Docker (Recommended)

#### Prerequisites

- [Docker](https://docs.docker.com/get-docker/) and [Docker Compose](https://docs.docker.com/compose/install/) installed on your machine.

#### Steps

1. Clone the repository and switch to this branch:

   ```bash
   git clone https://github.com/ChathuraSamarakoon/TaskMaster.git
   cd TaskMaster
   git checkout docker-compose-setup
   ```

2. Copy the example environment files:

   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```

   Adjust the values inside if needed (defaults work out of the box for local Docker use).

3. Build and start all services (MongoDB, backend, frontend):

   ```bash
   docker compose up --build
   ```

4. Once the containers are running:

   - **Frontend:** http://localhost:3000
   - **Backend API:** http://localhost:5000/api
   - **MongoDB:** exposed on `localhost:27017` (data persisted in a Docker volume)

5. To stop the containers:

   ```bash
   docker compose down
   ```

   To stop and also remove the database volume (fresh start):

   ```bash
   docker compose down -v
   ```

---

## ⚙️ Environment Variables

### `backend/.env.example`

```
PORT=5000
MONGO_URI=mongodb://mongo:27017/taskmaster
```

> When running with Docker Compose, `mongo` refers to the MongoDB service name defined in `docker-compose.yml`. If connecting to MongoDB Atlas instead, replace this with your Atlas connection string.

### `frontend/.env.example`

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```



