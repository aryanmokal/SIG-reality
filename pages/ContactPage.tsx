
import React from 'react';
import { Mail, MapPin, Phone, MessageSquare, Send } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="pb-24 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Get in Touch</h1>
          <p className="text-slate-500 max-w-xl mx-auto">Have a project in mind or want to join the club? We'd love to hear from you.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
              <div className="flex items-start space-x-4 mb-8">
                <div className="p-3 bg-white rounded-xl shadow-sm text-indigo-600">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Email Us</h4>
                  <p className="text-slate-500 text-sm">hello@realityspectra.com</p>
                  <p className="text-slate-500 text-sm">arjun.mirje@sigreality.in</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 mb-8">
                <div className="p-3 bg-white rounded-xl shadow-sm text-emerald-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Our Hub</h4>
                  <p className="text-slate-500 text-sm">VIT Pune Innovation Lab,</p>
                  <p className="text-slate-500 text-sm">Upper Indiranagar, Bibwewadi, Pune</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white rounded-xl shadow-sm text-amber-600">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Call Us</h4>
                  <p className="text-slate-500 text-sm">+91 (20) 2420-XXXX</p>
                  <p className="text-slate-500 text-sm">Mon-Fri: 9am - 6pm</p>
                </div>
              </div>
            </div>

            <div className="p-8 bg-indigo-900 text-white rounded-3xl relative overflow-hidden">
              <div className="relative z-10">
                <h4 className="text-xl font-bold mb-4">Follow Our Journey</h4>
                <p className="text-indigo-200 text-sm mb-6">Stay updated with our latest VR/AR projects and workshop announcements.</p>
                <div className="flex space-x-4">
                  <a href="#" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-all">Instagram</a>
                  <a href="#" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-all">LinkedIn</a>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-white p-8 md:p-12 border border-slate-100 shadow-sm rounded-[2rem]">
            <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center space-x-3">
              <MessageSquare className="text-indigo-600" />
              <span>Send a Message</span>
            </h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500 transition-all bg-white">
                  <option>General Inquiry</option>
                  <option>SIG Membership</option>
                  <option>Technical Training</option>
                  <option>Reality-BIT Services</option>
                  <option>Partnership/Sponsorship</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                <textarea className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500 transition-all h-40"></textarea>
              </div>
              <button type="submit" className="px-10 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all flex items-center space-x-2">
                <span>Send Message</span>
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
