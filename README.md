# Meet IQ — AI-Powered Meeting Intelligence

> Turn every meeting into actionable intelligence. Meet IQ uses AI to automatically transcribe your meetings and extract summaries, action items, and key decisions — so you can focus on the work, not the notes.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Step-by-Step Setup](#step-by-step-setup)
  - [1. Clone the Repository](#1-clone-the-repository)
  - [2. Backend Setup (Django)](#2-backend-setup-django)
  - [3. Frontend Setup (React + Vite)](#3-frontend-setup-react--vite)
  - [4. Run the Application](#4-run-the-application)
- [Default Login Credentials](#default-login-credentials)
- [Usage Guide](#usage-guide)
- [Common Errors & How to Fix Them](#common-errors--how-to-fix-them)
- [Environment Variables Reference](#environment-variables-reference)

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, Vite, Tailwind CSS, Framer Motion |
| **Backend** | Django 6, Django REST Framework, SimpleJWT |
| **AI Engine** | Google Gemini 2.0 Flash |
| **Task Queue** | Celery (eager mode for local dev) |
| **PDF Export** | WeasyPrint |
| **Database** | SQLite (dev) / PostgreSQL (prod) |
| **Package Manager** | pnpm (frontend), pip (backend) |

---

## Prerequisites

Make sure these are installed on your system before starting:

- **Python 3.11+** — `python3 --version`
- **Node.js 18+** — `node --version`
- **pnpm** — `npm install -g pnpm`
- **Git** — `git --version`

---

## Project Structure

```
Meet IQ/
├── backend/          ← Django API (runs on port 8000)
│   ├── apps/
│   │   ├── accounts/       ← User auth (register, login, profile)
│   │   ├── meetings/       ← Meeting upload & management
│   │   ├── processing/     ← Gemini AI & transcription tasks
│   │   ├── exports/        ← PDF export
│   │   └── integrations/   ← Slack & Jira (planned)
│   ├── config/
│   │   └── settings/
│   ├── templates/          ← PDF HTML template
│   ├── .env                ← Your secrets (DO NOT commit this)
│   └── manage.py
│
├── frontend/         ← React + Vite app (runs on port 5173)
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── services/       ← API layer (api.js, authService.js)
│   │   ├── hooks/
│   │   └── context/
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

---

## Step-by-Step Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url> "Meet IQ"
cd "Meet IQ"
```

---

### 2. Backend Setup (Django)

#### Step 2.1 — Create virtual environment

```bash
cd backend
python3 -m venv venv
```

#### Step 2.2 — Activate the virtual environment

```bash
# Linux / macOS
source venv/bin/activate

# Windows (Command Prompt)
venv\Scripts\activate.bat

# Windows (PowerShell)
venv\Scripts\Activate.ps1
```

You should see `(venv)` appear in your terminal prompt.

#### Step 2.3 — Install Python dependencies

```bash
pip install -r requirements.txt
```

#### Step 2.4 — Create the environment file

```bash
cp .env.example .env   # if .env.example exists, else create manually
```

Open `backend/.env` and fill in your values:

```env
SECRET_KEY=your-secret-key-here-change-this-in-production
DEBUG=True
GEMINI_API_KEY=your_gemini_api_key_here
```

> **Note:** If you don't have a Gemini API key, that is fine. The app has a **mock fallback mode** that generates sample AI output so you can still test all features.
>
> Get a free key at: https://aistudio.google.com/apikey

#### Step 2.5 — Run database migrations

```bash
python manage.py migrate
```

#### Step 2.6 — Create the admin user

```bash
python manage.py shell -c "
from apps.accounts.models import CustomUser
u, _ = CustomUser.objects.get_or_create(email='admin@meetiq.io')
u.set_password('password123')
u.full_name = 'Admin User'
u.is_active = True
u.save()
print('Admin user created: admin@meetiq.io / password123')
"
```

---

### 3. Frontend Setup (React + Vite)

Open a **new terminal**, then:

```bash
cd "Meet IQ/frontend"
pnpm install
```

---

### 4. Run the Application

You need **two terminals** running simultaneously:

#### Terminal 1 — Start Backend

```bash
cd "Meet IQ/backend"
source venv/bin/activate
python manage.py runserver
```

You should see:
```
Starting development server at http://127.0.0.1:8000/
```

#### Terminal 2 — Start Frontend

```bash
cd "Meet IQ/frontend"
pnpm dev
```

You should see:
```
VITE v5.x  ready in xxx ms
➜  Local:   http://localhost:5173/
```

#### Open the App

🌐 **Frontend:** http://localhost:5173  
📡 **Backend API Docs (Swagger):** http://localhost:8000/api/docs/

---

## Default Login Credentials

| Field | Value |
|---|---|
| **Email** | `admin@meetiq.io` |
| **Password** | `password123` |

---

## Usage Guide

### Uploading a Meeting

1. Log in with the credentials above
2. Click **"New Analysis"** in the left sidebar
3. Choose one of three input methods:
   - **Audio File** — upload an MP3 or WAV recording
   - **Transcript File** — upload a `.txt` or `.docx` file
   - **Paste Text** — paste a transcript directly into the text box
4. Give the meeting a name (optional) and set the date
5. Click **"Begin Analysis"**
6. Wait for processing to complete (usually 5–30 seconds)
7. View your intelligence report with summary, action items, and key decisions

### Exporting a Meeting Report

- On the **Results page**, click **"Export PDF"** to download a formatted report
- On the **Decisions page**, click **"Export PDF"** to export all decisions (only works if meetings exist)

### Managing Action Items

- Go to **Action Items** in the sidebar
- Filter by priority, status, or owner
- Click **"+ Add Item"** to manually create a task
- Change status (To Do → In Progress → Done) using the dropdown in each row

---

## Common Errors & How to Fix Them

### ❌ Error: "That port is already in use" (Backend)

**Cause:** Another process is already using port 8000.

**Fix:**
```bash
# Find and kill the process on port 8000
fuser -k 8000/tcp

# Then restart the server
python manage.py runserver
```

---

### ❌ Error: "Invalid email or password. Please try again."

**Cause:** The admin user does not exist in the database, or was created with a different password.

**Fix:** Run this command to reset the password:
```bash
cd backend
source venv/bin/activate
python manage.py shell -c "
from apps.accounts.models import CustomUser
u = CustomUser.objects.get(email='admin@meetiq.io')
u.set_password('password123')
u.save()
print('Password reset to: password123')
"
```

---

### ❌ Error: "Failed to upload meeting" or 401 Unauthorized

**Cause:** The JWT token has expired or the frontend is calling the wrong API endpoint.

**Fix:**
1. Log out of the app (click the logout icon in the sidebar)
2. Log back in — this gets a fresh token
3. If it persists, clear your browser's Local Storage:
   - Open DevTools (F12) → Application → Local Storage → `http://localhost:5173` → Clear All

---

### ❌ Error: "No module named 'weasyprint'"

**Cause:** WeasyPrint (used for PDF export) is not installed.

**Fix:**
```bash
cd backend
source venv/bin/activate
pip install WeasyPrint
```

On Linux you may also need system libraries:
```bash
sudo apt-get install libpango-1.0-0 libpangoft2-1.0-0 libpangocairo-1.0-0
```

---

### ❌ Error: "FutureWarning: google.generativeai package" on startup

**Status:** ✅ Already fixed in this codebase. The app uses the new `google-genai` SDK.

**If it appears:** Run `pip install google-genai` inside the virtual environment.

---

### ❌ Error: "CORS policy" in browser console

**Cause:** The frontend port does not match what the backend expects.

**Fix:** Check that your frontend is running on port `5173`, `5174`, or `5175`. These ports are all pre-approved in `backend/config/settings/base.py`.

If you are running on a different port, add it to the `CORS_ALLOWED_ORIGINS` list in `backend/config/settings/base.py`.

---

### ❌ Error: Frontend shows blank white screen

**Cause:** A JavaScript error crashed the app.

**Fix:**
1. Open DevTools → Console
2. Check for red error messages
3. Make sure the backend is running on port 8000
4. Try a hard refresh: `Ctrl+Shift+R`

---

### ❌ Error: "django.db.utils.OperationalError: no such table"

**Cause:** Database migrations have not been applied.

**Fix:**
```bash
cd backend
source venv/bin/activate
python manage.py migrate
```

---

## Environment Variables Reference

Create `backend/.env` with these keys:

```env
# Required
SECRET_KEY=your-django-secret-key       # Generate at: https://djecrety.ir/
DEBUG=True                              # Set to False in production

# Optional — AI Features
GEMINI_API_KEY=your_gemini_api_key      # Get from: https://aistudio.google.com/apikey
                                        # Leave blank to use mock mode

# Optional — Advanced
DATABASE_URL=sqlite:///db.sqlite3       # Default SQLite. Use postgres:// for production
REDIS_URL=memory://                     # Default in-memory. Use redis:// for production
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://localhost:5174
```

---

## API Documentation

Once the backend is running, visit:

👉 **http://localhost:8000/api/docs/** — Interactive Swagger UI

All available API endpoints are documented there. You can test them directly from the browser using the **"Try it out"** button after clicking **"Authorize"** with your JWT token.

---

## Notes for Submission

- The app runs in **mock AI mode** if no `GEMINI_API_KEY` is provided — all features still work with sample data.
- The task queue runs in **eager (synchronous) mode** locally, so no Redis or Celery worker is needed.
- SQLite is used as the database for local development — no PostgreSQL setup required.
