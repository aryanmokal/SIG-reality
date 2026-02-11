
import React, { useState, useEffect } from 'react';
import { Ghost, Copy, Share2, Laugh } from 'lucide-react';

const PrankPage: React.FC = () => {
  const [customMessage, setCustomMessage] = useState("Reality Spectra is secretely developing a VR simulation to skip college exams! 🤫");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(`${window.location.href}?msg=${encodeURIComponent(customMessage)}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4 bg-white overflow-hidden relative">
      {/* Decorative Floating Emotes */}
      <div className="absolute top-20 left-20 animate-bounce opacity-20"><Ghost size={40} /></div>
      <div className="absolute bottom-20 right-20 animate-bounce delay-100 opacity-20"><Laugh size={40} /></div>
      <div className="absolute top-40 right-40 animate-pulse opacity-10 text-6xl">🤡</div>
      <div className="absolute bottom-40 left-40 animate-pulse opacity-10 text-6xl">🤣</div>

      <div className="max-w-lg w-full bg-slate-50 border border-slate-100 rounded-[3rem] p-10 shadow-2xl relative z-10 text-center">
        <div className="text-8xl mb-6 animate-tada">🤡</div>
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">You just got pranked!</h1>
        <p className="text-slate-500 mb-8 font-medium">This is a friendly prank — all fun, no hate! Reality Spectra celebrates creativity (and a little mischief).</p>
        
        <div className="bg-white p-6 rounded-2xl border border-slate-200 mb-8">
          <h3 className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-4">Live Roast / Prank Message</h3>
          <p className="text-xl font-bold text-slate-800 italic">"{customMessage}"</p>
        </div>

        <div className="space-y-4">
          <div className="text-left">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1 mb-2 block">Customize Prank Link</label>
            <input 
              type="text" 
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none mb-4 text-sm"
              placeholder="Enter your prank message..."
            />
          </div>
          
          <button 
            onClick={handleCopy}
            className={`w-full py-4 flex items-center justify-center space-x-2 font-bold rounded-2xl transition-all shadow-lg ${
              copied ? 'bg-emerald-500 text-white shadow-emerald-100' : 'bg-indigo-600 text-white shadow-indigo-100 hover:bg-indigo-700'
            }`}
          >
            {copied ? (
              <><span>Copied Link!</span><Ghost size={20} /></>
            ) : (
              <><span>Share Prank Link</span><Share2 size={20} /></>
            )}
          </button>
        </div>

        <div className="mt-8 text-xs text-slate-400">
          Share this with your friends at college. No slurs, just laughs!
        </div>
      </div>
      
      <style>{`
        @keyframes tada {
          0% { transform: scale(1); }
          10%, 20% { transform: scale(0.9) rotate(-3deg); }
          30%, 50%, 70%, 90% { transform: scale(1.1) rotate(3deg); }
          40%, 60%, 80% { transform: scale(1.1) rotate(-3deg); }
          100% { transform: scale(1) rotate(0); }
        }
        .animate-tada {
          animation: tada 1.5s infinite;
        }
      `}</style>
    </div>
  );
};

export default PrankPage;
