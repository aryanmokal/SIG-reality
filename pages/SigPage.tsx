
import React from 'react';
import { Target, Eye, Rocket, Trophy, Send } from 'lucide-react';

const SigPage: React.FC = () => {
  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="bg-indigo-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-8">SIG Reality: Reality Spectra</h1>
            <p className="text-xl text-indigo-200 leading-relaxed">
              We are a dedicated student innovation group fostering an AR/VR culture in Pune. 
              Our mission is to create a vibrant ecosystem for spatial computing research and application.
            </p>
          </div>
        </div>
      </section>

      {/* President Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-12 flex flex-col md:flex-row gap-12 items-center">
          <div className="w-48 h-48 rounded-full overflow-hidden flex-shrink-0 border-4 border-indigo-50 ring-4 ring-indigo-500/10">
            <img src="https://picsum.photos/400/400?random=president" alt="Arjun Mirje" className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold uppercase rounded-full tracking-wider">Club President</span>
              <h2 className="text-3xl font-bold text-slate-900">Arjun Mirje</h2>
            </div>
            <p className="text-lg text-slate-600 mb-6 italic leading-relaxed">
              "Reality Spectra isn't just a club; it's a launchpad for the next era of computing. 
              We're here to turn dreamers into developers."
            </p>
            <div className="space-y-4">
              <h4 className="font-semibold text-slate-900 flex items-center space-x-2">
                <Trophy size={18} className="text-amber-500" />
                <span>Key Achievements</span>
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-600 text-sm">
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-indigo-500 mt-0.5 flex-shrink-0" />
                  <span>Led national XR workshop with 200+ attendees</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-indigo-500 mt-0.5 flex-shrink-0" />
                  <span>Spearheaded industrial collaboration with Reality-BIT</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-indigo-500 mt-0.5 flex-shrink-0" />
                  <span>Recipient of the Innovation Excellence Award (Pune)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle size={16} className="text-indigo-500 mt-0.5 flex-shrink-0" />
                  <span>Developer of the 'Campus AR Navigation' system</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="p-10 bg-indigo-50 rounded-3xl border border-indigo-100">
            <div className="w-12 h-12 bg-indigo-600 text-white rounded-xl flex items-center justify-center mb-6">
              <Target size={24} />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-indigo-900">Our Mission</h3>
            <p className="text-indigo-900/70 leading-relaxed">
              To democratize AR/VR learning by providing students with access to high-end hardware, 
              mentorship, and a collaborative environment where they can build, fail, and succeed together. 
              We focus on hands-on project completion and industrial readiness.
            </p>
          </div>
          <div className="p-10 bg-emerald-50 rounded-3xl border border-emerald-100">
            <div className="w-12 h-12 bg-emerald-600 text-white rounded-xl flex items-center justify-center mb-6">
              <Eye size={24} />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-emerald-900">Our Vision</h3>
            <p className="text-emerald-900/70 leading-relaxed">
              To be the premier student tech SIG in Maharashtra, recognized for pioneering 
              research and development in immersive media, and creating a sustainable pipeline 
              of XR talent for the global technology market.
            </p>
          </div>
        </div>
      </section>

      {/* Join Form */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-white border border-slate-100 rounded-3xl p-8 md:p-12 shadow-sm">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-slate-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Rocket size={32} />
          </div>
          <h2 className="text-3xl font-bold text-slate-900">Join the Spectrum</h2>
          <p className="text-slate-500 mt-2">Start your journey into the world of AR/VR today.</p>
        </div>

        <form className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
              <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
              <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="john@college.edu" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">College/Institute</label>
              <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="VIT Pune" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Academic Year</label>
              <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white">
                <option>First Year</option>
                <option>Second Year</option>
                <option>Third Year</option>
                <option>Final Year</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Area of Interest</label>
            <textarea className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all h-32" placeholder="Tell us what excites you about AR/VR..."></textarea>
          </div>
          <button type="submit" className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center justify-center space-x-2">
            <span>Submit Application</span>
            <Send size={18} />
          </button>
        </form>
      </section>
    </div>
  );
};

const CheckCircle: React.FC<{ size?: number; className?: string }> = ({ size = 20, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

export default SigPage;
