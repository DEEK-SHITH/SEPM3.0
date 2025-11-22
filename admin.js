import { databaseManager } from './database-manager.js';
import { timetableGenerator } from './timetable-generator.js';

class InstitutionalAdminDashboard {
  constructor() {
    this.currentData = {
      courses: [],
      faculty: [],
      rooms: [],
      activities: [],
      editingItem: null
    };
    this.chartData = {};
    this.currentTimetable = null;
    this.institutionSettings = {};
    this.timetableSettings = {};
    this.init();
  }

  async init() {
    document.addEventListener('DOMContentLoaded', async () => {
      console.log('Institutional Admin Dashboard loaded');
      
      if (!this.checkAuth()) {
        return;
      }

      await this.loadInstitutionSettings();
      await this.loadAllData();
      this.setupEventListeners();
      this.setupFormHandlers();
      
      // Show dashboard by default
      this.showSection('dashboard');
    });
  }

  checkAuth() {
    const userRole = localStorage.getItem('userRole');
    if (userRole !== 'admin') {
      window.location.href = 'login.html';
      return false;
    }
    return true;
  }

  setupEventListeners() {
    // Logout
    document.getElementById('logoutBtn')?.addEventListener('click', () => {
      localStorage.removeItem('userRole');
      localStorage.removeItem('userData');
      window.location.href = 'login.html';
    });

    // Sidebar Navigation
    document.querySelectorAll('.menu-item').forEach(item => {
      item.addEventListener('click', (e) => {
        document.querySelectorAll('.menu-item').forEach(el => el.classList.remove('active'));
        e.currentTarget.classList.add('active');
        
        const sectionId = e.currentTarget.getAttribute('onclick').match(/'([^']+)'/)[1];
        this.showSection(sectionId);
      });
    });
  }

  showSection(sectionId) {
    document.querySelectorAll('.content-section').forEach(el => el.classList.remove('active'));
    const target = document.getElementById(sectionId);
    if (target) {
      target.classList.add('active');
    }
  }

  showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = 'flex';
  }

  hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = 'none';
  }

  // --- Modal & Edit Logic ---

  openAddModal(type) {
    // Reset form
    const formId = `add${type.charAt(0).toUpperCase() + type.slice(1)}Form`;
    const form = document.getElementById(formId);
    if (form) {
      form.reset();
      // Clear hidden ID to ensure "Add" mode
      const idInput = form.querySelector('input[name="id"]');
      if (idInput) idInput.value = '';
    }

    // Set Title
    const titleId = `${type}ModalTitle`;
    const title = document.getElementById(titleId);
    if (title) title.textContent = `Add New ${type.charAt(0).toUpperCase() + type.slice(1)}`;

    this.showModal(`add${type.charAt(0).toUpperCase() + type.slice(1)}Modal`);
  }

  openEditModal(type, id) {
    let item;
    if (type === 'course') item = this.currentData.courses.find(c => c.id === id);
    if (type === 'faculty') item = this.currentData.faculty.find(f => f.id === id);
    if (type === 'room') item = this.currentData.rooms.find(r => r.id === id);

    if (!item) {
      this.showNotification('Item not found', 'error');
      return;
    }

    // Populate Form
    if (type === 'course') {
      document.getElementById('courseId').value = item.id;
      document.getElementById('courseCode').value = item.code;
      document.getElementById('courseName').value = item.name;
      document.getElementById('courseCredits').value = item.credits;
      document.getElementById('courseType').value = item.type;
      document.getElementById('courseDepartment').value = item.department || 'CSE';
      document.getElementById('courseSemester').value = item.semester || '1';
      document.getElementById('courseModalTitle').textContent = 'Edit Course';
    } else if (type === 'faculty') {
      document.getElementById('facultyId').value = item.id;
      document.getElementById('facultyCode').value = item.facultyId;
      document.getElementById('facultyName').value = item.name;
      document.getElementById('facultyEmail').value = item.email;
      document.getElementById('facultyDepartment').value = item.department || 'CSE';
      document.getElementById('facultyDesignation').value = item.designation;
      document.getElementById('facultyModalTitle').textContent = 'Edit Faculty';
    } else if (type === 'room') {
      document.getElementById('roomId').value = item.id;
      document.getElementById('roomCode').value = item.roomId;
      document.getElementById('roomName').value = item.name;
      document.getElementById('roomType').value = item.type;
      document.getElementById('roomCapacity').value = item.capacity;
      document.getElementById('roomDepartment').value = item.department || 'CSE';
      document.getElementById('roomModalTitle').textContent = 'Edit Room';
    }

    this.showModal(`add${type.charAt(0).toUpperCase() + type.slice(1)}Modal`);
  }

  async resetSystemData() {
    if (confirm('⚠️ WARNING: This will delete ALL courses, faculty, rooms, and timetables. This action cannot be undone. Are you sure?')) {
      try {
        databaseManager.resetAllData();
        this.showNotification('System data reset successfully', 'success');
        setTimeout(() => location.reload(), 1500);
      } catch (error) {
        this.showNotification('Error resetting data: ' + error.message, 'error');
      }
    }
  }

  // --- Data Loading ---

  async loadInstitutionSettings() {
    try {
      const settingsRes = await databaseManager.getInstitutionSettings();
      this.institutionSettings = settingsRes.data || {};

      if (this.institutionSettings.name) {
        document.getElementById('institutionName').value = this.institutionSettings.name;
        document.getElementById('institutionType').value = this.institutionSettings.type || 'college';
        document.getElementById('institutionAddress').value = this.institutionSettings.address || '';
        document.getElementById('institutionPhone').value = this.institutionSettings.phone || '';
        document.getElementById('institutionEmail').value = this.institutionSettings.email || '';
      } else {
        this.showModal('institutionSetupModal');
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  }

  async loadAllData() {
    try {
      const [coursesRes, facultyRes, roomsRes] = await Promise.all([
        databaseManager.getCourses(),
        databaseManager.getFaculty(),
        databaseManager.getRooms()
      ]);

      this.currentData.courses = coursesRes.data || [];
      this.currentData.faculty = facultyRes.data || [];
      this.currentData.rooms = roomsRes.data || [];

      this.updateDashboardStats();
      this.renderAllTables();
      
    } catch (error) {
      console.error('Error loading data:', error);
      this.showNotification('Error loading data', 'error');
    }
  }

  updateDashboardStats() {
    document.getElementById('totalCourses').textContent = this.currentData.courses.length;
    document.getElementById('totalFaculty').textContent = this.currentData.faculty.length;
    document.getElementById('totalRooms').textContent = this.currentData.rooms.length;
    document.getElementById('generatedTimetables').textContent = '0'; 
  }

  renderAllTables() {
    this.renderCoursesTable();
    this.renderFacultyTable();
    this.renderRoomsTable();
  }

  renderCoursesTable() {
    const tbody = document.querySelector('#coursesTable tbody');
    if (!tbody) return;

    tbody.innerHTML = this.currentData.courses.map(course => `
      <tr>
        <td>${course.code}</td>
        <td>${course.name}</td>
        <td>${course.credits}</td>
        <td><span class="badge ${course.type}">${course.type}</span></td>
        <td>
          <button class="btn-icon edit" onclick="adminDashboard.openEditModal('course', '${course.id}')" title="Edit"><i class="fas fa-edit"></i></button>
          <button class="btn-icon delete" onclick="adminDashboard.deleteItem('course', '${course.id}')" title="Delete"><i class="fas fa-trash"></i></button>
        </td>
      </tr>
    `).join('') || '<tr><td colspan="5" class="no-data">No courses found</td></tr>';
  }

  renderFacultyTable() {
    const tbody = document.querySelector('#facultyTable tbody');
    if (!tbody) return;

    tbody.innerHTML = this.currentData.faculty.map(faculty => `
      <tr>
        <td>${faculty.facultyId}</td>
        <td>${faculty.name}</td>
        <td>${faculty.department}</td>
        <td>${faculty.designation}</td>
        <td>
          <button class="btn-icon edit" onclick="adminDashboard.openEditModal('faculty', '${faculty.id}')" title="Edit"><i class="fas fa-edit"></i></button>
          <button class="btn-icon delete" onclick="adminDashboard.deleteItem('faculty', '${faculty.id}')" title="Delete"><i class="fas fa-trash"></i></button>
        </td>
      </tr>
    `).join('') || '<tr><td colspan="5" class="no-data">No faculty found</td></tr>';
  }

  renderRoomsTable() {
    const tbody = document.querySelector('#roomsTable tbody');
    if (!tbody) return;

    tbody.innerHTML = this.currentData.rooms.map(room => `
      <tr>
        <td>${room.roomId}</td>
        <td>${room.type}</td>
        <td>${room.capacity}</td>
        <td>${room.facilities?.join(', ') || '-'}</td>
        <td>
          <button class="btn-icon edit" onclick="adminDashboard.openEditModal('room', '${room.id}')" title="Edit"><i class="fas fa-edit"></i></button>
          <button class="btn-icon delete" onclick="adminDashboard.deleteItem('room', '${room.id}')" title="Delete"><i class="fas fa-trash"></i></button>
        </td>
      </tr>
    `).join('') || '<tr><td colspan="5" class="no-data">No rooms found</td></tr>';
  }

  setupFormHandlers() {
    document.getElementById('institutionSetupForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = {
        name: document.getElementById('institutionName').value,
        type: document.getElementById('institutionType').value,
        address: document.getElementById('institutionAddress').value,
        phone: document.getElementById('institutionPhone').value,
        email: document.getElementById('institutionEmail').value
      };
      
      await databaseManager.updateInstitutionSettings(formData);
      this.showNotification('Settings saved successfully', 'success');
      this.hideModal('institutionSetupModal');
    });

    // Generic Form Handler Logic
    const handleFormSubmit = async (e, type, createFn, updateFn) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const data = Object.fromEntries(formData.entries());
      const id = data.id; // Hidden ID field

      try {
        if (id) {
          // Update
          await updateFn.call(databaseManager, id, data);
          this.showNotification(`${type} updated successfully`, 'success');
        } else {
          // Create
          // Ensure we don't send empty ID
          delete data.id;
          await createFn.call(databaseManager, data);
          this.showNotification(`${type} added successfully`, 'success');
        }
        
        this.hideModal(`add${type}Modal`);
        e.target.reset();
        this.loadAllData();
      } catch (error) {
        console.error(error);
        this.showNotification(`Error saving ${type}: ${error.message || error}`, 'error');
      }
    };

    document.getElementById('addCourseForm')?.addEventListener('submit', (e) => 
      handleFormSubmit(e, 'Course', databaseManager.createCourse, databaseManager.updateCourse));

    document.getElementById('addFacultyForm')?.addEventListener('submit', (e) => 
      handleFormSubmit(e, 'Faculty', databaseManager.createFaculty, databaseManager.updateFaculty));

    document.getElementById('addRoomForm')?.addEventListener('submit', (e) => 
      handleFormSubmit(e, 'Room', databaseManager.createRoom, databaseManager.updateRoom));
  }

  async deleteItem(type, id) {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
      if (type === 'course') await databaseManager.deleteCourse(id);
      if (type === 'faculty') await databaseManager.deleteFaculty(id);
      if (type === 'room') await databaseManager.deleteRoom(id);
      
      this.showNotification('Item deleted', 'success');
      this.loadAllData();
    } catch (error) {
      console.error(error);
      this.showNotification('Error deleting item', 'error');
    }
  }

  showNotification(message, type = 'info') {
    const div = document.createElement('div');
    div.className = `status-message ${type}`;
    div.style.position = 'fixed';
    div.style.top = '20px';
    div.style.right = '20px';
    div.style.zIndex = '9999';
    div.style.minWidth = '300px';
    div.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    div.textContent = message;
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 3000);
  }

  async validateDataAndProceed() {
    const academicYear = document.getElementById('academicYear').value;
    const semester = document.getElementById('semesterSelect').value;
    const department = document.getElementById('departmentSelect').value;
    
    if (!academicYear || !semester || !department) {
      this.showNotification('Please fill all required fields', 'error');
      return;
    }

    const statusDiv = document.getElementById('dataValidationStatus');
    statusDiv.innerHTML = '<div class="status-message info">Validating data...</div>';

    if (this.currentData.courses.length === 0) {
      statusDiv.innerHTML = '<div class="status-message error">No courses found! Please add courses first.</div>';
      return;
    }

    statusDiv.innerHTML = '<div class="status-message success">Data validated! Proceed to constraints.</div>';
    nextStep(2);
  }

  async generateAdvancedTimetable() {
    const config = {
      academicYear: document.getElementById('academicYear').value,
      semester: document.getElementById('semesterSelect').value,
      department: document.getElementById('departmentSelect').value,
      classTeacher: document.getElementById('classTeacher').value,
      classRoom: document.getElementById('classRoom').value,
      maxClasses: parseInt(document.getElementById('maxClasses').value),
      labDuration: parseInt(document.getElementById('labDuration').value),
      lunchBreak: parseInt(document.getElementById('lunchBreak').value)
    };

    document.getElementById('resultsSection').style.display = 'block';
    document.getElementById('timetableResults').innerHTML = '<div class="loading-spinner"><div class="spinner"></div><p>Generating...</p></div>';

    try {
      const timetable = await timetableGenerator.generateTimetable(config);
      this.currentTimetable = timetable;
      
      // Validate and Stats
      const validation = timetableGenerator.validateTimetable(timetable);
      const stats = timetableGenerator.calculateTimetableStats(timetable);
      
      this.renderTimetable(timetable, validation, stats);
      
      if (validation.isValid) {
        this.showNotification('Timetable generated successfully!', 'success');
      } else {
        this.showNotification('Timetable generated with warnings', 'warning');
      }
    } catch (error) {
      console.error(error);
      document.getElementById('timetableResults').innerHTML = `<div class="status-message error">Generation failed: ${error.message}</div>`;
    }
  }

  renderTimetable(timetable, validation, stats) {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const timeSlots = ["8:30-9:30", "9:30-10:30", "10:30-11:00", "11:00-12:00", "12:00-1:00", "1:00-2:00", "2:00-4:00"];

    let html = `
      <div class="timetable-container">
        <div class="timetable-header">
          <h4>${timetable.department} - Semester ${timetable.semester}</h4>
          <p>Class Teacher: ${timetable.classTeacher} | Room: ${timetable.classRoom}</p>
        </div>
        
        <div class="stats-grid" style="margin: 1rem 0; grid-template-columns: repeat(4, 1fr);">
          <div class="stat-card info" style="padding: 1rem;">
            <div class="stat-content">
              <span class="stat-number">${stats.totalClasses}</span>
              <span class="stat-label">Classes</span>
            </div>
          </div>
          <div class="stat-card success" style="padding: 1rem;">
            <div class="stat-content">
              <span class="stat-number">${stats.totalHours}</span>
              <span class="stat-label">Hours</span>
            </div>
          </div>
          <div class="stat-card warning" style="padding: 1rem;">
            <div class="stat-content">
              <span class="stat-number">${stats.labSessions}</span>
              <span class="stat-label">Labs</span>
            </div>
          </div>
          <div class="stat-card ${validation.isValid ? 'success' : 'error'}" style="padding: 1rem;">
            <div class="stat-content">
              <span class="stat-number">${validation.isValid ? 'OK' : '!' }</span>
              <span class="stat-label">${validation.isValid ? 'Valid' : 'Conflicts'}</span>
            </div>
          </div>
        </div>

        <div class="timetable-table-container">
          <table class="timetable-table">
            <thead>
              <tr>
                <th>Time</th>
                ${days.map(d => `<th>${d}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
    `;

    timeSlots.forEach(slot => {
      html += `<tr><td style="font-weight:bold;">${slot}</td>`;
      days.forEach(day => {
        const classes = timetable.days[day] || [];
        const cls = classes.find(c => c.time === slot);
        
        if (cls) {
          let className = 'timetable-cell';
          let content = '';
          
          if (cls.isBreak) {
            className += ' break-slot';
            content = '<div style="text-align:center; font-weight:bold; color:#92400e;">BREAK</div>';
          } else if (cls.isLunch) {
            className += ' break-slot';
            content = '<div style="text-align:center; font-weight:bold; color:#92400e;">LUNCH</div>';
          } else if (cls.type === 'Free') {
             content = '-';
          } else {
            if (cls.type === 'Lab' || cls.isLab) className += ' lab';
            else className += ' theory';
            
            content = `
              <div class="course-code" style="font-weight:bold;">${cls.code || ''}</div>
              <div class="course-name" style="font-size:0.9em;">${cls.course}</div>
              <div class="teacher-name" style="font-size:0.8em; color:#666;">${cls.teacher}</div>
              <div class="room-name" style="font-size:0.8em; color:#666;">${cls.room}</div>
            `;
          }
          
          html += `<td class="${className}">${content}</td>`;
        } else {
          html += `<td>-</td>`;
        }
      });
      html += `</tr>`;
    });

    html += `</tbody></table></div>`;
    
    if (!validation.isValid) {
      html += `
        <div class="status-message error" style="margin-top: 1rem;">
          <strong>Conflicts Detected:</strong>
          <ul>${validation.errors.map(e => `<li>${e}</li>`).join('')}</ul>
        </div>
      `;
    }
    
    document.getElementById('timetableResults').innerHTML = html;
  }
}

const adminDashboard = new InstitutionalAdminDashboard();

window.adminDashboard = adminDashboard;
window.validateDataAndProceed = () => adminDashboard.validateDataAndProceed();
window.generateTimetable = () => adminDashboard.generateAdvancedTimetable();
window.nextStep = (step) => {
  document.querySelectorAll('.wizard-step').forEach(el => el.classList.remove('active'));
  document.getElementById('step' + step).classList.add('active');
};
window.prevStep = (step) => window.nextStep(step);
window.printTimetable = () => window.print();
window.downloadPDF = () => alert('PDF Download feature coming soon!');
