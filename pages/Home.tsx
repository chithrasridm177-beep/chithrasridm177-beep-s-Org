
import React from 'react';
import { Rocket, ShieldCheck, Target, Zap, ArrowRight, Play } from 'lucide-react';

interface HomeProps {
  onStart: () => void;
}

const Home: React.FC<HomeProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-200/50 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-pink-100/50 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 -z-10"></div>
        
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-8 animate-in slide-in-from-left duration-700">
            <div className="inline-flex items-center gap-2 bg-purple-50 border border-purple-100 px-4 py-2 rounded-full w-max">
              <ShieldCheck size={18} className="text-purple-600" />
              <span className="text-sm font-bold text-purple-600 tracking-wide uppercase">Hosted & Managed by Admin</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] text-slate-900 tracking-tight">
              Master Modern <br />
              <span className="gradient-text">Web Development</span> <br />
              with Confidence.
            </h1>
            
            <p className="text-xl text-slate-600 leading-relaxed max-w-lg">
              Interactive lessons, timed mock tests, and professional certificates. 
              Join our community of over 50,000+ happy students today.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={onStart}
                className="group flex items-center gap-3 bg-purple-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-purple-200 hover:scale-105 active:scale-95 transition-all"
              >
                <span>Start Learning Now</span>
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="flex items-center gap-3 bg-white border border-slate-200 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all">
                <div className="w-8 h-8 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center">
                  <Play size={16} fill="currentColor" />
                </div>
                <span>Watch Intro</span>
              </button>
            </div>
            
            <div className="flex items-center gap-8 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <img key={i} src={`https://picsum.photos/id/${i+10}/100/100`} className="w-12 h-12 rounded-full border-4 border-white shadow-sm" alt="Student" />
                ))}
                <div className="w-12 h-12 rounded-full border-4 border-white bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500 shadow-sm">
                  +2k
                </div>
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">Loved by Students</div>
                <div className="flex text-amber-400">
                  {'★★★★★'.split('').map((s, i) => <span key={i}>{s}</span>)}
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative animate-in zoom-in duration-1000">
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop" 
                alt="Coding Laptop" 
                className="w-full h-auto scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 to-transparent"></div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-pink-500 rounded-3xl -rotate-12 -z-10 animate-pulse"></div>
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-blue-500 rounded-[50px] rotate-12 -z-10 opacity-20"></div>
            
            {/* Stats card */}
            <div className="absolute bottom-12 -left-12 glass-morphism p-6 rounded-3xl shadow-xl z-20 hidden md:block animate-float">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center">
                  <Zap size={24} />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-slate-800 leading-none">98%</div>
                  <div className="text-sm font-bold text-slate-500">Success Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features section */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Why learn with EduVantage?</h2>
            <p className="text-slate-500 font-medium">Everything you need to transform from a beginner to a professional developer in one managed platform.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Rocket, title: 'Role-Based Access', desc: 'Separate portals for Admins and Students to manage learning paths effectively.', color: 'bg-purple-100 text-purple-600' },
              { icon: Target, title: 'Mock Tests', desc: 'Test your knowledge with 30-minute timed quizzes and get instant results.', color: 'bg-pink-100 text-pink-600' },
              { icon: ShieldCheck, title: 'Verified Certificates', desc: 'Get professional certificates signed by the platform admin upon course completion.', color: 'bg-blue-100 text-blue-600' },
            ].map((f, i) => (
              <div key={i} className="bg-white p-8 rounded-[32px] shadow-sm hover:shadow-xl transition-all border border-slate-100 group">
                <div className={`w-16 h-16 ${f.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <f.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{f.title}</h3>
                <p className="text-slate-500 leading-relaxed font-medium">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
