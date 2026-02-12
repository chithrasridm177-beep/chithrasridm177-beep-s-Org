
import React, { useState, useEffect } from 'react';
import { User, Course, Enrollment } from './types';
import { api } from './services/api';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Chatbot from './components/Chatbot';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import BrowseCourses from './pages/BrowseCourses';
import CourseView from './pages/CourseView';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState<'home' | 'login' | 'dashboard' | 'browse' | 'course'>('home');
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initApp = async () => {
      const [currentUser, allCourses] = await Promise.all([
        api.getCurrentUser(),
        api.getCourses()
      ]);
      
      setUser(currentUser);
      setCourses(allCourses);
      
      if (currentUser) {
        const userEnrollments = await api.getEnrollments(currentUser.id);
        setEnrollments(userEnrollments);
        setCurrentPage('dashboard');
      }
      setIsLoading(false);
    };
    initApp();
  }, []);

  const handleLogin = async (u: User) => {
    const loggedInUser = await api.login(u.email, u.role);
    setUser(loggedInUser);
    const userEnrollments = await api.getEnrollments(loggedInUser.id);
    setEnrollments(userEnrollments);
    setCurrentPage('dashboard');
  };

  const handleLogout = async () => {
    await api.logout();
    setUser(null);
    setEnrollments([]);
    setCurrentPage('home');
  };

  const handleEnroll = async (courseId: string) => {
    if (!user) {
      setCurrentPage('login');
      return;
    }
    const newEnrollment = await api.enroll(user.id, courseId);
    setEnrollments(prev => {
      const exists = prev.some(e => e.courseId === courseId);
      return exists ? prev : [...prev, newEnrollment];
    });
    setActiveCourseId(courseId);
    setCurrentPage('course');
  };

  const handleAddCourse = async (newCourse: Course) => {
    const saved = await api.addCourse(newCourse);
    setCourses(prev => [saved, ...prev]);
  };

  const handleUpdateCourse = async (courseId: string, updatedData: Partial<Course>) => {
    const updated = await api.updateCourse(courseId, updatedData);
    setCourses(prev => prev.map(c => c.id === courseId ? updated : c));
  };

  const handleDeleteCourse = async (courseId: string) => {
    await api.deleteCourse(courseId);
    setCourses(prev => prev.filter(c => c.id !== courseId));
    setEnrollments(prev => prev.filter(e => e.courseId !== courseId));
  };

  const handleUpdateEnrollment = async (updated: Enrollment) => {
    const saved = await api.updateEnrollment(updated);
    setEnrollments(prev => prev.map(e => (e.courseId === saved.courseId && e.userId === saved.userId ? saved : e)));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-bold animate-pulse">Initializing LMS Services...</p>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (currentPage) {
      case 'home': return <Home onStart={() => user ? setCurrentPage('dashboard') : setCurrentPage('login')} />;
      case 'login': return <Login onLogin={handleLogin} />;
      case 'browse': return <BrowseCourses courses={courses} enrollments={enrollments} onEnroll={handleEnroll} onViewCourse={(id) => { setActiveCourseId(id); setCurrentPage('course'); }} user={user} />;
      case 'dashboard': return (
        <Dashboard 
          user={user!} 
          enrollments={enrollments} 
          courses={courses} 
          onViewCourse={(id) => { setActiveCourseId(id); setCurrentPage('course'); }} 
          onBrowse={() => setCurrentPage('browse')} 
          onAddCourse={handleAddCourse}
          onUpdateCourse={handleUpdateCourse}
          onDeleteCourse={handleDeleteCourse}
        />
      );
      case 'course':
        const course = courses.find(c => c.id === activeCourseId);
        if (!course) return (
          <Dashboard 
            user={user!} 
            enrollments={enrollments} 
            courses={courses} 
            onViewCourse={() => {}} 
            onBrowse={() => setCurrentPage('browse')} 
            onAddCourse={handleAddCourse}
            onUpdateCourse={handleUpdateCourse}
            onDeleteCourse={handleDeleteCourse}
          />
        );
        return <CourseView course={course} user={user!} enrollment={enrollments.find(e => e.courseId === course.id)} onUpdateEnrollment={handleUpdateEnrollment} />;
      default: return <Home onStart={() => setCurrentPage('login')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar user={user} onLogout={handleLogout} />
      <div className="flex flex-1 overflow-hidden">
        {user && !['home', 'login'].includes(currentPage) && (
          <Sidebar role={user.role} activeTab={currentPage} onTabChange={(tab: any) => setCurrentPage(tab)} />
        )}
        <main className="flex-1 overflow-y-auto bg-slate-50 custom-scrollbar">
          {renderContent()}
        </main>
      </div>
      <Chatbot />
    </div>
  );
};

export default App;
