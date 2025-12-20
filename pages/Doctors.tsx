import React, { useState } from 'react';
import { Check, User, MapPin, DollarSign, Briefcase, Mail, Phone, Award, Link as LinkIcon } from 'lucide-react';
import { DoctorFormData } from '../types';

// REPLACE THIS WITH YOUR ACTUAL KEY
const WEB3FORMS_ACCESS_KEY = "25463e63-6c83-4f6c-9c12-4af14c851da8";

export const Doctors: React.FC = () => {
  const [formData, setFormData] = useState<DoctorFormData>({
    fullName: '',
    email: '',
    phone: '',
    specialization: '',
    qualifications: '',
    employmentType: 'permanent',
    expectedPay: '',
    preferredLocation: '',
    resumeLink: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsSubmitting(true);

    try {
      // Switched to JSON submission since we are now sending a link instead of a file
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: "New Doctor Application - Quick Medicare",
          from_name: "Quick Medicare Website",
          ...formData
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
        window.scrollTo(0, 0);
      } else {
        alert(`Error: ${result.message || "Something went wrong. Please check your API Key."}`);
      }
    } catch (error) {
      console.error("Error submitting form", error);
      alert("Network error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-primary-600 px-8 py-10 text-center text-white">
            <h1 className="text-3xl font-bold mb-2">Join Our Network</h1>
            <p className="text-primary-100">Advance your medical career with the best opportunities across the country.</p>
          </div>

          {submitted ? (
            <div className="p-12 text-center">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check size={40} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Application Submitted!</h2>
              <p className="text-slate-600 mb-8">Thank you for your interest. Our recruitment team will review your profile and contact you shortly regarding suitable opportunities.</p>
              <button 
                onClick={() => {
                   setSubmitted(false);
                   setFormData({
                    fullName: '', email: '', phone: '', specialization: '', qualifications: '',
                    employmentType: 'permanent', expectedPay: '', preferredLocation: '', resumeLink: ''
                   });
                }}
                className="px-6 py-3 bg-slate-100 text-slate-700 font-medium rounded-lg hover:bg-slate-200 transition-colors"
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-8">
              
              {/* Personal Details */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 border-b pb-2 flex items-center gap-2">
                  <User className="text-primary-500" size={20}/> Personal Information
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                    <input required name="fullName" value={formData.fullName} onChange={handleChange} type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="Dr. John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                    <div className="relative">
                      <Mail size={18} className="absolute left-3 top-3 text-slate-400" />
                      <input required name="email" value={formData.email} onChange={handleChange} type="email" className="w-full pl-10 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="doctor@example.com" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                    <div className="relative">
                      <Phone size={18} className="absolute left-3 top-3 text-slate-400" />
                      <input required name="phone" value={formData.phone} onChange={handleChange} type="tel" className="w-full pl-10 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="+91 98765 43210" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Professional Details */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 border-b pb-2 flex items-center gap-2">
                   <Award className="text-primary-500" size={20}/> Professional Details
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Specialization</label>
                    <select required name="specialization" value={formData.specialization} onChange={handleChange} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-white">
                      <option value="">Select Specialization</option>
                      <option value="General Practice">General Practice</option>
                      <option value="Cardiology">Cardiology</option>
                      <option value="Neurology">Neurology</option>
                      <option value="Pediatrics">Pediatrics</option>
                      <option value="Orthopedics">Orthopedics</option>
                      <option value="Surgery">Surgery</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Qualifications</label>
                    <input required name="qualifications" value={formData.qualifications} onChange={handleChange} type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="MBBS, MD, etc." />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Type of Employment</label>
                    <div className="flex gap-4 mt-2">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="employmentType" value="permanent" checked={formData.employmentType === 'permanent'} onChange={handleChange} className="text-primary-600 focus:ring-primary-500" />
                        <span>Permanent</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="employmentType" value="locum" checked={formData.employmentType === 'locum'} onChange={handleChange} className="text-primary-600 focus:ring-primary-500" />
                        <span>Locum (Temporary)</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Preferences */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 border-b pb-2 flex items-center gap-2">
                  <Briefcase className="text-primary-500" size={20}/> Preferences
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Expected Pay (Monthly/Hourly)</label>
                    <div className="relative">
                      <DollarSign size={18} className="absolute left-3 top-3 text-slate-400" />
                      <input required name="expectedPay" value={formData.expectedPay} onChange={handleChange} type="text" className="w-full pl-10 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="e.g. 2,00,000 INR" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Preferred Location</label>
                    <div className="relative">
                      <MapPin size={18} className="absolute left-3 top-3 text-slate-400" />
                      <input required name="preferredLocation" value={formData.preferredLocation} onChange={handleChange} type="text" className="w-full pl-10 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="City, State" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Resume Link Input (Replaces File Upload) */}
              <div className="space-y-4">
                 <h3 className="text-xl font-semibold text-slate-800 border-b pb-2 flex items-center gap-2">
                   <LinkIcon className="text-primary-500" size={20}/> Resume
                 </h3>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Resume Link (Google Drive, LinkedIn, etc.)</label>
                    <div className="relative">
                      <LinkIcon size={18} className="absolute left-3 top-3 text-slate-400" />
                      <input 
                        required 
                        name="resumeLink" 
                        value={formData.resumeLink} 
                        onChange={handleChange} 
                        type="url" 
                        className="w-full pl-10 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" 
                        placeholder="https://drive.google.com/file/d/..." 
                      />
                    </div>
                    <p className="text-xs text-slate-500 mt-1">Please ensure the link is accessible (set to 'Anyone with the link').</p>
                 </div>
              </div>

              <div className="pt-4">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-primary-600 text-white font-bold py-4 rounded-lg hover:bg-primary-700 transition-all shadow-lg shadow-primary-200 transform hover:-translate-y-0.5 disabled:bg-primary-400 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending Application...' : 'Submit Application'}
                </button>
              </div>

            </form>
          )}
        </div>
      </div>
    </div>
  );
};
