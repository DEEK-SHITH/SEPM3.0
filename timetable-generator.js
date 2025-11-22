import { databaseManager } from './database-manager.js';

class TimetableGenerator {
  constructor() {
    this.db = databaseManager;
  }

  async generateTimetable(departmentOrConfig, semester, section) {
    let department, config;
    
    if (typeof departmentOrConfig === 'object') {
      config = departmentOrConfig;
      department = config.department;
      semester = config.semester;
      section = config.section || 'A'; // Default section if not provided
    } else {
      department = departmentOrConfig;
    }

    console.log(`Generating timetable for ${department} - Sem ${semester} - Sec ${section}`);
    
    // 1. Get necessary data
    const coursesRes = await this.db.getCoursesByDepartmentAndSemester(department, semester);
    const settingsRes = await this.db.getTimetableSettings();
    
    let courses = [];
    if (coursesRes.success) {
      courses = coursesRes.data;
    }
    
    // Fallback to sample courses if none found (for demo purposes)
    if (courses.length === 0) {
      console.log('No courses found, using sample data');
      courses = this.getSampleCourses(department, semester);
    }

    const settings = settingsRes.success ? settingsRes.data : this.getDefaultSettings();
    const days = settings.days || ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const timeSlots = settings.timeSlots || this.getDefaultTimeSlots();

    // 2. Initialize empty timetable structure
    const timetable = {
      department,
      semester,
      section,
      generatedAt: new Date().toISOString(),
      days: {}
    };

    days.forEach(day => {
      timetable.days[day] = [];
    });

    // 3. Simple allocation (Round Robin)
    let courseIndex = 0;
    
    days.forEach(day => {
      timeSlots.forEach(slot => {
        if (slot.isBreak || slot.isLunch) {
           timetable.days[day].push({
             time: `${slot.start}-${slot.end}`,
             type: slot.type,
             isBreak: slot.isBreak,
             isLunch: slot.isLunch,
             course: slot.type === 'lunch' ? 'Lunch' : 'Break'
           });
        } else {
           // Assign a course if available
           if (courses.length > 0) {
             // Simple logic: distribute courses evenly
             // In a real app, check for faculty availability, room availability, etc.
             const course = courses[courseIndex % courses.length];
             
             // For labs, we might need 2 slots, but keeping it simple for now
             const isLab = course.type.toLowerCase().includes('lab') && slot.duration >= 2;
             
             timetable.days[day].push({
               time: `${slot.start}-${slot.end}`,
               course: course.name,
               code: course.code,
               teacher: course.teacher || "TBA",
               room: "Room " + (100 + Math.floor(Math.random() * 10)), // Mock room
               type: course.type || "Theory",
               isLab: isLab
             });
             
             courseIndex++;
           } else {
             timetable.days[day].push({
               time: `${slot.start}-${slot.end}`,
               course: "Free",
               type: "Free"
             });
           }
        }
      });
    });

    return timetable;
  }

  getFacultySchedule(facultyName) {
    // Deprecated, use generateFacultySchedule
    return { name: facultyName, schedule: {} };
  }

  async generateFacultySchedule(facultyData) {
    const facultyName = `${facultyData.firstName} ${facultyData.lastName}`;
    console.log(`Generating schedule for faculty: ${facultyName}`);
    
    const schedule = {
      facultyId: facultyData.facultyId,
      name: facultyName,
      department: facultyData.department,
      courses: [], // Will populate
      schedule: {}
    };
    
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    days.forEach(day => schedule.schedule[day] = []);
    
    // Generate timetables for a few sections to find where this faculty teaches
    // In a real DB, we would query: SELECT * FROM timetables WHERE teacher = facultyName
    
    const sections = ['A', 'B'];
    const semester = '5'; // Assuming faculty teaches 5th sem for demo
    
    for (const section of sections) {
      const timetable = await this.generateTimetable(facultyData.department, semester, section);
      
      days.forEach(day => {
        timetable.days[day].forEach(slot => {
          if (slot.teacher && slot.teacher.includes(facultyData.lastName)) { // Simple matching
             schedule.schedule[day].push({
               ...slot,
               group: `${semester}th ${section}`,
               students: 60 // Mock
             });
             if (!schedule.courses.includes(slot.course)) {
               schedule.courses.push(slot.course);
             }
          }
        });
      });
    }
    
    return schedule;
  }

  getSampleCourses(department, semester) {
    return [
      { code: "CSE501", name: "Database Management Systems", credits: 4, type: "Theory", teacher: "Dr. Franklin Y" },
      { code: "CSE502", name: "Advanced Java Programming", credits: 4, type: "Theory", teacher: "Dr. Priya K" },
      { code: "CSE503", name: "Design and Analysis of Algorithms", credits: 3, type: "Theory", teacher: "Prof. Sharma" },
      { code: "CSE504", name: "Software Engineering", credits: 3, type: "Theory", teacher: "Jovita P.X" },
      { code: "CSE505", name: "Big Data Analytics", credits: 3, type: "Theory", teacher: "Dr. Novel Q" },
      { code: "CSE501L", name: "DBMS Lab", credits: 2, type: "Lab", teacher: "Dr. Franklin Y" }
    ];
  }

  getDefaultSettings() {
    return {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    };
  }

  getDefaultTimeSlots() {
    return [
      { start: "8:30", end: "9:30", duration: 1, type: "theory" },
      { start: "9:30", end: "10:30", duration: 1, type: "theory" },
      { start: "10:30", end: "11:00", duration: 0.5, type: "break", isBreak: true },
      { start: "11:00", end: "12:00", duration: 1, type: "theory" },
      { start: "12:00", end: "1:00", duration: 1, type: "lunch", isLunch: true },
      { start: "1:00", end: "2:00", duration: 1, type: "theory" },
      { start: "2:00", end: "3:00", duration: 1, type: "theory" },
      { start: "3:00", end: "4:00", duration: 1, type: "theory" }
    ];
  }
  validateTimetable(timetable) {
    const errors = [];
    if (!timetable) {
      errors.push("Timetable is null");
      return { isValid: false, errors };
    }
    
    // Check for conflicts (basic check)
    const days = Object.keys(timetable.days);
    days.forEach(day => {
      const slots = timetable.days[day];
      // Check for overlapping slots? 
      // For now, just check if we have too many classes
      if (slots.length > 8) {
        errors.push(`Too many classes on ${day}`);
      }
    });

    return { isValid: errors.length === 0, errors };
  }

  calculateTimetableStats(timetable) {
    let totalClasses = 0;
    let totalHours = 0;
    let labSessions = 0;
    const uniqueCourses = new Set();

    if (timetable && timetable.days) {
      Object.values(timetable.days).forEach(daySlots => {
        daySlots.forEach(slot => {
          if (!slot.isBreak && !slot.isLunch && !slot.isFree) {
            totalClasses++;
            // Estimate duration if not present
            const duration = slot.duration || 1; 
            totalHours += duration;
            if (slot.course) uniqueCourses.add(slot.course);
            if (slot.isLab || slot.type === 'Lab') labSessions++;
          }
        });
      });
    }

    return {
      totalClasses,
      totalHours,
      uniqueCourses: uniqueCourses.size,
      labSessions
    };
  }
}

export const timetableGenerator = new TimetableGenerator();
