import React, { useState } from 'react';
import { Target, Heart, Eye, ChevronDown, ChevronUp, User, Phone, Mail, Award, Clock, FileCheck, RefreshCw } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="flex flex-col overflow-x-hidden">
      {/* 1. Intro Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl reveal">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-slate-900 mb-6">About Quick Medicare</h1>
          <p className="text-xl text-slate-600 leading-relaxed font-light">
            Quick Medicare is a premier healthcare consultancy service dedicated to providing qualified, reliable, and on-demand locum doctors to hospitals and clinics. We ensure that no hospital faces a doctor shortage—whether it's an emergency, peak workload, or long-term staffing requirement.
          </p>
        </div>
      </section>

      {/* 2. Directors / Leadership (From PDF) */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-serif font-bold text-center mb-16 text-slate-900">Meet Our Directors</h2>
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            
            {/* Dr. Anas Khan */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden group hover:-translate-y-2 transition-transform duration-300 reveal">
              <div className="h-32 bg-primary-900 relative">
                <div className="absolute -bottom-12 left-8 border-4 border-white rounded-full bg-slate-200 w-24 h-24 flex items-center justify-center text-4xl font-serif font-bold text-primary-800">
                  AK
                </div>
              </div>
              <div className="pt-16 pb-8 px-8">
                <h3 className="text-2xl font-bold text-slate-900">Dr. Anas Khan</h3>
                <p className="text-primary-600 font-medium mb-4">Director</p>
                <div className="space-y-3 text-slate-600 text-sm">
                  <div className="flex items-center gap-3">
                     <Phone size={16} className="text-primary-500" />
                     <span>+91 7290834006</span>
                  </div>
                  <div className="flex items-center gap-3">
                     <Mail size={16} className="text-primary-500" />
                     <span className="break-all">quickmedicare.services@gmail.com</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Dr. Shahid M Khan */}
             <div className="bg-white rounded-2xl shadow-xl overflow-hidden group hover:-translate-y-2 transition-transform duration-300 reveal">
              <div className="h-32 bg-primary-800 relative">
                <div className="absolute -bottom-12 left-8 border-4 border-white rounded-full bg-slate-200 w-24 h-24 flex items-center justify-center text-4xl font-serif font-bold text-primary-800">
                  SK
                </div>
              </div>
              <div className="pt-16 pb-8 px-8">
                <h3 className="text-2xl font-bold text-slate-900">Dr. Shahid M. Khan</h3>
                <p className="text-primary-600 font-medium mb-4">Director</p>
                <div className="space-y-3 text-slate-600 text-sm">
                  <div className="flex items-center gap-3">
                     <Phone size={16} className="text-primary-500" />
                     <span>+91 9650784724</span>
                  </div>
                  <div className="flex items-center gap-3">
                     <Mail size={16} className="text-primary-500" />
                     <span className="break-all">quickmedicare.services@gmail.com</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. How It Works (From PDF) */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4 md:px-6">
           <h2 className="text-3xl font-serif font-bold text-center mb-16 text-slate-900">How It Works</h2>
           <div className="grid md:grid-cols-4 gap-8">
             {[
               { id: "01", title: "Request", desc: "Request a doctor via Call or WhatsApp.", icon: <Phone size={32} /> },
               { id: "02", title: "Assign", desc: "We assign locum as per requirement.", icon: <User size={32} /> },
               { id: "03", title: "Duty", desc: "Doctor joins duty on time.", icon: <Clock size={32} /> },
               { id: "04", title: "Feedback", desc: "Feedback and Continuity.", icon: <RefreshCw size={32} /> }
             ].map((step) => (
               <div key={step.id} className="text-center group reveal">
                 <div className="w-20 h-20 mx-auto bg-primary-50 rounded-full flex items-center justify-center text-primary-700 mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors shadow-lg border border-primary-100">
                   {step.icon}
                 </div>
                 <div className="text-4xl font-black text-slate-200 mb-2">{step.id}</div>
                 <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                 <p className="text-slate-500 px-4">{step.desc}</p>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* 4. Our Clients (From PDF) */}
      <section className="py-20 bg-primary-900 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-serif font-bold mb-4">Our Clients</h2>
          <p className="text-primary-200 mb-12 uppercase tracking-widest text-sm">Served So Far</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              "Mahanandan Superspeciality Hospital",
              "Dharamshila Narayana Cancer Hospital",
              "IPSC Hospital (Pain & Spine)",
              "M.K.W Hospital",
              "City General Hospital",
              "Apex Trauma Centre",
              "Sunrise Nursing Home",
              "And Many More..."
            ].map((client, idx) => (
               <div key={idx} className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:bg-white/10 transition-colors reveal">
                 <h3 className="font-bold text-lg">{client}</h3>
               </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Mission, Vision */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-primary-500 reveal">
            <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mb-6">
              <Target size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4">Our Mission</h3>
            <p className="text-slate-600">To ensure that no hospital faces a doctor shortage, enhancing patient outcomes through continuous medical supervision.</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-emerald-500 reveal">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center mb-6">
              <Eye size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4">Our Vision</h3>
            <p className="text-slate-600">To be the most trusted partner for hospitals, known for "Timely doctors, Timeless care".</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-teal-500 reveal">
            <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-lg flex items-center justify-center mb-6">
              <Award size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4">Our Quality</h3>
            <p className="text-slate-600">Verified Doctors, Rapid Response, Cost-Effective solutions, and Flexible Options (Daily/Weekly/Monthly).</p>
          </div>
        </div>
      </section>

      {/* 6. FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h2 className="text-3xl font-serif font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <FAQItem question="What types of medical professionals do you provide?" answer="We provide a wide range of professionals including General Practitioners, Specialists (Cardiologists, Neurologists, etc.), Surgeons, Registered Nurses, and Lab Technicians." />
            <FAQItem question="Do you handle locum tenens as well as permanent placements?" answer="Yes, we specialize in both. Whether you need a doctor for a few days to cover leave or a permanent addition to your team, we have you covered." />
            <FAQItem question="How do you screen your candidates?" answer="We have a rigorous vetting process that includes credential verification (MBBS/MD/MS), background checks, and reference interviews to ensure high-quality care." />
            <FAQItem question="What is your response time for emergencies?" answer="For urgent staffing gaps, we offer on-demand availability with a very quick response time to ensure your ER or ICU is never understaffed." />
          </div>
        </div>
      </section>
    </div>
  );
};

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-slate-50 rounded-lg shadow-sm border border-slate-200 overflow-hidden reveal">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-5 text-left hover:bg-slate-100 transition-colors"
      >
        <span className="font-semibold text-slate-800">{question}</span>
        {isOpen ? <ChevronUp className="text-primary-600" size={20} /> : <ChevronDown className="text-slate-400" size={20} />}
      </button>
      <div className={`px-5 text-slate-600 overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-48 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}>
        {answer}
      </div>
    </div>
  );
}