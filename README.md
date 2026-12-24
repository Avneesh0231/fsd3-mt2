Backend url:
https://campus-event-backend-wqaa.onrender.com

Frontend url:
https://campus-event-frontend-ht7n.onrender.com

# Campus Event Registration System

A full-stack campus event management application for creating campus events, registering students, viewing participation, and managing event records.

## Student Details

- **Name:** Avneesh Kumar Mishra
- **Roll Number:** 2500320100357

## Technologies Used

- **Frontend:** React, React DOM, Vite
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Styling:** CSS

## Project Folder Structure

```text
fsd3-mt2/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── .env.example
│   ├── package.json
│   └── index.html
└── README.md
```

## Features and Functionality

- Dashboard with event and registration totals and recent events
- Create and view campus events
- Delete events
- Register students for available events
- Prevent duplicate student registrations for the same event
- View populated registration records with event and venue details
- Responsive navigation and layout
- Loading, empty, success, and error states

## Environment Variable Configuration

Never commit real database credentials.

In `backend/`, copy `.env.example` to `.env` and replace placeholders:

```env
MONGO_URI=mongodb://<username>:<password>@<host>:<port>/<database>?authSource=<auth-database>
PORT=5000
```

In `frontend/`, copy `.env.example` to `.env`:

```env
VITE_API_URL=http://localhost:5000
```

The frontend variable must include the backend origin, for example `http://localhost:5000`.

## Backend Setup

1. Open a terminal in `backend/`.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create `.env` from `.env.example` and configure MongoDB and the port.
4. Start the server:

   ```bash
   npm run dev
   ```

The backend runs on `http://localhost:5000` by default.

## Frontend Setup

1. Open another terminal in `frontend/`.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create `.env` from `.env.example` if needed.
4. Start the development server:

   ```bash
   npm run dev
   ```

Open the Vite URL shown in the terminal, typically `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/events` | Retrieve all events |
| POST | `/api/events` | Create an event |
| DELETE | `/api/events/:id` | Delete an event |
| GET | `/api/registrations` | Retrieve registrations with event details |
| POST | `/api/registrations` | Register a student for an event |

## Run Locally

1. Ensure MongoDB is available and configured.
2. Start the backend:

   ```bash
   cd backend
   npm install
   npm run dev
   ```

3. Start the frontend in a second terminal:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. Open `http://localhost:5173`.
