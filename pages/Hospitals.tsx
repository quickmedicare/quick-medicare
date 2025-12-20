import React, { useState } from 'react';
import { Building2, Check, MapPin, Users, FileText } from 'lucide-react';
import { HospitalFormData } from '../types';

// REPLACE THIS WITH YOUR ACTUAL KEY
const WEB3FORMS_ACCESS_KEY = "25463e63-6c83-4f6c-9c12-4af14c851da8";

export const Hospitals: React.FC = () => {
  const [formData, setFormData] = useState<HospitalFormData>({
    hospitalName: '',
    contactPerson: '',
    email: '',
    phone: '',
    location: '',
    staffNeeded: '',
    employmentType: 'permanent',
    details: ''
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
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: "New Hospital Staffing Request - Quick Medicare",
          from_name: "Quick Medicare Website",
          ...formData
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
        window.scrollTo(0, 0);
      } else {
        alert("Something went wrong. Please check your API Key.");
      }
    } catch (error) {
      console.error("Error submitting form", error);
      alert("Error submitting form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Request Medical Staff</h1>
            <p className="text-lg text-slate-600">Quick Medicare provides qualified professionals at attractive pricing for your facility.</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
             {submitted ? (
              <div className="p-16 text-center flex flex-col items-center">
                <div className="w-20 h-20 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mb-6">
                  <Check size={40} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Request Received</h2>
                <p className="text-slate-600 max-w-md mb-8">
                  We have received your staffing requirement. An account manager will contact you within 24 hours to verify details and begin the matching process.
                </p>
                <button 
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      hospitalName: '', contactPerson: '', email: '', phone: '', location: '',
                      staffNeeded: '', employmentType: 'permanent', details: ''
                    });
                  }}
                  className="px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Post Another Requirement
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  {/* Facility Details */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                      <Building2 size={20} className="text-primary-500" /> Facility Information
                    </h3>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Hospital / Clinic Name</label>
                      <input required name="hospitalName" value={formData.hospitalName} onChange={handleChange} type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" placeholder="City General Hospital" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
                      <div className="relative">
                        <MapPin size={18} className="absolute left-3 top-3 text-slate-400" />
                        <input required name="location" value={formData.location} onChange={handleChange} type="text" className="w-full pl-10 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" placeholder="Address, City, Zip" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Contact Person</label>
                      <input required name="contactPerson" value={formData.contactPerson} onChange={handleChange} type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" placeholder="HR Manager Name" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                        <input required name="email" value={formData.email} onChange={handleChange} type="email" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                        <input required name="phone" value={formData.phone} onChange={handleChange} type="tel" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
                      </div>
                    </div>
                  </div>

                  {/* Requirement Details */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                      <Users size={20} className="text-primary-500" /> Requirement Details
                    </h3>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Staff Required</label>
                      <select required name="staffNeeded" value={formData.staffNeeded} onChange={handleChange} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-white">
                        <option value="">Select Role</option>
                        <option value="Specialist Doctor">Specialist Doctor</option>
                        <option value="General Practitioner">General Practitioner</option>
                        <option value="Registered Nurse">Registered Nurse</option>
                        <option value="Technician">Lab Technician</option>
                        <option value="Multiple Roles">Multiple Roles</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Employment Type</label>
                      <select required name="employmentType" value={formData.employmentType} onChange={handleChange} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-white">
                        <option value="permanent">Permanent Staff</option>
                        <option value="locum">Locum / Temporary</option>
                        <option value="both">Both / Unsure</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Additional Details (Specialization, Shift timings, etc.)</label>
                      <textarea required name="details" value={formData.details} onChange={handleChange} rows={5} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none resize-none" placeholder="Please describe the requirements..."></textarea>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-slate-100">
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="px-8 py-3 bg-primary-600 text-white font-bold rounded-lg hover:bg-primary-700 transition-all shadow-lg shadow-primary-200 disabled:bg-primary-400"
                  >
                    {isSubmitting ? 'Sending Request...' : 'Submit Requirement'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};