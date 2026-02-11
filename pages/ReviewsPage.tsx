
import React, { useState } from 'react';
import { Star, Filter, MessageSquare } from 'lucide-react';
import { REVIEWS } from '../constants';

const ReviewsPage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | '5-Star'>('All');

  const filteredReviews = filter === 'All' 
    ? REVIEWS 
    : REVIEWS.filter(r => r.rating === 5);

  return (
    <div className="pb-24 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-4">Community Reviews</h1>
            <p className="text-slate-500">Transparent feedback from our students and partners.</p>
          </div>
          
          <div className="flex items-center p-1 bg-slate-100 rounded-xl">
            <button 
              onClick={() => setFilter('All')}
              className={`px-6 py-2 rounded-lg font-medium text-sm transition-all ${
                filter === 'All' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Reviews
            </button>
            <button 
              onClick={() => setFilter('5-Star')}
              className={`px-6 py-2 rounded-lg font-medium text-sm transition-all ${
                filter === '5-Star' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              5-Star Only
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredReviews.map((review) => (
            <div key={review.id} className="bg-white border border-slate-100 p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={18} 
                      className={`${i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`} 
                    />
                  ))}
                </div>
                <div className="text-xs font-medium text-slate-400 uppercase tracking-widest">{review.date}</div>
              </div>
              <p className="text-slate-700 mb-8 leading-relaxed text-lg italic">"{review.comment}"</p>
              <div className="flex items-center space-x-4 border-t border-slate-50 pt-6">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center font-bold text-xl">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-slate-900">{review.name}</div>
                  <div className="text-slate-400 text-sm">Verified Student</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-20 p-12 bg-slate-50 rounded-[3rem] border border-slate-100 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-2">Want to share your experience?</h3>
            <p className="text-slate-500">Your feedback helps us improve the Reality Spectra community.</p>
          </div>
          <button className="px-8 py-4 bg-white border border-slate-200 text-slate-900 font-bold rounded-2xl hover:bg-slate-100 transition-all flex items-center space-x-2">
            <MessageSquare size={20} className="text-indigo-600" />
            <span>Write a Review</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewsPage;
