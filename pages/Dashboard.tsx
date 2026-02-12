
import React, { useState, useEffect } from 'react';
import { User, Enrollment, Course, UserRole } from '../types';
import { api } from '../services/api';
import { BookOpen, Award, CheckCircle, Clock, ArrowRight, Play, ExternalLink, Plus, X, Users, Trash2, Edit3, AlertTriangle, GraduationCap, FileText, ChevronRight } from 'lucide-react';

interface DashboardProps {
  user: User;
  enrollments: Enrollment[];
  courses: Course[];
  onViewCourse: (id: string) => void;
  onBrowse: () => void;
  onAddCourse: (course: Course) => void;
  onUpdateCourse: (id: string, data: Partial<Course>) => void;
  onDeleteCourse: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  user, enrollments, courses, onViewCourse, onBrowse, onAddCourse, onUpdateCourse, onDeleteCourse 
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<{ user: User, enrollments: Enrollment[] } | null>(null);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [deletingCourseId, setDeletingCourseId] = useState<string | null>(null);
  const [allStudents, setAllStudents] = useState<User[]>([]);
  const [allEnrollments, setAllEnrollments] = useState<Enrollment[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    youtubeId: '',
    duration: '10 Hours',
    level: 'Beginner' as const
  });

  useEffect(() => {
    if (user.role === UserRole.ADMIN) {
      const fetchAdminData = async () => {
        const [students, enrolls] = await Promise.all([
          api.getAllStudents(),
          api.getEnrollments()
        ]);
        setAllStudents(students);
        setAllEnrollments(enrolls);
      };
      fetchAdminData();
    }
  }, [user.role, courses.length, isModalOpen, isDeleteModalOpen]);

  const enrolledCourses = enrollments.map(e => ({
    ...e,
    details: courses.find(c => c.id === e.courseId)!
  })).filter(e => e.details);

  const stats = [
    { label: user.role === UserRole.ADMIN ? 'Total Courses' : 'Courses Enrolled', value: user.role === UserRole.ADMIN ? courses.length : enrollments.length, icon: BookOpen, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: user.role === UserRole.ADMIN ? 'Total Students' : 'Completed Lessons', value: user.role === UserRole.ADMIN ? allStudents.length : enrollments.reduce((acc, e) => acc + e.completedVideos.length, 0), icon: Users, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Certificates Issued', value: user.role === UserRole.ADMIN ? allEnrollments.filter(e => e.certificateId).length : enrollments.filter(e => e.certificateId).length, icon: Award, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Avg. Score', value: user.role === UserRole.ADMIN ? '82%' : (enrollments.find(e => e.testScore)?.testScore ? `${enrollments.find(e => e.testScore)?.testScore}%` : 'N/A'), icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
  ];

  const handleOpenAddModal = () => {
    setEditingCourse(null);
    setFormData({
      title: '',
      description: '',
      youtubeId: '',
      duration: '10 Hours',
      level: 'Beginner'
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (course: Course) => {
    setEditingCourse(course);
    setFormData({
      title: course.title,
      description: course.description,
      youtubeId: course.videos[0]?.youtubeId || '',
      duration: course.duration,
      level: course.level
    });
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCourse) {
      onUpdateCourse(editingCourse.id, {
        title: formData.title,
        description: formData.description,
        duration: formData.duration,
        level: formData.level,
        videos: editingCourse.videos.map((v, i) => i === 0 ? { ...v, youtubeId: formData.youtubeId } : v)
      });
    } else {
      const course: Course = {
        id: `course-${Date.now()}`,
        title: formData.title,
        description: formData.description,
        thumbnail: `https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=800&auto=format&fit=crop&sig=${Date.now()}`,
        duration: formData.duration,
        level: formData.level,
        author: user.name,
        videos: [{ id: `v-${Date.now()}`, title: 'Course Introduction', youtubeId: formData.youtubeId, duration: '15:00' }],
        notes: [],
        assignments: []
      };
      onAddCourse(course);
    }
    setIsModalOpen(false);
  };

  const handleDeleteConfirm = () => {
    if (deletingCourseId) {
      onDeleteCourse(deletingCourseId);
      setIsDeleteModalOpen(false);
      setDeletingCourseId(null);
    }
  };

  const viewStudentReport = async (studentId: string) => {
    const report = await api.getStudentReport(studentId);
    setSelectedStudent(report);
  };

  if (user.role === UserRole.ADMIN) {
    return (
      <div className="p-8 max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Command Center</h1>
            <p className="text-slate-500 font-medium mt-1">Full control over the EduVantage ecosystem.</p>
          </div>
          <button onClick={handleOpenAddModal} className="flex items-center gap-3 bg-purple-600 text-white px-8 py-4 rounded-[24px] font-bold shadow-xl shadow-purple-100 hover:scale-105 active:scale-95 transition-all">
            <Plus size={24} />
            <span>Publish Course</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex items-center gap-4 byjus-card">
              <div className={`w-14 h-14 ${s.bg} ${s.color} rounded-2xl flex items-center justify-center`}><s.icon size={28} /></div>
              <div>
                <div className="text-3xl font-black text-slate-900 leading-none">{s.value}</div>
                <div className="text-xs font-bold text-slate-400 mt-2 uppercase tracking-widest">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-[40px] p-8 border border-slate-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black text-slate-900">Manage Content</h2>
              <div className="text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full uppercase">{courses.length} courses online</div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b text-slate-400 text-[10px] font-black uppercase tracking-widest">
                    <th className="pb-4 px-2">Course Details</th>
                    <th className="pb-4 px-2">Metric</th>
                    <th className="pb-4 px-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {courses.map(course => (
                    <tr key={course.id} className="group hover:bg-slate-50 transition-colors">
                      <td className="py-5 px-2">
                        <div className="font-bold text-slate-800 text-lg">{course.title}</div>
                        <div className="text-[10px] font-bold text-purple-600 uppercase tracking-widest">{course.level} • {course.duration}</div>
                      </td>
                      <td className="py-5 px-2">
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-slate-700">{allEnrollments.filter(e => e.courseId === course.id).length} Students</span>
                          <span className="text-[10px] font-medium text-slate-400">Total Enrolled</span>
                        </div>
                      </td>
                      <td className="py-5 px-2 text-right">
                        <div className="flex items-center justify-end gap-3">
                          <button 
                            onClick={() => handleOpenEditModal(course)}
                            className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-purple-600 hover:bg-purple-100 rounded-2xl transition-all"
                          >
                            <Edit3 size={18} />
                          </button>
                          <button 
                            onClick={() => { setDeletingCourseId(course.id); setIsDeleteModalOpen(true); }}
                            className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-100 rounded-2xl transition-all"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-[40px] p-8 border border-slate-100 shadow-sm overflow-hidden flex flex-col">
            <h2 className="text-2xl font-black text-slate-900 mb-8">Active Users</h2>
            <div className="space-y-4 flex-1 overflow-y-auto custom-scrollbar pr-2">
              {allStudents.length === 0 ? (
                <div className="text-center py-10">
                  <p className="text-slate-400 text-sm font-medium">No students registered yet.</p>
                </div>
              ) : (
                allStudents.map(student => (
                  <div key={student.id} className="flex items-center justify-between p-4 bg-slate-50/80 rounded-[24px] hover:bg-purple-50 transition-colors border border-transparent hover:border-purple-100">
                    <div className="flex items-center gap-3">
                      <img src={student.avatar} className="w-12 h-12 rounded-2xl bg-white shadow-sm" alt="" />
                      <div className="min-w-0">
                        <div className="font-bold text-sm text-slate-800 truncate">{student.name}</div>
                        <div className="text-[10px] text-slate-400 font-bold uppercase truncate">{allEnrollments.filter(e => e.userId === student.id).length} Courses</div>
                      </div>
                    </div>
                    <button 
                      onClick={() => viewStudentReport(student.id)}
                      className="text-purple-600 hover:underline font-black text-[10px] uppercase tracking-widest shrink-0"
                    >
                      Report
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Student Detail Modal */}
        {selectedStudent && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-2xl rounded-[40px] p-10 relative animate-in zoom-in-95 duration-300 shadow-2xl max-h-[85vh] overflow-y-auto custom-scrollbar">
              <button onClick={() => setSelectedStudent(null)} className="absolute top-8 right-8 text-slate-400 hover:text-slate-600 transition-colors"><X size={28} /></button>
              
              <div className="flex items-center gap-6 mb-10">
                <img src={selectedStudent.user.avatar} className="w-24 h-24 rounded-[32px] bg-slate-100 border-4 border-slate-50 shadow-sm" alt="" />
                <div>
                  <h3 className="text-3xl font-black text-slate-900">{selectedStudent.user.name}</h3>
                  <p className="text-slate-500 font-medium">{selectedStudent.user.email}</p>
                  <div className="mt-2 inline-flex bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Active Student</div>
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-xl font-black text-slate-900 border-b pb-4">Enrollment Details</h4>
                {selectedStudent.enrollments.length === 0 ? (
                  <p className="text-slate-400 text-center py-8 font-medium">This student hasn't enrolled in any courses yet.</p>
                ) : (
                  selectedStudent.enrollments.map(enr => {
                    const course = courses.find(c => c.id === enr.courseId);
                    return (
                      <div key={enr.courseId} className="bg-slate-50 rounded-3xl p-6 border border-slate-100 space-y-4">
                        <div className="flex items-center justify-between">
                          <h5 className="text-lg font-bold text-slate-800">{course?.title || 'Unknown Course'}</h5>
                          <span className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">{enr.progress}% Done</span>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="bg-white p-3 rounded-2xl border border-slate-100 text-center">
                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Score</div>
                            <div className="font-bold text-slate-900">{enr.testScore ? `${enr.testScore}%` : '---'}</div>
                          </div>
                          <div className="bg-white p-3 rounded-2xl border border-slate-100 text-center">
                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Certificate</div>
                            <div className={`font-bold ${enr.certificateId ? 'text-green-600' : 'text-slate-300'}`}>
                              {enr.certificateId ? 'Issued' : 'N/A'}
                            </div>
                          </div>
                          <div className="bg-white p-3 rounded-2xl border border-slate-100 text-center col-span-2">
                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Assignment</div>
                            <div className="font-bold text-slate-900 truncate px-2">
                              {enr.submissions?.['main-assignment'] ? (
                                <a href={enr.submissions['main-assignment']} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline flex items-center justify-center gap-1">
                                  Link <ExternalLink size={12} />
                                </a>
                              ) : 'Pending'}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}

        {/* Course Modals */}
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-lg rounded-[40px] p-10 relative animate-in zoom-in-95 duration-300 shadow-2xl">
              <button onClick={() => setIsModalOpen(false)} className="absolute top-8 right-8 text-slate-400 hover:text-slate-600 transition-colors"><X size={24} /></button>
              <div className="mb-8">
                <h3 className="text-3xl font-black text-slate-900">{editingCourse ? 'Edit Content' : 'New Publication'}</h3>
                <p className="text-slate-500 font-medium">Update the global learning resources.</p>
              </div>
              
              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Title</label>
                  <input 
                    type="text" required placeholder="Mastering React JS" 
                    className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-purple-600 transition-all font-bold text-slate-800" 
                    value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">YouTube Video ID</label>
                  <input 
                    type="text" required placeholder="qz0aGYrrlhU" 
                    className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-purple-600 transition-all font-mono font-bold" 
                    value={formData.youtubeId} onChange={e => setFormData({...formData, youtubeId: e.target.value})} 
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Level</label>
                    <select className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none font-bold" value={formData.level} onChange={e => setFormData({...formData, level: e.target.value as any})}>
                      <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Duration</label>
                    <input type="text" required className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none font-bold" value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Description</label>
                  <textarea required className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-purple-600 font-medium" rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
                </div>
                <button type="submit" className="w-full bg-slate-900 text-white py-5 rounded-[24px] font-bold text-lg shadow-xl hover:bg-purple-600 transition-all active:scale-95">
                  {editingCourse ? 'Commit Changes' : 'Publish to Platform'}
                </button>
              </form>
            </div>
          </div>
        )}

        {isDeleteModalOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-sm rounded-[40px] p-8 text-center animate-in zoom-in-95 duration-300 shadow-2xl">
              <div className="w-20 h-20 bg-rose-50 text-rose-600 rounded-3xl flex items-center justify-center mx-auto mb-6"><AlertTriangle size={40} /></div>
              <h3 className="text-2xl font-black text-slate-900 mb-2">Delete Course?</h3>
              <p className="text-slate-500 text-sm mb-8 font-medium">This will permanently remove all learning data and student progress related to this module.</p>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setIsDeleteModalOpen(false)} className="py-4 bg-slate-100 text-slate-600 rounded-[20px] font-bold hover:bg-slate-200 transition-all">Keep it</button>
                <button onClick={handleDeleteConfirm} className="py-4 bg-rose-600 text-white rounded-[20px] font-bold shadow-lg shadow-rose-100 hover:bg-rose-700 transition-all">Yes, Delete</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Student Dashboard remains as defined...
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tight leading-none">Hello, {user.name.split(' ')[0]}!</h1>
          <p className="text-xl text-slate-500 font-medium mt-3">You've completed <span className="text-purple-600 font-bold">{enrollments.reduce((acc, e) => acc + e.completedVideos.length, 0)}</span> lessons so far. Keep going!</p>
        </div>
        <button onClick={onBrowse} className="flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-[24px] font-bold text-lg hover:bg-purple-600 transition-all shadow-xl shadow-slate-100 group">
          <span>Explore Library</span>
          <ArrowRight className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex items-center gap-4 byjus-card">
            <div className={`w-14 h-14 ${s.bg} ${s.color} rounded-2xl flex items-center justify-center`}><s.icon size={28} /></div>
            <div>
              <div className="text-3xl font-black text-slate-900 leading-none">{s.value}</div>
              <div className="text-[10px] font-black text-slate-400 mt-2 uppercase tracking-widest">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Active Learning</h2>
          <div className="text-xs font-bold text-purple-600 bg-purple-50 px-4 py-2 rounded-full uppercase tracking-widest">{enrolledCourses.length} courses in progress</div>
        </div>

        {enrolledCourses.length === 0 ? (
          <div className="bg-white rounded-[50px] p-20 border-2 border-dashed border-slate-200 flex flex-col items-center text-center">
            <div className="w-24 h-24 bg-purple-50 text-purple-600 rounded-[32px] flex items-center justify-center mb-8 rotate-3"><BookOpen size={48} /></div>
            <h3 className="text-3xl font-black text-slate-900 mb-3">Your shelf is empty!</h3>
            <p className="text-slate-500 max-w-md mb-10 font-medium text-lg">Enroll in a course today to start your journey.</p>
            <button onClick={onBrowse} className="bg-purple-600 text-white px-10 py-5 rounded-[24px] font-bold text-xl shadow-2xl shadow-purple-100 hover:scale-105 transition-all">Browse Courses</button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10">
            {enrolledCourses.map(enr => (
              <div key={enr.courseId} className="bg-white rounded-[40px] overflow-hidden shadow-sm border border-slate-100 group byjus-card">
                <div className="relative h-56 overflow-hidden">
                  <img src={enr.details.thumbnail} alt={enr.details.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-6 left-6 bg-white/95 backdrop-blur px-4 py-1.5 rounded-full text-[10px] font-black text-purple-600 uppercase tracking-widest shadow-sm">
                    {enr.details.level}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-purple-600 transition-colors">{enr.details.title}</h3>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Progress</span>
                    <span className="text-lg font-black text-slate-900">{enr.progress}%</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full mb-8 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-purple-500 to-blue-600 rounded-full transition-all duration-1000" style={{ width: `${enr.progress}%` }}></div>
                  </div>
                  <button onClick={() => onViewCourse(enr.courseId)} className="w-full flex items-center justify-center gap-3 py-5 rounded-[24px] font-bold text-lg bg-slate-900 text-white hover:bg-purple-600 transition-all shadow-xl shadow-slate-100">
                    <Play size={20} fill="currentColor" />
                    <span>Resume Lesson</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {enrolledCourses.some(e => e.certificateId) && (
        <div className="mt-16">
          <h2 className="text-3xl font-black text-slate-900 mb-8 tracking-tight">Achievements</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {enrolledCourses.filter(e => e.certificateId).map(enr => (
              <div key={enr.courseId} className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-100 rounded-[40px] p-8 flex items-center gap-6 group hover:scale-[1.02] transition-all">
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-amber-500 shadow-sm"><GraduationCap size={40} /></div>
                <div className="flex-1">
                  <h4 className="text-xl font-black text-slate-800 leading-tight mb-1">{enr.details.title}</h4>
                  <p className="text-xs font-bold text-amber-600 uppercase tracking-widest">Certified Graduate</p>
                </div>
                <button onClick={() => onViewCourse(enr.courseId)} className="bg-white text-slate-900 px-6 py-3 rounded-2xl font-bold shadow-sm hover:shadow-md transition-all">View</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
