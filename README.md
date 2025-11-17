# GitHub Copilot Workshop

This is the work repository for Github Copilot Workshop in Github Universe Recap 2025, Jakarta, Indonesia.

## About

We are going to create Pomodoro web application using Python, JavaScript, HTML, and CSS.

## Getting started with `uv` and `venv`

### uv

Install `uv` if you don't have it in your system yet. `uv` is a modern, high-performance Python package manager and installer written in Rust. It serves as a drop-in replacement for traditional Python package management tools like pip, offering significant improvements in speed, reliability, and dependency resolution.. Go to this file to install `uv`: https://docs.astral.sh/uv/getting-started/installation/.

### venv
Install `venv` to create a virtual environment for this work project:
```bash
# install venv
uv venv
```

Activate `venv`:
```bash
# activate venv
source .venv/bin/activate
```

## Installation

1. **Install dependencies:**
   ```bash
   uv pip install -r requirements.txt
   ```
   
   Or using traditional pip:
   ```bash
   pip install -r requirements.txt
   ```

## Running the Application

1. **Start the Flask server:**
   ```bash
   python app.py
   ```

2. **Open your browser and navigate to:**
   ```
   http://localhost:5000
   ```

## Features

- ⏱️ **25-minute Pomodoro Timer** with visual countdown
- 🔄 **Circular Progress Indicator** showing time remaining
- ⏯️ **Start/Pause/Reset Controls** for managing sessions
- 📊 **Progress Tracking** - view completed sessions and total focus time
- 💾 **Persistent Data** - session logs saved to `log.json`
- 🔔 **Audio Notification** when session completes
- 📱 **Responsive Design** - works on desktop and mobile

## Project Structure

```
2025-github-ur-copilot-workshop/
├── app.py                 # Flask backend with API endpoints
├── requirements.txt       # Python dependencies
├── templates/
│   └── index.html        # Main HTML template
├── static/
│   ├── style.css         # Application styling
│   └── timer.js          # Timer logic and frontend code
├── log.json              # Session data (auto-created)
├── architecture.md       # Architecture documentation
└── plan.md              # Development plan
```

## API Endpoints

### POST `/api/log-session`
Log a completed Pomodoro session.

**Request Body:**
```json
{
  "duration": 25,
  "completed": true,
  "timestamp": "2025-11-18T10:30:00.000Z"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Session logged successfully"
}
```

### GET `/api/get-progress`
Get progress summary of all completed sessions.

**Response:**
```json
{
  "completed_sessions": 5,
  "total_focus_time": 125
}
```

## Usage

1. Click **Start** to begin a 25-minute Pomodoro session
2. The circular progress indicator will show time remaining
3. You can **Pause** the timer at any time
4. Click **Reset** to start over
5. When the timer completes, your session is automatically logged
6. View your progress in the **Progress Summary** section

---

# How the Pomodoro Timer App Works

## Overview

The Pomodoro Timer web app helps users focus by timing 25-minute work sessions and tracking progress. The timer runs entirely in the browser, while session data is logged and summarized by the Flask backend.

## User Flow

```mermaid
flowchart TD
    A[User opens app] --> B[Frontend loads timer & progress]
    B --> C[User clicks Start]
    C --> D[Timer counts down]
    D --> E[User can Pause or Reset]
    E --> D
    D --> F[Timer completes]
    F --> G[Session logged via AJAX]
    G --> H[Progress summary updated]
    H --> I[User views updated stats]
```

## Sequence Diagram

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend (Browser)
    participant B as Flask Backend
    participant L as log.json

    U->>F: Open app
    F->>B: GET /api/get-progress
    B->>L: Read log.json
    B-->>F: Progress summary
    F-->>U: Display timer & progress
    U->>F: Click Start
    F-->>U: Start timer, show countdown
    U->>F: Pause/Reset (optional)
    F-->>U: Update timer display
    F->>B: POST /api/log-session (on completion)
    B->>L: Append session data
    B-->>F: Success response
    F->>B: GET /api/get-progress
    B->>L: Read log.json
    B-->>F: Updated progress
    F-->>U: Show updated stats
```

## Application Logic

- **Frontend (HTML/JS):**
  - Renders timer, progress, and controls
  - Handles timer logic (start, pause, reset, countdown)
  - Sends AJAX requests to backend for logging and fetching progress
  - Updates UI based on backend responses

- **Backend (Flask):**
  - Serves main page and static assets
  - Receives session logs and appends to `log.json`
  - Aggregates progress stats and returns to frontend

## Data Persistence

- Each completed session is logged in `log.json` with duration and timestamp
- Progress summary is calculated from all logged sessions

## Error Handling

- Frontend disables buttons in invalid states
- Shows error messages if AJAX requests fail
- Backend validates input and handles file errors

---
