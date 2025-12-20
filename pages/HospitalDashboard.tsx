import React from 'react';
import { Shield, FileText, Check, Phone, Mail, MapPin, Clock } from 'lucide-react';

export const HospitalDashboard: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen pt-12 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
          <div>
            <h1 className="text-3xl font-serif font-bold text-slate-900">Hospital Dashboard</h1>
            <p className="text-slate-500">Welcome, Administrator</p>
          </div>
          <div className="mt-4 md:mt-0 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Account Active
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Proposal Content (Left Col) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Proposal Card */}
            <div className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden reveal">
               <div className="bg-primary-900 px-8 py-6 text-white flex justify-between items-center">
                 <div>
                   <h2 className="text-xl font-bold">Resident Medical Services Proposal</h2>
                   <p className="text-primary-200 text-sm">Subject: 24x7 Senior & Junior Resident Services</p>
                 </div>
                 <FileText className="text-primary-300 opacity-50" size={40} />
               </div>
               
               <div className="p-8">
                 <p className="text-slate-600 mb-6 leading-relaxed">
                   Dear Sir/Ma'am,<br/><br/>
                   We are pleased to propose our round-the-clock Senior Resident (SR) and Junior Resident (JR) medical services for your esteemed hospital, ensuring uninterrupted care in the ICU, Wards, and Emergency Department.
                 </p>

                 <h3 className="text-lg font-bold text-slate-900 mb-4 border-b pb-2">Service Highlights</h3>
                 <div className="grid md:grid-cols-2 gap-4 mb-8">
                    {[
                      "24x7 Availability: Continuous coverage in ICU/Ward/ER.",
                      "Emergency Care: Immediate assessment of critical cases.",
                      "Patient Monitoring: Regular vitals & treatment updates.",
                      "Coordination with Specialists.",
                      "Medical Procedures: Skilled execution of routine & emergency procedures.",
                      "Patient & Family Support: Transparent communication.",
                      "Emergency Cover: Sudden absence replacement."
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-slate-700">
                        <Check size={16} className="text-primary-600 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                 </div>

                 <h3 className="text-lg font-bold text-slate-900 mb-4 border-b pb-2">Benefits to Your Hospital</h3>
                 <ul className="space-y-2 mb-8 text-slate-700 list-disc pl-5">
                    <li>Enhanced patient outcomes through continuous medical supervision.</li>
                    <li>Streamlined ICU/ER/Ward operations.</li>
                    <li>Improved patient satisfaction and trust.</li>
                 </ul>
                 
                 <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                    <p className="text-slate-800 italic">
                      "We are confident that our expertise and commitment will enhance the standard of care at your hospital."
                    </p>
                    <div className="mt-4 flex flex-col">
                       <span className="font-bold text-slate-900">Dr. Anas Khan | Dr. Shahid M Khan</span>
                       <span className="text-sm text-primary-600">Directors, Quick Medicare</span>
                    </div>
                 </div>
               </div>
            </div>

          </div>

          {/* Pricing & Contact (Right Col) */}
          <div className="lg:col-span-1 space-y-8">
             
             {/* Pricing Card */}
             <div className="bg-white rounded-xl shadow-lg border-t-4 border-emerald-500 overflow-hidden reveal">
                <div className="p-6">
                   <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                     <Shield className="text-emerald-500" /> Exclusive Pricing
                   </h3>
                   
                   <div className="space-y-6">
                      <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                         <p className="text-sm text-slate-500 uppercase tracking-wide font-bold mb-1">Senior Resident (MD Radiologist)</p>
                         <p className="text-3xl font-bold text-slate-900">₹ 2,400<span className="text-sm text-slate-500 font-normal"> / hour</span></p>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                         <p className="text-sm text-slate-500 uppercase tracking-wide font-bold mb-1">Senior Resident (MD Anaesthesia/medicine)</p>
                         <p className="text-3xl font-bold text-slate-900">ICU:₹ 900 
                          MD MEDICINE:₹ 1200<span className="text-sm text-slate-500 font-normal"> / hour</span></p>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                         <p className="text-sm text-slate-500 uppercase tracking-wide font-bold mb-1">Junior Resident (MBBS)</p>
                         <p className="text-3xl font-bold text-slate-900">ICU:₹ 600
                          ER:₹ 550
                          WARD:₹ 450<span className="text-sm text-slate-500 font-normal"> / hour</span></p>
                      </div>
                      
                      <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                         <p className="text-sm text-slate-500 uppercase tracking-wide font-bold mb-1">Nursing Staff (BSc / GNM)</p>
                         <p className="text-2xl font-bold text-slate-900">₹ 30k - 45k<span className="text-sm text-slate-500 font-normal"> / month</span></p>
                         <p className="text-xs text-slate-400 mt-1">*Depends on experience</p>
                      </div>

                      <div className="text-xs text-slate-400 text-center pt-2">
                        *Prices subject to contract terms.
                      </div>
                   </div>
                </div>
             </div>

             {/* Contact Card */}
             <div className="bg-primary-900 rounded-xl shadow-lg text-white p-6 reveal">
                <h3 className="text-lg font-bold mb-4">Contact for Contract</h3>
                <ul className="space-y-4 text-sm">
                   <li className="flex items-center gap-3">
                      <div className="bg-white/10 p-2 rounded-full"><Phone size={16} /></div>
                      <div>
                        <p className="font-bold">+91 892976 4006</p>
                        <p className="text-primary-200">+91 729083 4006</p>
                      </div>
                   </li>
                   <li className="flex items-center gap-3">
                      <div className="bg-white/10 p-2 rounded-full"><Mail size={16} /></div>
                      <p className="break-all">quickmedicare.services@gmail.com</p>
                   </li>
                   <li className="flex items-center gap-3">
                      <div className="bg-white/10 p-2 rounded-full"><MapPin size={16} /></div>
                      <p>Block 56, Karol Bagh, Delhi - 110005</p>
                   </li>
                </ul>
             </div>

          </div>
        </div>
      </div>
    </div>
  );
};