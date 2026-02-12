
import React, { useState, useEffect } from 'react';
import { Play, FileText, CheckCircle2, Clock, ChevronRight, GraduationCap, ArrowLeft, Send, Award, Download, Timer, ExternalLink, X } from 'lucide-react';
import { Course, VideoResource, Enrollment, User } from '../types';
import { MOCK_TESTS as ALL_MOCK_TESTS } from '../constants';
import { jsPDF } from 'jspdf';

interface CourseViewProps {
  course: Course;
  user: User;
  enrollment: Enrollment | undefined;
  onUpdateEnrollment: (enrollment: Enrollment) => void;
}

const CourseView: React.FC<CourseViewProps> = ({ course, user, enrollment, onUpdateEnrollment }) => {
  const [activeVideo, setActiveVideo] = useState<VideoResource>(course.videos[0]);
  const [showTest, setShowTest] = useState(false);
  const [testCompleted, setTestCompleted] = useState(!!enrollment?.testScore);
  const [score, setScore] = useState<number | null>(enrollment?.testScore || null);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes in seconds
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isAssignmentModalOpen, setIsAssignmentModalOpen] = useState(false);
  const [submissionLink, setSubmissionLink] = useState('');

  const mockTest = ALL_MOCK_TESTS[course.id];
  const allVideosCompleted = enrollment?.completedVideos.length === course.videos.length;

  useEffect(() => {
    let timer: any;
    if (showTest && !testCompleted && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0 && !testCompleted) {
      handleTestSubmit();
    }
    return () => clearInterval(timer);
  }, [showTest, testCompleted, timeLeft]);

  const handleMarkCompleted = () => {
    if (!enrollment) return;
    const isAlreadyCompleted = enrollment.completedVideos.includes(activeVideo.id);
    if (!isAlreadyCompleted) {
      const updatedCompleted = [...enrollment.completedVideos, activeVideo.id];
      const newProgress = Math.round((updatedCompleted.length / course.videos.length) * 100);
      onUpdateEnrollment({
        ...enrollment,
        completedVideos: updatedCompleted,
        progress: newProgress
      });
    }
  };

  const handleTestSubmit = () => {
    if (!mockTest) return;
    let correctCount = 0;
    mockTest.questions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });
    const finalScore = Math.round((correctCount / mockTest.questions.length) * 100);
    setScore(finalScore);
    setTestCompleted(true);
    
    if (enrollment) {
      onUpdateEnrollment({
        ...enrollment,
        testScore: finalScore,
        certificateId: finalScore >= 60 ? `CERT-${Math.random().toString(36).substr(2, 9).toUpperCase()}` : undefined
      });
    }
  };

  const handleAssignmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (enrollment && submissionLink.trim()) {
      const currentSubmissions = enrollment.submissions || {};
      onUpdateEnrollment({
        ...enrollment,
        submissions: { ...currentSubmissions, 'main-assignment': submissionLink }
      });
      setIsAssignmentModalOpen(false);
      setSubmissionLink('');
    }
  };

  const generateCertificate = () => {
    if (!enrollment?.certificateId) return;

    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    // Background and Border
    doc.setFillColor(252, 252, 255);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');
    
    // Gradient borders
    doc.setDrawColor(139, 92, 246); doc.setLineWidth(2);
    doc.rect(10, 10, pageWidth - 20, pageHeight - 20, 'D');
    doc.setDrawColor(59, 130, 246); doc.setLineWidth(1);
    doc.rect(12, 12, pageWidth - 24, pageHeight - 24, 'D');

    // Header Branding
    doc.setFillColor(139, 92, 246);
    doc.roundedRect(pageWidth / 2 - 8, 20, 16, 16, 4, 4, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.text('E', pageWidth / 2, 31, { align: 'center' });

    doc.setTextColor(30, 41, 59);
    doc.setFontSize(32);
    doc.setFont('helvetica', 'bold');
    doc.text('CERTIFICATE OF ACHIEVEMENT', pageWidth / 2, 60, { align: 'center' });

    doc.setFontSize(14);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text('This credential is proudly presented to', pageWidth / 2, 75, { align: 'center' });

    doc.setFontSize(26);
    doc.setTextColor(139, 92, 246);
    doc.setFont('helvetica', 'bold');
    doc.text(user.name.toUpperCase(), pageWidth / 2, 90, { align: 'center' });

    doc.setFontSize(14);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text('for successful completion of the course', pageWidth / 2, 105, { align: 'center' });

    doc.setFontSize(22);
    doc.setTextColor(30, 41, 59);
    doc.setFont('helvetica', 'bold');
    doc.text(course.title, pageWidth / 2, 120, { align: 'center' });

    const dateStr = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
    doc.setFontSize(11);
    doc.setTextColor(148, 163, 184);
    doc.text(`Completed on ${dateStr} with a score of ${score}%`, pageWidth / 2, 135, { align: 'center' });

    // Signature
    doc.setDrawColor(203, 213, 225);
    doc.line(pageWidth / 2 - 40, 170, pageWidth / 2 + 40, 170);
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'italic');
    doc.text('Edu Admin', pageWidth / 2, 165, { align: 'center' });
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('PLATFORM DIRECTOR', pageWidth / 2, 178, { align: 'center' });

    // Certificate Footer
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(203, 213, 225);
    doc.text(`Verification ID: ${enrollment.certificateId}`, 20, pageHeight - 15);
    doc.text('EduVantage Global LMS Verified', pageWidth - 20, pageHeight - 15, { align: 'right' });

    doc.save(`${user.name.replace(/\s+/g, '_')}_Certificate.pdf`);
  };

  return (
    <div className="flex h-full bg-slate-50 relative">
      <div className="flex-1 flex flex-col min-w-0">
        <div className="p-4 md:p-8 max-w-5xl mx-auto w-full">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-extrabold text-slate-900 line-clamp-1">{activeVideo.title}</h1>
            <div className="flex items-center gap-3">
               <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center font-bold">
                 {enrollment?.completedVideos.length}/{course.videos.length}
               </div>
            </div>
          </div>

          {!showTest ? (
            <div className="space-y-8">
              <div className="bg-slate-900 rounded-[40px] aspect-video w-full overflow-hidden shadow-2xl relative border-8 border-slate-900">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?modestbranding=1&rel=0&showinfo=0`}
                  title={activeVideo.title}
                  frameBorder="0"
                  allowFullScreen
                ></iframe>
              </div>

              <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2 mb-4">
                     <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">Managed by Admin</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Lesson Overview</h3>
                  <p className="text-slate-500 font-medium leading-relaxed">
                    Welcome to the {course.level} module. Follow along closely and complete the assigned practical work to unlock the final certification.
                  </p>
                </div>
                
                <div className="flex flex-col gap-4 w-full md:w-auto shrink-0">
                  <button 
                    onClick={handleMarkCompleted}
                    disabled={enrollment?.completedVideos.includes(activeVideo.id)}
                    className={`flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold transition-all ${
                      enrollment?.completedVideos.includes(activeVideo.id)
                        ? 'bg-green-100 text-green-600 cursor-default'
                        : 'bg-slate-900 text-white hover:bg-purple-600'
                    }`}
                  >
                    {enrollment?.completedVideos.includes(activeVideo.id) ? <CheckCircle2 size={20} /> : null}
                    <span>{enrollment?.completedVideos.includes(activeVideo.id) ? 'Completed' : 'Mark as Completed'}</span>
                  </button>

                  {allVideosCompleted && (
                    <button 
                      onClick={() => setShowTest(true)}
                      className="flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-all shadow-xl shadow-purple-100"
                    >
                      <Timer size={20} />
                      <span>Take Mock Test</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-12">
                 <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4 group cursor-pointer hover:border-purple-200 transition-all">
                    <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center">
                      <FileText size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-slate-900">Course Notes</div>
                      <div className="text-xs text-slate-400">PDF Guide • Revision Sheet</div>
                    </div>
                    <Download size={18} />
                 </div>
                 <div 
                    onClick={() => setIsAssignmentModalOpen(true)}
                    className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4 group cursor-pointer hover:border-purple-200 transition-all"
                  >
                    <div className={`w-12 h-12 ${enrollment?.submissions?.['main-assignment'] ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'} rounded-2xl flex items-center justify-center`}>
                      <Send size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-slate-900">
                        {enrollment?.submissions?.['main-assignment'] ? 'Assignment Submitted' : 'Submit Assignment'}
                      </div>
                      <div className="text-xs text-slate-400">
                        {enrollment?.submissions?.['main-assignment'] ? 'Awaiting Grading' : 'Project Portfolio'}
                      </div>
                    </div>
                    <ExternalLink size={18} />
                 </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-[40px] p-10 border border-slate-100 shadow-xl">
              {!testCompleted ? (
                <>
                  <div className="flex items-center justify-between mb-10 pb-6 border-b">
                    <h2 className="text-2xl font-extrabold text-slate-900">Final Mock Test</h2>
                    <div className="bg-rose-50 text-rose-600 px-6 py-2 rounded-2xl font-black text-xl">
                      {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                    </div>
                  </div>
                  <div className="space-y-12 mb-12">
                    {mockTest?.questions.map((q, idx) => (
                      <div key={q.id} className="space-y-4">
                        <h4 className="text-lg font-bold text-slate-800">{idx + 1}. {q.text}</h4>
                        <div className="grid gap-3">
                          {q.options.map((opt, oIdx) => (
                            <button
                              key={oIdx}
                              onClick={() => setSelectedAnswers({...selectedAnswers, [q.id]: oIdx})}
                              className={`text-left p-4 rounded-2xl border-2 transition-all ${
                                selectedAnswers[q.id] === oIdx ? 'border-purple-600 bg-purple-50 text-purple-700' : 'border-slate-100'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <button onClick={handleTestSubmit} className="w-full bg-slate-900 text-white py-5 rounded-3xl font-bold">Submit Test</button>
                </>
              ) : (
                <div className="text-center py-10 flex flex-col items-center">
                  <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-8 ${score! >= 60 ? 'bg-green-100 text-green-600' : 'bg-rose-100 text-rose-600'}`}>
                    <Award size={48} />
                  </div>
                  <h2 className="text-4xl font-extrabold mb-2">Score: {score}%</h2>
                  <p className="text-slate-500 mb-10">{score! >= 60 ? 'Congratulations! You Passed!' : 'Try again to pass.'}</p>
                  
                  {score! >= 60 && (
                    <button onClick={generateCertificate} className="w-full bg-purple-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 mb-4">
                      <Download size={20} /> Download Certificate
                    </button>
                  )}
                  <button onClick={() => setShowTest(false)} className="w-full bg-slate-100 py-4 rounded-2xl font-bold">Back to Lessons</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {isAssignmentModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-[40px] p-10 relative">
            <button onClick={() => setIsAssignmentModalOpen(false)} className="absolute top-8 right-8"><X size={24} /></button>
            <h3 className="text-2xl font-extrabold mb-2">Submit Assignment</h3>
            <p className="text-slate-500 mb-6">Provide the link to your project (GitHub, Vercel, or Drive).</p>
            <form onSubmit={handleAssignmentSubmit} className="space-y-4">
              <input 
                type="url" required placeholder="https://github.com/your-username/project"
                className="w-full p-4 bg-slate-50 border rounded-2xl outline-none focus:ring-2 ring-purple-500/20"
                value={submissionLink}
                onChange={e => setSubmissionLink(e.target.value)}
              />
              <button type="submit" className="w-full bg-purple-600 text-white py-4 rounded-2xl font-bold">Submit Project</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseView;
