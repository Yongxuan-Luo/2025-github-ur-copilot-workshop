# Pomodoro Timer Web App Architecture

![UI Mock](image1)

## Overview

This document outlines the proposed architecture for a simple Pomodoro timer web application, built using Flask for the backend and HTML/CSS/JavaScript for the frontend. The design is guided by the provided UI mock.

---

## 1. Frontend (HTML/CSS/JavaScript)

- **UI Components:**
    - Timer display (countdown and circular progress)
    - Status display ("In Progress")
    - Start and Reset buttons
    - Progress summary ("Completed" & "Focus Time")
- **Timer Logic:**  
    - All timer functions (start, reset, progress visualization) are handled on the frontend using JavaScript.
- **User Interactions:**  
    - On timer completion or reset, the frontend notifies the backend of session status via API calls.
- **Styling:**  
    - UI is designed and styled according to the attached mock using CSS.

---

## 2. Backend (Flask)

- **Routes:**
    - `/` : Serves the main HTML page (can use Jinja templates or static HTML).
    - `/static/` : Serves CSS, JS, and image assets.
    - `/api/log-session` (POST): Receives session completion data from the frontend and appends it to a log file (JSON or CSV).
    - `/api/get-progress` (GET): Returns aggregate data on completed sessions and focus time for the frontend.
- **Session Log:**  
    - Stores session data in a flat file (JSON or CSV) for simplicity.
- **Static Asset Serving:**  
    - Serves CSS/JS and any needed images.

---

## 3. Data/Communication Flow

```plaintext
[User] <--> [Browser]
             |
             v
 [HTML/CSS/JavaScript Timer]
  |        ^   |
  |        |   |  AJAX/FETCH
  v        |   v
[Flask Backend]------>[Log File]
```

- Timer logic is fully managed on the frontend.
- Progress updates are sent to the backend via AJAX when a session ends.
- Progress summary is fetched from the backend and displayed on each page load.

---

## 4. Key Files

- `app.py` - Flask backend
- `templates/index.html` - Main page template
- `static/timer.js` - Frontend timer logic
- `static/style.css` - App styles
- `log.json` or `log.csv` - Session log

---

## 5. Features Matching Requirements

- **Frontend Timer:** Smooth countdown with circular progress, no backend dependency for timer logic.
- **Backend Logging/Progress:** Sessions recorded for a persistent progress summary.
- **Simple & Extensible:** Easy to expand, e.g., support for user authentication or analytics.

---

## Next Steps

1. Scaffold the Flask app with essential endpoints and templates.
2. Build the HTML/CSS layout, implementing the timer and progress with JavaScript.
3. Add AJAX requests for communicating with the backend.
4. Implement backend logic for session recording and progress aggregation.
