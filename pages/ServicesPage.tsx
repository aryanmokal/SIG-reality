
import React from 'react';
import { Smartphone, Layers, Layout, Globe, BarChart3, ArrowUpRight } from 'lucide-react';

const ServicesPage: React.FC = () => {
  const services = [
    {
      title: 'AR/VR App Development',
      desc: 'Native and cross-platform immersive applications tailored for industrial and consumer use.',
      icon: <Smartphone className="text-indigo-600" size={32} />,
      features: ['Unity/Unreal Engine', 'Meta Quest Support', 'Custom 3D Interaction']
    },
    {
      title: 'Experience Prototyping',
      desc: 'Rapidly transform your ideas into functional XR prototypes to validate product-market fit.',
      icon: <Layers className="text-emerald-600" size={32} />,
      features: ['Rapid Prototyping', 'User Testing', 'MVP Development']
    },
    {
      title: 'Corporate Workshops',
      desc: 'Customized training sessions for your workforce to stay ahead of the digital transformation curve.',
      icon: <Layout className="text-amber-600" size={32} />,
      features: ['Tech Onboarding', 'Skills Gap Analysis', 'On-site Training']
    },
    {
      title: 'XR Consulting',
      desc: 'Strategic advice on integrating AR/VR into your existing business workflows for maximum ROI.',
      icon: <Globe className="text-indigo-600" size={32} />,
      features: ['Tech Stack Strategy', 'Cost Estimation', 'Future Roadmapping']
    },
    {
      title: 'Digital Marketing + AR',
      desc: 'Engage your audience with immersive marketing campaigns through AR-powered storytelling.',
      icon: <BarChart3 className="text-rose-600" size={32} />,
      features: ['Social Media AR Filters', 'Web-based AR', 'Brand Engagement']
    }
  ];

  return (
    <div className="pb-24">
      <section className="bg-slate-900 py-24 text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Commercial AR/VR Services</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Professional digital offerings via Reality-BIT, delivering high-performance immersive solutions for modern enterprises.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white border border-slate-100 rounded-[2rem] p-10 shadow-sm hover:shadow-xl transition-all group">
              <div className="mb-8 p-4 bg-slate-50 rounded-2xl w-fit group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-500 mb-8 leading-relaxed">{service.desc}</p>
              <ul className="space-y-3 mb-10">
                {service.features.map((f, i) => (
                  <li key={i} className="text-sm text-slate-600 flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button className="flex items-center space-x-2 text-indigo-600 font-bold hover:text-indigo-700">
                <span>Inquire Now</span>
                <ArrowUpRight size={18} />
              </button>
            </div>
          ))}
          <div className="bg-indigo-600 rounded-[2rem] p-10 flex flex-col justify-center items-center text-center text-white">
            <h3 className="text-2xl font-bold mb-4">Custom Solution?</h3>
            <p className="text-indigo-100 mb-8 leading-relaxed">
              We build specialized tools for unique business requirements. Let's discuss your vision.
            </p>
            <button className="px-8 py-3 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-all">
              Contact Sales
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
