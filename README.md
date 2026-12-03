# CareerTrack

A beginner-friendly job and internship application tracker built with vanilla HTML/CSS/JavaScript, Node.js, Express, MongoDB Atlas and Mongoose.

## Features
- Create, read, update and delete job/internship applications
- Track Applied, Interview, Offer and Rejected statuses
- Search by company or role
- Filter by status
- Dashboard counts
- Store records in MongoDB Atlas

## Run locally

1. Install Node.js (if not already installed).
2. Open this folder in VS Code.
3. In the terminal run:

   ```bash
   npm install
   ```

4. Copy `.env.example` to a new file named `.env`.
5. In `.env`, replace the example MongoDB URI with your Atlas connection string. Make sure the database name at the end is `careertrack`.
6. Start the app:

   ```bash
   npm run dev
   ```

7. Open http://localhost:5000

## Atlas connection
- Use the MongoDB Atlas connection string (`mongodb+srv://...`).
- Replace the username/password placeholders with your Atlas database user's credentials.
- Do not share your connection string or commit `.env` to GitHub.
- If your password contains special characters, URL-encode it.

## API routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/applications` | List applications |
| GET | `/api/applications?search=google&status=Applied` | Search and filter |
| POST | `/api/applications` | Create |
| PUT | `/api/applications/:id` | Update |
| DELETE | `/api/applications/:id` | Delete |
| GET | `/api/health` | API health check |

## Note on scope
This is a complete single-user CRUD MVP. Authentication and multi-user ownership are intentionally left out of this 30-minute build so the core full-stack flow stays understandable. Add JWT + bcrypt before deploying it for real multi-user use.
