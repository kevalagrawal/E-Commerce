# NexusStore E-Commerce

A full-stack modern E-Commerce application with a React + Vite frontend and a Node.js + Express backend. 

## Features
- **Frontend**: React (v19), Vite, Tailwind CSS v4, Framer Motion, React Router v7. Context API for global state management.
- **Backend**: Node.js, Express, MongoDB (via Mongoose).
- **Authentication**: JWT-based authentication for regular email/password login, plus Google OAuth integration using Passport.js.
- **Dynamic Content**: Fetches products seamlessly (mocked data currently via dummyjson, easily swappable with custom models).

## Project Structure
- `/frontend` - Contains the React application
- `/backend` - Contains the Node.js API server

---

## Setup Instructions

### 1. Backend Setup
1. Inside `backend/`, copy `.env.example` to `.env` and fill out your variables:
   - `PORT=5000`
   - `MONGODB_URI=mongodb://localhost:27017/nexusstore` (ensure MongoDB is running locally, or supply a MongoDB Atlas string)
   - `JWT_SECRET=your_jwt_secret`
   - `GOOGLE_CLIENT_ID=your_google_client_id`
   - `GOOGLE_CLIENT_SECRET=your_google_client_secret`
2. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   npm install
   ```
3. Start the server (runs on `http://localhost:5000` by default):
   ```bash
   node server.js
   ```
   *(To use `nodemon`, install it globally and run `nodemon server.js`)*

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   npm install
   ```
2. Start the development server (runs on `http://localhost:5173` by default):
   ```bash
   npm run dev
   ```

## Using Google Authentication
1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project and configure the OAuth consent screen.
3. Under Credentials, create OAuth Desktop/Web client IDs. Let the 'Authorized JavaScript origins' be `http://localhost:5000` and `http://localhost:5173`, and the 'Authorized redirect URIs' be `http://localhost:5000/api/auth/google/callback`.
4. Copy your Client ID and Client Secret into your `backend/.env` file.

Enjoy shopping!
