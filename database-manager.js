class AdvancedDatabaseManager {
  constructor() {
    this.collections = {
      COURSES: 'courses',
      FACULTY: 'faculty',
      ROOMS: 'rooms',
      TIMETABLES: 'timetables',
      DEPARTMENTS: 'departments',
      INSTITUTION: 'institution',
      SETTINGS: 'settings'
    };
    this.init();
  }

  init() {
    // Initialize if not exists
    if (!localStorage.getItem(this.collections.INSTITUTION)) {
      this.resetAllData();
      this.initializeInstitutionSettings();
    }
  }

  resetAllData() {
    Object.values(this.collections).forEach(collection => {
      localStorage.setItem(collection, JSON.stringify([]));
    });
  }

  initializeInstitutionSettings() {
    const institutionSettings = {
      id: 'institution_1',
      name: '',
      type: 'educational_institution',
      academicYear: '',
      semesters: [],
      departments: [],
      timetableSettings: {
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        timeSlots: [
          { start: "8:30", end: "9:30", duration: 1, type: "theory" },
          { start: "9:30", end: "10:30", duration: 1, type: "theory" },
          { start: "10:30", end: "11:00", duration: 0.5, type: "break", isBreak: true },
          { start: "11:00", end: "12:00", duration: 1, type: "theory" },
          { start: "12:00", end: "1:00", duration: 1, type: "lunch", isLunch: true },
          { start: "1:00", end: "2:00", duration: 1, type: "theory" },
          { start: "2:00", end: "4:00", duration: 2, type: "lab" }
        ],
        maxClassesPerDay: 6,
        labDuration: 2,
        lunchBreak: 60
      },
      createdAt: new Date().toISOString()
    };

    localStorage.setItem(this.collections.INSTITUTION, JSON.stringify([institutionSettings]));
    localStorage.setItem(this.collections.SETTINGS, JSON.stringify([institutionSettings.timetableSettings]));
  }

  async updateInstitutionSettings(settings) {
    try {
      const current = this.loadFromStorage(this.collections.INSTITUTION)[0] || {};
      const updated = {
        ...current,
        ...settings,
        updatedAt: new Date().toISOString()
      };
      
      this.saveToStorage(this.collections.INSTITUTION, [updated]);
      return { success: true, data: updated };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async updateTimetableSettings(settings) {
    try {
      this.saveToStorage(this.collections.SETTINGS, [settings]);
      return { success: true, data: settings };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async getInstitutionSettings() {
    const settings = this.loadFromStorage(this.collections.INSTITUTION);
    return { success: true, data: settings[0] || {} };
  }

  async getTimetableSettings() {
    const settings = this.loadFromStorage(this.collections.SETTINGS);
    return { success: true, data: settings[0] || {} };
  }

  // Enhanced CRUD operations with validation
  async createCourse(courseData) {
    try {
      // Validate required fields
      if (!courseData.code || !courseData.name || !courseData.department || !courseData.semester) {
        return { success: false, error: 'Missing required fields: code, name, department, semester' };
      }

      // Check for duplicate course code
      const existingCourses = this.loadFromStorage(this.collections.COURSES);
      const duplicate = existingCourses.find(course => 
        course.code === courseData.code && course.department === courseData.department
      );
      
      if (duplicate) {
        return { success: false, error: `Course with code ${courseData.code} already exists in ${courseData.department}` };
      }

      const newCourse = {
        id: 'course_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
        ...courseData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      existingCourses.push(newCourse);
      this.saveToStorage(this.collections.COURSES, existingCourses);
      
      return { success: true, id: newCourse.id, data: newCourse };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async createFaculty(facultyData) {
    try {
      if (!facultyData.facultyId || !facultyData.name || !facultyData.department) {
        return { success: false, error: 'Missing required fields: facultyId, name, department' };
      }

      const existingFaculty = this.loadFromStorage(this.collections.FACULTY);
      const duplicate = existingFaculty.find(faculty => 
        faculty.facultyId === facultyData.facultyId
      );
      
      if (duplicate) {
        return { success: false, error: `Faculty with ID ${facultyData.facultyId} already exists` };
      }

      const newFaculty = {
        id: 'faculty_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
        ...facultyData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      existingFaculty.push(newFaculty);
      this.saveToStorage(this.collections.FACULTY, existingFaculty);
      
      return { success: true, id: newFaculty.id, data: newFaculty };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async createRoom(roomData) {
    try {
      if (!roomData.roomId || !roomData.name || !roomData.type || !roomData.capacity) {
        return { success: false, error: 'Missing required fields: roomId, name, type, capacity' };
      }

      const existingRooms = this.loadFromStorage(this.collections.ROOMS);
      const duplicate = existingRooms.find(room => 
        room.roomId === roomData.roomId
      );
      
      if (duplicate) {
        return { success: false, error: `Room with ID ${roomData.roomId} already exists` };
      }

      const newRoom = {
        id: 'room_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
        ...roomData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      existingRooms.push(newRoom);
      this.saveToStorage(this.collections.ROOMS, existingRooms);
      
      return { success: true, id: newRoom.id, data: newRoom };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async createTimetable(timetableData) {
    try {
      const existingTimetables = this.loadFromStorage(this.collections.TIMETABLES);
      
      const newTimetable = {
        id: 'timetable_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
        ...timetableData,
        createdAt: new Date().toISOString(),
        status: 'draft'
      };
      
      existingTimetables.push(newTimetable);
      this.saveToStorage(this.collections.TIMETABLES, existingTimetables);
      
      return { success: true, id: newTimetable.id, data: newTimetable };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Enhanced search with multiple criteria
  async searchCourses(query, filters = {}) {
    const courses = this.loadFromStorage(this.collections.COURSES);
    
    let results = courses;
    
    // Text search
    if (query && query.trim()) {
      const q = query.toLowerCase();
      results = results.filter(course =>
        (course.code && course.code.toLowerCase().includes(q)) ||
        (course.name && course.name.toLowerCase().includes(q)) ||
        (course.department && course.department.toLowerCase().includes(q)) ||
        (course.teacher && course.teacher.toLowerCase().includes(q))
      );
    }
    
    // Filter by department
    if (filters.department) {
      results = results.filter(course => course.department === filters.department);
    }
    
    // Filter by semester
    if (filters.semester) {
      results = results.filter(course => course.semester === filters.semester.toString());
    }
    
    // Filter by type
    if (filters.type) {
      results = results.filter(course => course.type === filters.type);
    }
    
    // Filter by status
    if (filters.active !== undefined) {
      results = results.filter(course => course.active === filters.active);
    }
    
    return { success: true, data: results };
  }

  async searchFaculty(query, filters = {}) {
    const faculty = this.loadFromStorage(this.collections.FACULTY);
    
    let results = faculty;
    
    if (query && query.trim()) {
      const q = query.toLowerCase();
      results = results.filter(faculty =>
        (faculty.facultyId && faculty.facultyId.toLowerCase().includes(q)) ||
        (faculty.name && faculty.name.toLowerCase().includes(q)) ||
        (faculty.department && faculty.department.toLowerCase().includes(q)) ||
        (faculty.email && faculty.email.toLowerCase().includes(q)) ||
        (faculty.specialization && faculty.specialization.toLowerCase().includes(q))
      );
    }
    
    if (filters.department) {
      results = results.filter(faculty => faculty.department === filters.department);
    }
    
    if (filters.designation) {
      results = results.filter(faculty => faculty.designation === filters.designation);
    }
    
    if (filters.active !== undefined) {
      results = results.filter(faculty => faculty.active === filters.active);
    }
    
    return { success: true, data: results };
  }

  async searchRooms(query, filters = {}) {
    const rooms = this.loadFromStorage(this.collections.ROOMS);
    
    let results = rooms;
    
    if (query && query.trim()) {
      const q = query.toLowerCase();
      results = results.filter(room =>
        (room.roomId && room.roomId.toLowerCase().includes(q)) ||
        (room.name && room.name.toLowerCase().includes(q)) ||
        (room.department && room.department.toLowerCase().includes(q))
      );
    }
    
    if (filters.type) {
      results = results.filter(room => room.type === filters.type);
    }
    
    if (filters.department) {
      results = results.filter(room => room.department === filters.department);
    }
    
    if (filters.available !== undefined) {
      results = results.filter(room => room.available === filters.available);
    }
    
    if (filters.minCapacity) {
      results = results.filter(room => room.capacity >= filters.minCapacity);
    }
    
    return { success: true, data: results };
  }

  // Advanced analytics
  async getSystemAnalytics() {
    const [
      coursesRes,
      facultyRes,
      roomsRes,
      timetablesRes
    ] = await Promise.all([
      this.getCourses(),
      this.getFaculty(),
      this.getRooms(),
      this.getTimetables()
    ]);

    const courses = coursesRes.data || [];
    const faculty = facultyRes.data || [];
    const rooms = roomsRes.data || [];
    const timetables = timetablesRes.data || [];

    // Course statistics
    const courseStats = {
      total: courses.length,
      byDepartment: this.groupBy(courses, 'department'),
      byType: this.groupBy(courses, 'type'),
      bySemester: this.groupBy(courses, 'semester'),
      active: courses.filter(c => c.active).length,
      inactive: courses.filter(c => !c.active).length
    };

    // Faculty statistics
    const facultyStats = {
      total: faculty.length,
      byDepartment: this.groupBy(faculty, 'department'),
      byDesignation: this.groupBy(faculty, 'designation'),
      active: faculty.filter(f => f.active).length,
      averageExperience: faculty.reduce((sum, f) => sum + (f.experience || 0), 0) / faculty.length
    };

    // Room statistics
    const roomStats = {
      total: rooms.length,
      byType: this.groupBy(rooms, 'type'),
      byDepartment: this.groupBy(rooms, 'department'),
      available: rooms.filter(r => r.available).length,
      totalCapacity: rooms.reduce((sum, r) => sum + (r.capacity || 0), 0)
    };

    return {
      success: true,
      data: {
        courses: courseStats,
        faculty: facultyStats,
        rooms: roomStats,
        timetables: {
          total: timetables.length,
          published: timetables.filter(t => t.status === 'published').length,
          draft: timetables.filter(t => t.status === 'draft').length
        }
      }
    };
  }

  // Utility methods
  groupBy(array, key) {
    return array.reduce((result, item) => {
      const group = item[key] || 'Unknown';
      result[group] = (result[group] || 0) + 1;
      return result;
    }, {});
  }

  loadFromStorage(key) {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch (error) {
      console.error('Error loading from storage:', error);
      return [];
    }
  }

  saveToStorage(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error('Error saving to storage:', error);
      return false;
    }
  }

  // Keep other existing methods (getCourses, updateCourse, deleteCourse, etc.)
  async getCourses() {
    return { success: true, data: this.loadFromStorage(this.collections.COURSES) };
  }

  async getFaculty() {
    return { success: true, data: this.loadFromStorage(this.collections.FACULTY) };
  }

  async getRooms() {
    return { success: true, data: this.loadFromStorage(this.collections.ROOMS) };
  }

  async getTimetables() {
    return { success: true, data: this.loadFromStorage(this.collections.TIMETABLES) };
  }

  async updateCourse(courseId, updates) {
    const courses = this.loadFromStorage(this.collections.COURSES);
    const index = courses.findIndex(c => c.id === courseId);
    if (index === -1) {
      return { success: false, error: 'Course not found' };
    }
    
    courses[index] = {
      ...courses[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    
    this.saveToStorage(this.collections.COURSES, courses);
    return { success: true, data: courses[index] };
  }

  async deleteCourse(courseId) {
    const courses = this.loadFromStorage(this.collections.COURSES);
    const filtered = courses.filter(c => c.id !== courseId);
    this.saveToStorage(this.collections.COURSES, filtered);
    return { success: true };
  }

  // Similar update/delete methods for faculty and rooms...
  async updateFaculty(facultyId, updates) {
    const faculty = this.loadFromStorage(this.collections.FACULTY);
    const index = faculty.findIndex(f => f.id === facultyId);
    if (index === -1) {
      return { success: false, error: 'Faculty not found' };
    }
    
    faculty[index] = {
      ...faculty[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    
    this.saveToStorage(this.collections.FACULTY, faculty);
    return { success: true, data: faculty[index] };
  }

  async deleteFaculty(facultyId) {
    const faculty = this.loadFromStorage(this.collections.FACULTY);
    const filtered = faculty.filter(f => f.id !== facultyId);
    this.saveToStorage(this.collections.FACULTY, filtered);
    return { success: true };
  }

  async updateRoom(roomId, updates) {
    const rooms = this.loadFromStorage(this.collections.ROOMS);
    const index = rooms.findIndex(r => r.id === roomId);
    if (index === -1) {
      return { success: false, error: 'Room not found' };
    }
    
    rooms[index] = {
      ...rooms[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    
    this.saveToStorage(this.collections.ROOMS, rooms);
    return { success: true, data: rooms[index] };
  }

  async deleteRoom(roomId) {
    const rooms = this.loadFromStorage(this.collections.ROOMS);
    const filtered = rooms.filter(r => r.id !== roomId);
    this.saveToStorage(this.collections.ROOMS, filtered);
    return { success: true };
  }

  async deleteTimetable(timetableId) {
    const timetables = this.loadFromStorage(this.collections.TIMETABLES);
    const filtered = timetables.filter(t => t.id !== timetableId);
    this.saveToStorage(this.collections.TIMETABLES, filtered);
    return { success: true };
  }

  async getCoursesByDepartmentAndSemester(department, semester) {
    const courses = this.loadFromStorage(this.collections.COURSES);
    const filtered = courses.filter(course => 
      course.department === department && course.semester === semester.toString()
    );
    return { success: true, data: filtered };
  }

  async getAvailableRoomsByType(roomType) {
    const rooms = this.loadFromStorage(this.collections.ROOMS);
    const filtered = rooms.filter(room => 
      room.type === roomType && room.available === true
    );
    return { success: true, data: filtered };
  }

  async getDashboardStats() {
    const analytics = await this.getSystemAnalytics();
    if (!analytics.success) {
      return {
        totalCourses: 0,
        totalFaculty: 0,
        totalRooms: 0,
        totalTimetables: 0
      };
    }

    return {
      totalCourses: analytics.data.courses.total,
      totalFaculty: analytics.data.faculty.total,
      totalRooms: analytics.data.rooms.total,
      totalTimetables: analytics.data.timetables.total
    };
  }
}

const databaseManager = new AdvancedDatabaseManager();
export { databaseManager };