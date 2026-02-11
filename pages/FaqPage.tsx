
import React, { useState } from 'react';
import { Plus, Minus, Search, HelpCircle } from 'lucide-react';
import { FAQS } from '../constants';

const FaqPage: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('1');
  const [search, setSearch] = useState('');

  const filteredFaqs = FAQS.filter(f => 
    f.question.toLowerCase().includes(search.toLowerCase()) || 
    f.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="pb-24 pt-16 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-slate-500">Everything you need to know about SIG Reality and our training programs.</p>
        </div>

        <div className="relative mb-12">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="text-slate-400" size={18} />
          </div>
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            placeholder="Search FAQs..."
          />
        </div>

        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => (
              <div key={faq.id} className="border border-slate-100 rounded-2xl overflow-hidden transition-all duration-200">
                <button 
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className={`w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors ${
                    openId === faq.id ? 'bg-indigo-50/50' : 'bg-white'
                  }`}
                >
                  <span className={`font-semibold text-lg ${openId === faq.id ? 'text-indigo-600' : 'text-slate-900'}`}>
                    {faq.question}
                  </span>
                  {openId === faq.id ? (
                    <Minus size={20} className="text-indigo-600 flex-shrink-0" />
                  ) : (
                    <Plus size={20} className="text-slate-400 flex-shrink-0" />
                  )}
                </button>
                {openId === faq.id && (
                  <div className="p-6 bg-white text-slate-600 leading-relaxed border-t border-slate-50 animate-in fade-in slide-in-from-top-2 duration-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-slate-400">
              <HelpCircle size={48} className="mx-auto mb-4 opacity-20" />
              <p>No questions match your search.</p>
            </div>
          )}
        </div>

        <div className="mt-20 p-8 bg-indigo-50 rounded-2xl text-center">
          <p className="text-indigo-900 font-medium mb-4">Still have questions?</p>
          <a href="#/contact" className="inline-block px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all">
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default FaqPage;
