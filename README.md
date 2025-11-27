# AI Medical Assistant

A full-stack medical diagnosis assistant application using React, Node.js/Express, and OpenAI's GPT API.

## Project Structure

```
usa-assignment/
├── backend/          # Node.js/Express server with SQLite database
├── frontend/         # React application with Vite
└── README.md         # This file
```

## Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **OpenAI API Key** (get it from https://platform.openai.com/api-keys)

## Setup Instructions

### 1. Clone or Navigate to Project

```bash
cd usa-assignment
```

### 2. Backend Setup

#### Step 1: Navigate to backend directory

```bash
cd backend
```

#### Step 2: Install dependencies

```bash
npm install
```

#### Step 3: Create `.env` file with OpenAI API Key

Create a `.env` file in the `backend/` directory:

```bash
touch .env
```

Add the following environment variables to `backend/.env`:

```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=5000
NODE_ENV=development
```

Replace `your_openai_api_key_here` with your actual OpenAI API key.

**How to get your OpenAI API Key:**

1. Go to https://platform.openai.com/api-keys
2. Sign in with your OpenAI account (create one if needed)
3. Click "Create new secret key"
4. Copy the key and paste it in your `.env` file
5. Keep this key private - never commit it to version control

#### Step 4: Start the backend server

```bash
npm start
```

The backend will start on `http://localhost:5000`

Expected output:

```
Server running on port 5000
Connected to SQLite database
```

### 3. Frontend Setup

#### Step 1: Open a new terminal and navigate to frontend directory

```bash
cd frontend
```

#### Step 2: Install dependencies

```bash
npm install
```

#### Step 3: Start the development server

```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

Expected output:

```
VITE v7.2.4  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

## Running Both Services

You need **two terminal windows/tabs**:

**Terminal 1 - Backend:**

```bash
cd backend
npm install  # First time only
npm start
```

**Terminal 2 - Frontend:**

```bash
cd frontend
npm install  # First time only
npm run dev
```

Then open your browser to `http://localhost:5173`

## Available Scripts

### Backend

- `npm start` - Start the Express server

### Frontend

- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Features

### Authentication

- User registration and login
- JWT token-based authentication
- Secure password hashing with bcrypt

### Medical Cases

- Create new medical cases for patients
- AI-powered diagnosis sessions using OpenAI GPT
- Real-time chat interface for doctor-AI interaction
- Treatment plan recommendations

### Patient Management

- Add and view patients
- Track patient medical cases
- View patient details and history

## Technology Stack

### Backend

- **Express.js** - Web server framework
- **SQLite** - Database
- **OpenAI API** - AI/GPT integration
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend

- **React 19** - UI framework
- **React Router** - Client-side routing
- **Vite** - Build tool and dev server
- **Lucide React** - Icons
- **Tailwind CSS** - Styling

## Environment Variables

### Backend (.env file)

| Variable         | Description                          | Example       |
| ---------------- | ------------------------------------ | ------------- |
| `OPENAI_API_KEY` | Your OpenAI API key (required)       | `sk-...`      |
| `PORT`           | Port for backend server              | `5000`        |
| `NODE_ENV`       | Environment (development/production) | `development` |

## Troubleshooting

### OpenAI API Key Not Working

- Verify the API key is correctly copied (no extra spaces)
- Check that the API key has the correct permissions
- Ensure your OpenAI account has credits/billing enabled

### Backend Won't Start

- Check if port 5000 is already in use
- Run `npm install` to ensure all dependencies are installed
- Check the `.env` file exists in the backend directory

### Frontend Won't Start

- Clear node_modules: `rm -rf node_modules` then `npm install`
- Check if port 5173 is available
- Verify the backend is running on port 5000

### Database Errors

- The SQLite database (`medical_assistant.db`) is auto-created on first run
- If corrupted, delete it and it will be recreated: `rm backend/medical_assistant.db`

## Security Notes

⚠️ **Important:**

- Never commit `.env` files to version control
- Keep your OpenAI API key private
- Use environment variables for all sensitive data
- In production, use proper secrets management

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Patients

- `GET /api/patients` - Get all patients
- `POST /api/patients` - Create new patient
- `GET /api/patients/:id` - Get patient details

### Cases

- `GET /api/cases/:id` - Get case details
- `POST /api/cases` - Create new case
- `POST /api/cases/:id/message` - Send message in case chat
