import React, { useState } from 'react';
import { Briefcase, MapPin, Clock, DollarSign, Calendar, ChevronRight, Filter, Trash2, X, CheckCircle, User, Mail, Phone, Link as LinkIcon } from 'lucide-react';
import { JobPost } from '../types';

// REPLACE THIS WITH YOUR ACTUAL KEY
const WEB3FORMS_ACCESS_KEY = "25463e63-6c83-4f6c-9c12-4af14c851da8";

export const DoctorDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'locum' | 'permanent'>('locum');
  
  // State for Jobs List - CLEARED AS REQUESTED
  const [jobs, setJobs] = useState<JobPost[]>([]);

  // Modal States
  const [applyingJob, setApplyingJob] = useState<JobPost | null>(null);

  // Form States
  const [applicationData, setApplicationData] = useState({
    name: '',
    email: '',
    phone: '',
    resumeLink: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- Actions ---

  const handleDeleteJob = (id: string) => {
    if (window.confirm("Are you sure you want to delete this job post?")) {
      setJobs(jobs.filter(job => job.id !== id));
    }
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    

    setIsSubmitting(true);

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
                access_key: WEB3FORMS_ACCESS_KEY,
                subject: `New Job Application: ${applyingJob?.title}`,
                from_name: "Quick Medicare Dashboard",
                
                // Applicant Details
                "Candidate Name": applicationData.name,
                "Candidate Email": applicationData.email,
                "Candidate Phone": applicationData.phone,
                "Resume Link": applicationData.resumeLink,
                
                // Job Context
                "Applying For ID": applyingJob?.id,
                "Job Title": applyingJob?.title,
                "Job Location": applyingJob?.location,
                "Job Type": applyingJob?.type
            }),
        });

        const result = await response.json();
        
        if (result.success) {
            alert("Application Submitted Successfully! The details have been sent to your registered email.");
            setApplyingJob(null);
            setApplicationData({ name: '', email: '', phone: '', resumeLink: '' });
        } else {
            alert(`Error: ${result.message}`);
        }
    } catch (error) {
        console.error(error);
        alert("Failed to submit application. Please check your internet connection.");
    } finally {
        setIsSubmitting(false);
    }
  };

  const filteredJobs = jobs.filter(job => job.type === activeTab);

  return (
    <div className="bg-slate-50 min-h-screen pt-12 pb-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-serif font-bold text-slate-900">Doctor Dashboard</h1>
            <p className="text-slate-500">Find your next opportunity</p>
          </div>
          <div className="flex flex-col md:flex-row gap-3">
             {/* Post Job Button Removed */}
             <div className="flex gap-2 p-1 bg-white border border-slate-200 rounded-lg">
                <button 
                  onClick={() => setActiveTab('locum')}
                  className={`px-4 py-2 text-sm font-bold rounded-md transition-all ${activeTab === 'locum' ? 'bg-primary-900 text-white shadow' : 'text-slate-500 hover:bg-slate-50'}`}
                >
                  Locum Shifts
                </button>
                <button 
                  onClick={() => setActiveTab('permanent')}
                  className={`px-4 py-2 text-sm font-bold rounded-md transition-all ${activeTab === 'permanent' ? 'bg-primary-900 text-white shadow' : 'text-slate-500 hover:bg-slate-50'}`}
                >
                  Permanent Jobs
                </button>
             </div>
          </div>
        </div>

        {/* Filters & Stats Row */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
           <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400 uppercase font-bold">Total Active Jobs</p>
                <p className="text-2xl font-bold text-slate-900">{jobs.length}</p>
              </div>
              <div className="bg-primary-50 p-3 rounded-full text-primary-600"><Briefcase size={20} /></div>
           </div>
           <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400 uppercase font-bold">Urgent Requirements</p>
                <p className="text-2xl font-bold text-red-600">{jobs.filter(j => j.urgent).length}</p>
              </div>
              <div className="bg-red-50 p-3 rounded-full text-red-600"><Clock size={20} /></div>
           </div>
           <div className="md:col-span-2 bg-primary-900 text-white p-6 rounded-xl shadow-lg flex flex-col justify-center relative overflow-hidden">
              <div className="absolute right-0 top-0 opacity-10"><Briefcase size={100} /></div>
              <h3 className="font-bold text-lg mb-1">Upload Updated CV</h3>
              <p className="text-primary-200 text-sm mb-3">Keep your profile updated to get 3x more visibility.</p>
              <a href="#/doctors" className="bg-white text-primary-900 text-xs font-bold py-2 px-4 rounded w-fit hover:bg-primary-50 transition-colors inline-block text-center">Update Profile</a>
           </div>
        </div>

        {/* Job List */}
        <div className="space-y-4">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <div key={job.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-all hover:border-primary-200 group reveal relative">
                
                {/* Delete Button */}
                <button 
                  onClick={() => handleDeleteJob(job.id)}
                  className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition-colors p-2"
                  title="Delete Post"
                >
                  <Trash2 size={18} />
                </button>

                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 pr-10">
                   <div>
                      <div className="flex items-center gap-2 mb-2">
                        {job.urgent && (
                          <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Urgent</span>
                        )}
                        <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">{job.specialization}</span>
                        <span className="text-xs text-slate-400 flex items-center gap-1"><Calendar size={12}/> {job.postedDate}</span>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary-700 transition-colors">{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-slate-500">
                        <span className="flex items-center gap-1"><MapPin size={14}/> {job.location}</span>
                        <span className="flex items-center gap-1"><DollarSign size={14}/> {job.pay}</span>
                      </div>
                   </div>
                   <button 
                     onClick={() => setApplyingJob(job)}
                     className="px-6 py-2.5 bg-primary-50 text-primary-700 font-bold rounded-lg border border-primary-100 hover:bg-primary-600 hover:text-white transition-all whitespace-nowrap"
                   >
                     View & Apply
                   </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300">
              <p className="text-slate-400">No jobs found in this category.</p>
            </div>
          )}
        </div>
      </div>

      {/* --- CREATE JOB MODAL REMOVED --- */}

      {/* --- APPLY JOB MODAL --- */}
      {applyingJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in-up">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
             <div className="bg-slate-900 p-4 flex justify-between items-center text-white">
               <div>
                 <h3 className="font-bold text-lg">Apply for Position</h3>
                 <p className="text-xs text-slate-300 truncate max-w-[250px]">{applyingJob.title}</p>
               </div>
               <button onClick={() => setApplyingJob(null)}><X size={24} /></button>
            </div>
            <form onSubmit={handleApplySubmit} className="p-6 space-y-4">
               <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1"><User size={14}/> Full Name</label>
                  <input required type="text" className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" 
                    value={applicationData.name} onChange={e => setApplicationData({...applicationData, name: e.target.value})} />
               </div>
               <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1"><Mail size={14}/> Email Address</label>
                  <input required type="email" className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" 
                    value={applicationData.email} onChange={e => setApplicationData({...applicationData, email: e.target.value})} />
               </div>
               <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1"><Phone size={14}/> Phone Number</label>
                  <input required type="tel" className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" 
                    value={applicationData.phone} onChange={e => setApplicationData({...applicationData, phone: e.target.value})} />
               </div>
               <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1"><LinkIcon size={14}/> Resume Link</label>
                  <input required type="url" className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" placeholder="Google Drive / LinkedIn URL" 
                    value={applicationData.resumeLink} onChange={e => setApplicationData({...applicationData, resumeLink: e.target.value})} />
               </div>
               <div className="pt-2">
                 <button 
                    disabled={isSubmitting}
                    type="submit" 
                    className="w-full bg-primary-600 text-white font-bold py-3 rounded-lg hover:bg-primary-700 transition-colors disabled:bg-primary-400 flex justify-center items-center gap-2"
                 >
                    {isSubmitting ? 'Sending...' : <>Confirm Application <CheckCircle size={18} /></>}
                 </button>
               </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};