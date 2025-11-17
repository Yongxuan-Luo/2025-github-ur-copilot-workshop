# Pomodoro Timer Web App — Development Plan

This document details a step-by-step plan for developing the Pomodoro Timer web app as outlined in `architecture.md` and matching the UI mock.

---

## **Step 1: Project Setup**  
1. **Initialize the Repository**  
   - Structure: Place Flask backend in `app.py`, templates in `/templates/`, static assets in `/static/`.
   - Add `.gitignore`, `requirements.txt`, and instructions for `uv`/`venv` setup (see `README.md`).

---

## **Step 2: Backend Foundation (Flask App)**  
2. **Create Minimal Flask App**  
   - File: `app.py`  
   - Root route `/` that renders "Hello, World!" for initial test.  
   - Configure app to serve static files and templates.

3. **Verify Template Rendering**  
   - File: `/templates/index.html`  
   - Add basic HTML to confirm Jinja rendering.

---

## **Step 3: Frontend Skeleton**  
4. **Build HTML Layout**  
   - File: `/templates/index.html`  
   - Implement skeleton for:
     - Timer display (with circular progress stub)
     - Status display
     - Start and Reset buttons
     - Progress summary section

5. **Create Base CSS**  
   - File: `/static/style.css`  
   - Add initial styling to match UI mock. Use meaningful CSS classes/IDs.

---

## **Step 4: Timer Logic Implementation**  
6. **Implement JavaScript Timer Functions**  
   - File: `/static/timer.js`  
   - Functions (easy to test):
     - `startTimer()`
     - `resetTimer()`
     - `updateTimerDisplay(timeLeft)`
     - `updateProgressCircle(timeLeft, totalTime)`
     - `handleSessionComplete()`

7. **Connect UI to JS**  
   - Use DOM event listeners for Start/Reset buttons.
   - Verify visual updates and button states.

---

## **Step 5: Backend API Endpoints**  
8. **Build Session-Logging API**  
   - Route: `/api/log-session` (POST)  
   - Function:  
     - `appendSessionLog(data)`: Accepts session info, appends to `log.json` or `log.csv`.

9. **Build Progress Fetch API**  
   - Route: `/api/get-progress` (GET)  
   - Function:
     - `getProgressSummary()`: Reads log file, aggregates session stats.

---

## **Step 6: AJAX Integration**  
10. **Implement Frontend AJAX Calls**  
    - In `/static/timer.js`:
      - `sendSessionLog(data)`: POST to backend on session complete.
      - `fetchProgressSummary()`: GET from backend during page load/reset.

---

## **Step 7: Data Persistence**  
11. **Ensure Reliable Session Logging**  
    - File: `log.json` or `log.csv`  
    - Test edge cases: file creation, empty/corrupted file, concurrent writes.

---

## **Step 8: Progress Display**  
12. **Display Progress on Frontend**  
    - JS Function: `updateProgressSummary(data)`  
    - Reflect “Completed” count & “Focus Time” in the UI.

---

## **Step 9: Polish & Error Handling**  
13. **Frontend Validations & UX Improvements**  
    - Disable buttons in invalid states.
    - Show error messages on AJAX failure.
    - Prevent double session starts.

14. **Backend Robustness**  
    - Validate session log input.
    - Handle exceptions, log errors.

---

## **Step 10: Testing**  
15. **Unit & Integration Tests**
    - Frontend:  
      - Test JS timer behavior, UI updates, AJAX calls.
    - Backend:  
      - Test API endpoints, log writing/reading.

---

## **Step 11: Documentation & Future Extensions**  
16. **Comment and Document Key Files & Functions**  
    - Update README and inline comments explaining main functions.

17. **Suggest Modular Extensions**
    - Modularize timer & progress logic for expandability (e.g., auth, analytics, long breaks).

---

## **Function Granularity Recommendations**

- **Frontend JS:**  
  - Keep each timer operation as separate, testable functions: starting, resetting, updating display, sending/fetching log.
- **Backend:**  
  - Each route delegates to a dedicated helper for logging or aggregation.

**Result:** Functions are easy to test and mock, enable fast iteration, and maintain clean separation of concerns.
