
import React, { useState } from 'react';
import { Search, Filter, ArrowRight, Play, Star, ShieldCheck, Clock } from 'lucide-react';
import { Course, Enrollment, User } from '../types';

interface BrowseCoursesProps {
  courses: Course[];
  enrollments: Enrollment[];
  onEnroll: (id: string) => void;
  onViewCourse: (id: string) => void;
  user: User | null;
}

const BrowseCourses: React.FC<BrowseCoursesProps> = ({ courses, enrollments, onEnroll, onViewCourse, user }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCourses = courses.filter(c => 
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12">
      <div className="flex flex-col items-center text-center space-y-6">
        <div className="inline-flex items-center gap-2 bg-purple-50 border border-purple-100 px-5 py-2 rounded-full">
          <ShieldCheck size={20} className="text-purple-600" />
          <span className="text-xs font-black text-purple-600 uppercase tracking-widest">Premium Managed Content</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-none">Find Your Future Skill</h1>
        <p className="text-xl text-slate-500 font-medium max-w-2xl">Expert-led courses designed to turn curious students into high-earning developers.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 relative group">
          <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none text-slate-400 group-focus-within:text-purple-600 transition-colors">
            <Search size={24} />
          </div>
          <input 
            type="text" 
            placeholder="Search by technology (e.g. 'React', 'HTML')..." 
            className="w-full pl-16 pr-8 py-6 bg-white rounded-[32px] border-2 border-slate-100 shadow-sm focus:ring-8 focus:ring-purple-500/5 focus:border-purple-600 outline-none transition-all font-bold text-xl placeholder:text-slate-300"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="flex items-center gap-3 bg-white border-2 border-slate-100 px-10 py-6 rounded-[32px] font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm">
          <Filter size={24} />
          <span className="text-lg">Filter</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredCourses.map(course => {
          const isEnrolled = enrollments.some(e => e.courseId === course.id && e.userId === user?.id);
          return (
            <div key={course.id} className="flex flex-col bg-white rounded-[50px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 group relative byjus-card">
              <div className="relative h-64 overflow-hidden">
                <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center text-white border border-white/30 scale-75 group-hover:scale-100 transition-transform">
                    <Play size={32} fill="currentColor" />
                  </div>
                </div>
                <div className="absolute top-8 left-8">
                   <span className="bg-white/95 backdrop-blur px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest text-purple-600 shadow-xl border border-white">
                    {course.level}
                  </span>
                </div>
                <div className="absolute bottom-8 right-8 flex items-center gap-2 bg-slate-900/90 backdrop-blur px-4 py-2 rounded-2xl shadow-xl text-white">
                  <Star size={16} className="text-amber-400 fill-amber-400" />
                  <span className="text-sm font-black">4.9</span>
                </div>
              </div>
              
              <div className="p-10 flex-1 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Enrolling Now</span>
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-4 leading-[1.2] group-hover:text-purple-600 transition-colors">{course.title}</h3>
                <p className="text-slate-500 font-medium text-base leading-relaxed mb-10 line-clamp-2">
                  {course.description}
                </p>
                
                <div className="mt-auto pt-8 border-t border-slate-50 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-slate-400">
                    <Clock size={18} />
                    <span className="text-sm font-black text-slate-800">{course.duration}</span>
                  </div>
                  
                  {isEnrolled ? (
                    <button 
                      onClick={() => onViewCourse(course.id)}
                      className="bg-slate-900 text-white px-8 py-4 rounded-[24px] font-bold text-lg hover:bg-purple-600 transition-all flex items-center gap-2 shadow-lg"
                    >
                      <span>Continue</span>
                      <ArrowRight size={20} />
                    </button>
                  ) : (
                    <button 
                      onClick={() => onEnroll(course.id)}
                      className="bg-purple-600 text-white px-10 py-4 rounded-[24px] font-bold text-lg shadow-xl shadow-purple-100 hover:scale-105 active:scale-95 transition-all"
                    >
                      Enroll Free
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-32 space-y-6">
          <div className="inline-flex p-10 bg-slate-100 rounded-[40px] text-slate-300">
            <Search size={64} />
          </div>
          <div>
            <h3 className="text-3xl font-black text-slate-900">No results found</h3>
            <p className="text-slate-500 font-medium text-lg mt-2">Try adjusting your search or explore our popular tech tags.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default BrowseCourses;
