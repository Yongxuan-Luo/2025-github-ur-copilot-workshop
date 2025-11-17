"""
Pomodoro Timer Flask Backend
Serves the timer application and provides API endpoints for session logging and progress tracking.
"""

from flask import Flask, render_template, jsonify, request
import json
import os
from datetime import datetime

app = Flask(__name__)

# Configuration
LOG_FILE = 'log.json'

# Ensure log file exists
if not os.path.exists(LOG_FILE):
    with open(LOG_FILE, 'w') as f:
        json.dump([], f)


@app.route('/')
def index():
    """Serve the main timer page."""
    return render_template('index.html')


@app.route('/api/log-session', methods=['POST'])
def log_session():
    """
    Log a completed Pomodoro session.
    Expects JSON payload with session data (duration, timestamp, etc.).
    """
    try:
        session_data = request.get_json()
        
        # Validate input
        if not session_data:
            return jsonify({'error': 'No data provided'}), 400
        
        # Add timestamp if not provided
        if 'timestamp' not in session_data:
            session_data['timestamp'] = datetime.now().isoformat()
        
        # Read existing logs
        with open(LOG_FILE, 'r') as f:
            logs = json.load(f)
        
        # Append new session
        logs.append(session_data)
        
        # Write back to file
        with open(LOG_FILE, 'w') as f:
            json.dump(logs, f, indent=2)
        
        return jsonify({'success': True, 'message': 'Session logged successfully'}), 200
    
    except Exception as e:
        app.logger.error(f'Error logging session: {str(e)}')
        return jsonify({'error': 'Failed to log session'}), 500


@app.route('/api/get-progress', methods=['GET'])
def get_progress():
    """
    Get progress summary of all completed sessions.
    Returns total completed sessions and total focus time.
    """
    try:
        # Read logs
        with open(LOG_FILE, 'r') as f:
            logs = json.load(f)
        
        # Calculate summary
        total_sessions = len(logs)
        total_focus_time = sum(session.get('duration', 25) for session in logs)
        
        return jsonify({
            'completed_sessions': total_sessions,
            'total_focus_time': total_focus_time
        }), 200
    
    except Exception as e:
        app.logger.error(f'Error fetching progress: {str(e)}')
        return jsonify({'error': 'Failed to fetch progress'}), 500


if __name__ == '__main__':
    app.run(debug=True, port=5000)
