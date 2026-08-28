# Water Intake Tracker - Frontend

A simple Water Intake Tracker web application built using React and Vite.

The application allows users to register, log their daily water consumption,
track their hydration goal, view intake history, and delete intake entries.

Administrators can manage registered users, view user intake history,
update daily water goals, and delete user accounts.

## Features

### User

- User registration
- User login
- JWT-based authentication
- Add water intake
- Add custom water amount
- Quick add water (250ml, 500ml, 750ml)
- View today's total water intake
- View daily water goal
- View progress towards daily goal
- View today's individual intake entries
- Delete intake entries
- View intake history

### Admin

- Admin login
- View all registered users
- View a user's water intake history
- Update a user's daily water goal
- Delete user accounts
- Admin cannot delete their own account

## Tech Stack

- React
- Vite
- React Router
- JavaScript
- CSS
- REST API

## Project Structure

src/
├── components/
├── pages/
├── api.js
├── App.jsx
├── main.jsx
└── index.css

## Prerequisites

Make sure you have installed:

- Node.js
- npm

## Installation

Clone the repository:

git clone https://github.com/divyakusuru/WaterIntake-frontend.git

Navigate to the project:

cd WaterIntake-frontend

Install dependencies:

npm install

## Environment Variables

Create a `.env` file in the project root:

VITE_API_URL=http://localhost:5000/api

The API URL can be changed depending on where the backend server
is running.

Do not commit the `.env` file to GitHub.

A `.env.example` file is provided as a reference.

## Running the Application

Start the development server:

npm run dev

The application will normally be available at:

http://localhost:5173

## Backend

This frontend communicates with the Water Intake Tracker backend
through REST APIs.

Backend repository:

https://github.com/divyakusuru/WaterIntake-backend

Make sure the backend server is running before using the application.

## Authentication

The application uses JWT access tokens for authentication.

The token is stored on the client after successful login and is
sent with protected API requests using the Authorization header.

Example:

Authorization: Bearer <token>

## User Flow

1. Register a new account.
2. Login using the registered credentials.
3. View the water intake dashboard.
4. Add water using quick-add buttons or a custom amount.
5. Monitor daily progress.
6. Delete individual intake entries when required.
7. View previous intake history.

## Admin Flow

1. Login using an admin account.
2. View registered users.
3. View a selected user's intake history.
4. Update the user's daily water goal.
5. Delete users when required.

## Validation

The application handles important validation cases including:

- Water amount cannot be zero.
- Water amount cannot be negative.
- Users cannot delete another user's intake entry.
- Admin users cannot delete their own account.
- Protected routes require authentication.
- Admin routes require admin privileges.

## License

This project was developed as part of a full-stack internship assignment.