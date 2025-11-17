/**
 * Pomodoro Timer JavaScript
 * Handles timer logic, UI updates, and communication with backend API
 */

// Timer State
let timeLeft = 25 * 60; // 25 minutes in seconds
let totalTime = 25 * 60;
let timerInterval = null;
let isRunning = false;

// DOM Elements
const timerText = document.getElementById('timerText');
const statusText = document.getElementById('statusText');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const progressCircle = document.getElementById('progressCircle');
const completedCount = document.getElementById('completedCount');
const focusTime = document.getElementById('focusTime');

// Circle configuration
const radius = 140;
const circumference = 2 * Math.PI * radius;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeTimer();
    fetchProgressSummary();
    setupEventListeners();
});

/**
 * Initialize timer display and progress circle
 */
function initializeTimer() {
    progressCircle.style.strokeDasharray = circumference;
    progressCircle.style.strokeDashoffset = 0;
    updateTimerDisplay(timeLeft);
}

/**
 * Setup event listeners for buttons
 */
function setupEventListeners() {
    startBtn.addEventListener('click', handleStartClick);
    resetBtn.addEventListener('click', handleResetClick);
}

/**
 * Handle start button click
 */
function handleStartClick() {
    if (!isRunning) {
        startTimer();
    } else {
        pauseTimer();
    }
}

/**
 * Handle reset button click
 */
function handleResetClick() {
    resetTimer();
}

/**
 * Start the timer
 */
function startTimer() {
    isRunning = true;
    startBtn.textContent = 'Pause';
    startBtn.classList.remove('btn-start');
    startBtn.classList.add('btn-pause');
    statusText.textContent = 'In Progress';
    
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay(timeLeft);
        updateProgressCircle(timeLeft, totalTime);
        
        if (timeLeft <= 0) {
            handleSessionComplete();
        }
    }, 1000);
}

/**
 * Pause the timer
 */
function pauseTimer() {
    isRunning = false;
    clearInterval(timerInterval);
    startBtn.textContent = 'Resume';
    statusText.textContent = 'Paused';
}

/**
 * Reset the timer to initial state
 */
function resetTimer() {
    clearInterval(timerInterval);
    isRunning = false;
    timeLeft = totalTime;
    
    startBtn.textContent = 'Start';
    startBtn.classList.remove('btn-pause');
    startBtn.classList.add('btn-start');
    statusText.textContent = 'Ready to start';
    
    updateTimerDisplay(timeLeft);
    updateProgressCircle(timeLeft, totalTime);
}

/**
 * Update timer display with current time
 * @param {number} seconds - Time in seconds
 */
function updateTimerDisplay(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    timerText.textContent = `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Update circular progress indicator
 * @param {number} timeLeft - Remaining time in seconds
 * @param {number} totalTime - Total time in seconds
 */
function updateProgressCircle(timeLeft, totalTime) {
    const progress = timeLeft / totalTime;
    const offset = circumference * (1 - progress);
    progressCircle.style.strokeDashoffset = offset;
}

/**
 * Handle session completion
 */
function handleSessionComplete() {
    clearInterval(timerInterval);
    isRunning = false;
    
    // Update UI
    statusText.textContent = 'Session Complete!';
    startBtn.textContent = 'Start';
    startBtn.classList.remove('btn-pause');
    startBtn.classList.add('btn-start');
    
    // Play completion sound (optional)
    playCompletionSound();
    
    // Log session to backend
    sendSessionLog({
        duration: totalTime / 60, // in minutes
        completed: true,
        timestamp: new Date().toISOString()
    });
    
    // Reset for next session
    timeLeft = totalTime;
    updateTimerDisplay(timeLeft);
    updateProgressCircle(timeLeft, totalTime);
}

/**
 * Play a completion sound (optional)
 */
function playCompletionSound() {
    // Simple beep using Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    } catch (error) {
        console.log('Audio not supported');
    }
}

/**
 * Send session log to backend
 * @param {Object} sessionData - Session information
 */
async function sendSessionLog(sessionData) {
    try {
        const response = await fetch('/api/log-session', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(sessionData)
        });
        
        if (response.ok) {
            console.log('Session logged successfully');
            // Refresh progress summary
            fetchProgressSummary();
        } else {
            console.error('Failed to log session');
            showError('Failed to save session. Please try again.');
        }
    } catch (error) {
        console.error('Error logging session:', error);
        showError('Network error. Session not saved.');
    }
}

/**
 * Fetch progress summary from backend
 */
async function fetchProgressSummary() {
    try {
        const response = await fetch('/api/get-progress');
        
        if (response.ok) {
            const data = await response.json();
            updateProgressSummary(data);
        } else {
            console.error('Failed to fetch progress');
        }
    } catch (error) {
        console.error('Error fetching progress:', error);
    }
}

/**
 * Update progress summary display
 * @param {Object} data - Progress data from backend
 */
function updateProgressSummary(data) {
    completedCount.textContent = data.completed_sessions || 0;
    focusTime.textContent = `${data.total_focus_time || 0} min`;
}

/**
 * Show error message to user
 * @param {string} message - Error message
 */
function showError(message) {
    // Simple error display - could be enhanced with a modal or toast
    const originalStatus = statusText.textContent;
    statusText.textContent = message;
    statusText.style.color = '#f44336';
    
    setTimeout(() => {
        statusText.textContent = originalStatus;
        statusText.style.color = '#666';
    }, 3000);
}

/**
 * Prevent accidental page refresh during active session
 */
window.addEventListener('beforeunload', (event) => {
    if (isRunning) {
        event.preventDefault();
        event.returnValue = 'Timer is running. Are you sure you want to leave?';
        return event.returnValue;
    }
});
