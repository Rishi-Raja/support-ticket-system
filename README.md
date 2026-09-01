# Support Ticket Management System

A simple Support Ticket Management System built with Node.js, Express.js, MongoDB, and React.js.

## Backend Setup

1. Go to backend folder:

```bash 
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file:

```env
PORT=8080
MONGO_URI=mongodb://localhost:27017/ticketSystem
```

4. Start backend server:
```bash
npm run dev
```
Backend will run on:

```
http://localhost:8080
```
---

## Frontend Setup

1. Go to frontend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start React application:

```bash
npm run dev
```

Frontend will run on the URL shown by Vite (example):
```
http://localhost:5173
```

---

## Login Credentials

For testing:
```
Username: admin
Password: 12345
```

## Features

- User Login
- Create Support Tickets
- View All Tickets
- Update Ticket Status
- Logout
