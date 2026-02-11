
import React, { useState } from 'react';
import { Search, MapPin, Clock, BookOpen, UserCheck, Star } from 'lucide-react';
import { COURSES, REVIEWS } from '../constants';

const CoursesPage: React.FC = () => {
  const [search, setSearch] = useState('');
  
  const filteredCourses = COURSES.filter(c => 
    c.title.toLowerCase().includes(search.toLowerCase()) || 
    c.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="pb-24">
      {/* Search Header */}
      <section className="bg-slate-50 py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">Training & Courses</h1>
            <p className="text-slate-600">Technical excellence inspired by academic rigor. Start your specialized learning journey today.</p>
          </div>
          <div className="relative max-w-xl mx-auto">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="text-slate-400" size={20} />
            </div>
            <input 
              type="text" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 shadow-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-lg"
              placeholder="Search courses (e.g., Linux, Unity, VR)..."
            />
          </div>
        </div>
      </section>

      {/* Course Catalog */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course) => (
              <div key={course.id} className="bg-white border border-slate-100 rounded-3xl overflow-hidden hover:shadow-xl transition-shadow flex flex-col">
                <div className="p-8 flex-grow">
                  <div className="flex justify-between items-start mb-6">
                    <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold uppercase rounded-full tracking-wider">
                      {course.category}
                    </span>
                    <span className={`px-3 py-1 text-xs font-bold uppercase rounded-full tracking-wider ${
                      course.mode === 'Online' ? 'bg-blue-50 text-blue-700' :
                      course.mode === 'Offline' ? 'bg-orange-50 text-orange-700' :
                      'bg-purple-50 text-purple-700'
                    }`}>
                      {course.mode}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{course.title}</h3>
                  <p className="text-slate-500 mb-8 leading-relaxed">{course.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="flex items-center text-slate-600 text-sm">
                      <Clock size={16} className="mr-2 text-indigo-500" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center text-slate-600 text-sm">
                      <BookOpen size={16} className="mr-2 text-indigo-500" />
                      <span>Certification Included</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-3">Key Outcomes</h4>
                    {course.outcomes.map((outcome, idx) => (
                      <div key={idx} className="flex items-center text-slate-600 text-sm">
                        <UserCheck size={14} className="mr-2 text-emerald-500" />
                        <span>{outcome}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-8 bg-slate-50 border-t border-slate-100">
                  <button className="w-full py-4 bg-white border border-indigo-600 text-indigo-600 font-bold rounded-xl hover:bg-indigo-600 hover:text-white transition-all">
                    Apply Now
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 py-20 text-center text-slate-400">
              <p className="text-xl">No courses found matching "{search}"</p>
            </div>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-indigo-900 rounded-[3rem] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="relative z-10 text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Student Success Stories</h2>
          <p className="text-indigo-200">Hear from our community members about their technical journey.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.slice(0, 3).map((review) => (
            <div key={review.id} className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/10 hover:bg-white/20 transition-all">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-indigo-50 mb-6 italic leading-relaxed">"{review.comment}"</p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center font-bold text-lg">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold">{review.name}</div>
                  <div className="text-indigo-300 text-xs">{review.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CoursesPage;
