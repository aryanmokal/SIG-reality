
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Box, Cpu, Zap, Calendar } from 'lucide-react';
import { EVENTS } from '../constants';

const HomePage: React.FC = () => {
  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6">
              Explore <span className="gradient-text">AR · VR · Real Learning</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              Hands-on workshops, student projects, and future-ready technical training in Pune. 
              Bridging the gap between imagination and reality.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link 
                to="/sig" 
                className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center justify-center space-x-2 group"
              >
                <span>Explore SIG</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/courses" 
                className="w-full sm:w-auto px-8 py-4 bg-white text-indigo-600 border border-indigo-100 font-semibold rounded-xl hover:bg-indigo-50 transition-all flex items-center justify-center"
              >
                View Courses
              </Link>
            </div>
          </div>
        </div>

        {/* Abstract Background Decoration */}
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
        
        {/* Simple SVG Illustration */}
        <div className="mt-20 flex justify-center px-4 animate-float">
          <svg width="600" height="300" viewBox="0 0 600 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="max-w-full h-auto drop-shadow-2xl">
            <rect x="150" y="50" width="300" height="200" rx="20" fill="white" stroke="#E2E8F0" strokeWidth="2" />
            <circle cx="300" cy="150" r="40" stroke="#6366F1" strokeWidth="4" />
            <path d="M260 150H220" stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
            <path d="M380 150H340" stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
            <path d="M300 110V70" stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
            <path d="M300 230V190" stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
            <rect x="180" y="80" width="20" height="20" rx="4" fill="#6366F1" opacity="0.4" />
            <rect x="400" y="200" width="20" height="20" rx="4" fill="#10B981" opacity="0.4" />
          </svg>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-white border border-slate-100 rounded-3xl hover:shadow-xl transition-shadow group">
            <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <Box size={28} />
            </div>
            <h3 className="text-xl font-bold mb-4">Student SIG: Reality Spectra</h3>
            <p className="text-slate-500 leading-relaxed mb-6">
              A mission-driven community focused on AR/VR awareness, workshops, and collaborative innovation projects.
            </p>
            <Link to="/sig" className="text-indigo-600 font-medium flex items-center space-x-1 hover:underline">
              <span>About SIG</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="p-8 bg-white border border-slate-100 rounded-3xl hover:shadow-xl transition-shadow group">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <Cpu size={28} />
            </div>
            <h3 className="text-xl font-bold mb-4">Technical Training</h3>
            <p className="text-slate-500 leading-relaxed mb-6">
              Rigorous academic and skill development programs inspired by the VIT Pune innovation ecosystem.
            </p>
            <Link to="/courses" className="text-emerald-600 font-medium flex items-center space-x-1 hover:underline">
              <span>View Courses</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="p-8 bg-white border border-slate-100 rounded-3xl hover:shadow-xl transition-shadow group">
            <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <Zap size={28} />
            </div>
            <h3 className="text-xl font-bold mb-4">Commercial Services</h3>
            <p className="text-slate-500 leading-relaxed mb-6">
              Professional AR/VR digital offerings via Reality-BIT, tailoring immersive solutions for industry.
            </p>
            <Link to="/services" className="text-amber-600 font-medium flex items-center space-x-1 hover:underline">
              <span>Our Services</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Events */}
      <section className="bg-slate-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold mb-4">Upcoming Events</h2>
              <p className="text-slate-400 max-w-xl">
                Stay updated with the latest workshops, hackathons, and guest lectures from industry leaders.
              </p>
            </div>
            <Link to="/sig" className="px-6 py-2 border border-slate-700 rounded-lg hover:bg-slate-800 transition-colors">
              View All Events
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EVENTS.map((event) => (
              <div key={event.id} className="p-8 bg-slate-800 rounded-3xl border border-slate-700 flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0 w-16 h-16 bg-indigo-600/20 text-indigo-400 rounded-2xl flex flex-col items-center justify-center border border-indigo-600/30">
                  <Calendar size={24} />
                </div>
                <div>
                  <div className="text-indigo-400 font-semibold mb-2">{event.date}</div>
                  <h3 className="text-xl font-bold mb-4">{event.title}</h3>
                  <p className="text-slate-400 mb-6">{event.description}</p>
                  <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all font-medium">
                    Register Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="bg-indigo-50 rounded-3xl p-12 flex flex-wrap justify-around items-center gap-12 text-center">
          <div>
            <div className="text-4xl font-bold text-indigo-900 mb-2">500+</div>
            <div className="text-indigo-600/70 font-medium">Students Trained</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-indigo-900 mb-2">15+</div>
            <div className="text-indigo-600/70 font-medium">Industry Projects</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-indigo-900 mb-2">10+</div>
            <div className="text-indigo-600/70 font-medium">National Awards</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-indigo-900 mb-2">100%</div>
            <div className="text-indigo-600/70 font-medium">Hands-on Demos</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
