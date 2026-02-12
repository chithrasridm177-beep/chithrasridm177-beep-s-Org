
import { User, Course, Enrollment, UserRole } from '../types';
import { INITIAL_COURSES, ADMIN_USER, DEFAULT_STUDENT } from '../constants';

const DB_KEYS = {
  USERS: 'eduvantage_users',
  COURSES: 'eduvantage_courses',
  ENROLLMENTS: 'eduvantage_enrollments',
  SESSION: 'eduvantage_session'
};

class ApiService {
  constructor() {
    this.initDatabase();
  }

  private initDatabase() {
    if (!localStorage.getItem(DB_KEYS.USERS)) {
      localStorage.setItem(DB_KEYS.USERS, JSON.stringify([ADMIN_USER, DEFAULT_STUDENT]));
    }
    if (!localStorage.getItem(DB_KEYS.COURSES)) {
      localStorage.setItem(DB_KEYS.COURSES, JSON.stringify(INITIAL_COURSES));
    }
    if (!localStorage.getItem(DB_KEYS.ENROLLMENTS)) {
      localStorage.setItem(DB_KEYS.ENROLLMENTS, JSON.stringify([]));
    }
  }

  // Auth Endpoints
  async getCurrentUser(): Promise<User | null> {
    const session = localStorage.getItem(DB_KEYS.SESSION);
    return session ? JSON.parse(session) : null;
  }

  async login(email: string, role: UserRole): Promise<User> {
    const users: User[] = JSON.parse(localStorage.getItem(DB_KEYS.USERS) || '[]');
    let user = users.find(u => u.email === email && u.role === role);
    
    if (!user) {
      // Create a dummy user for the demo if it doesn't exist
      user = {
        id: `u-${Date.now()}`,
        name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
        email,
        role,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
      };
      const updatedUsers = [...users, user];
      localStorage.setItem(DB_KEYS.USERS, JSON.stringify(updatedUsers));
    }
    
    localStorage.setItem(DB_KEYS.SESSION, JSON.stringify(user));
    return user;
  }

  async logout() {
    localStorage.removeItem(DB_KEYS.SESSION);
  }

  // Course Endpoints
  async getCourses(): Promise<Course[]> {
    return JSON.parse(localStorage.getItem(DB_KEYS.COURSES) || '[]');
  }

  async addCourse(course: Course): Promise<Course> {
    const courses = await this.getCourses();
    const updated = [course, ...courses];
    localStorage.setItem(DB_KEYS.COURSES, JSON.stringify(updated));
    return course;
  }

  async updateCourse(courseId: string, updatedData: Partial<Course>): Promise<Course> {
    const courses = await this.getCourses();
    const index = courses.findIndex(c => c.id === courseId);
    if (index !== -1) {
      courses[index] = { ...courses[index], ...updatedData };
      localStorage.setItem(DB_KEYS.COURSES, JSON.stringify(courses));
      return courses[index];
    }
    throw new Error('Course not found');
  }

  async deleteCourse(courseId: string): Promise<void> {
    const courses = await this.getCourses();
    const filtered = courses.filter(c => c.id !== courseId);
    localStorage.setItem(DB_KEYS.COURSES, JSON.stringify(filtered));
    
    // Also remove enrollments for this course
    const enrollments: Enrollment[] = JSON.parse(localStorage.getItem(DB_KEYS.ENROLLMENTS) || '[]');
    const filteredEnrollments = enrollments.filter(e => e.courseId !== courseId);
    localStorage.setItem(DB_KEYS.ENROLLMENTS, JSON.stringify(filteredEnrollments));
  }

  // Enrollment & Progress Endpoints
  async getEnrollments(userId?: string): Promise<Enrollment[]> {
    const all: Enrollment[] = JSON.parse(localStorage.getItem(DB_KEYS.ENROLLMENTS) || '[]');
    return userId ? all.filter(e => e.userId === userId) : all;
  }

  async enroll(userId: string, courseId: string): Promise<Enrollment> {
    const enrollments = await this.getEnrollments();
    const existing = enrollments.find(e => e.userId === userId && e.courseId === courseId);
    if (existing) return existing;

    const newEnrollment: Enrollment = {
      userId,
      courseId,
      progress: 0,
      completedVideos: [],
      submissions: {}
    };
    
    localStorage.setItem(DB_KEYS.ENROLLMENTS, JSON.stringify([...enrollments, newEnrollment]));
    return newEnrollment;
  }

  async updateEnrollment(updated: Enrollment): Promise<Enrollment> {
    const all = await this.getEnrollments();
    const index = all.findIndex(e => e.userId === updated.userId && e.courseId === updated.courseId);
    if (index !== -1) {
      all[index] = updated;
      localStorage.setItem(DB_KEYS.ENROLLMENTS, JSON.stringify(all));
    }
    return updated;
  }

  // Admin Dashboard Endpoints
  async getAllStudents(): Promise<User[]> {
    const users: User[] = JSON.parse(localStorage.getItem(DB_KEYS.USERS) || '[]');
    return users.filter(u => u.role === UserRole.STUDENT);
  }

  async getStudentReport(studentId: string): Promise<{ user: User, enrollments: Enrollment[] } | null> {
    const users: User[] = JSON.parse(localStorage.getItem(DB_KEYS.USERS) || '[]');
    const user = users.find(u => u.id === studentId);
    if (!user) return null;
    
    const enrollments = await this.getEnrollments(studentId);
    return { user, enrollments };
  }
}

export const api = new ApiService();
