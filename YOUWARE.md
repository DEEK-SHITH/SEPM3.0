# Smart Timetable Management System

## Project Overview
A comprehensive web-based timetable management system designed for educational institutions. It features role-based access for Admins, Faculty, and Students, with automated conflict-free timetable generation.

### Tech Stack
- **Frontend**: HTML5, CSS3 (Modern Variables & Flexbox/Grid), JavaScript (ES6 Modules)
- **State Management**: LocalStorage (Persistent client-side database)
- **Styling**: Custom CSS with responsive design and glassmorphism effects

## Project Structure
```
/
├── index.html              # Landing page
├── login.html              # Authentication page
├── admin.html              # Admin Dashboard (Timetable generation, Data mgmt)
├── faculty.html            # Faculty Dashboard (Schedule view)
├── student.html            # Student Dashboard (Timetable view)
├── style.css               # Global styles and component definitions
├── admin.js                # Admin dashboard logic
├── auth.js                 # Authentication manager
├── database-manager.js     # LocalStorage database abstraction
├── timetable-generator.js  # Core algorithm for timetable generation
└── YOUWARE.md              # Project documentation
```

## Key Features
- **Admin Dashboard**: 
  - Manage Courses, Faculty, and Rooms.
  - Generate conflict-free timetables using constraints (max classes, lab duration).
  - View system analytics and validation reports.
- **Student Portal**: View weekly/daily schedules, download timetables.
- **Faculty Portal**: View teaching schedules, student groups.
- **Smart Generation**: Automatic allocation of rooms and faculty with conflict detection.

## Development Guide

### Prerequisites
- VS Code
- "Live Server" extension (Required for ES6 Modules)

### How to Run
1. Open the project folder in VS Code.
2. Right-click `index.html`.
3. Select **"Open with Live Server"**.
4. The app will launch at `http://127.0.0.1:5500/`.

### Common Tasks
- **Reset Data**: Clear your browser's LocalStorage to reset the database.
- **Add Sample Data**: The system automatically initializes with default settings if empty.
- **Modify Constraints**: Edit `timetable-generator.js` to change default time slots or rules.

## Architecture Notes
- **Data Persistence**: All data is stored in `localStorage` via `database-manager.js`. This simulates a backend database.
- **Modular Logic**: 
  - `timetable-generator.js` contains the scheduling algorithm.
  - `auth.js` handles session management and role checks.
- **CSS Variables**: `style.css` uses CSS variables (`--primary`, `--text-primary`) for easy theming.

## Troubleshooting
- **CORS Errors**: Ensure you are using Live Server, not opening files directly (`file://`).
- **Missing Data**: If dashboards are empty, go to Admin > Settings or use the "Add" buttons to populate data.
