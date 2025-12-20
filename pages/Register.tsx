import React, { useState } from 'react';
import { Check, AlertCircle } from 'lucide-react';
import { User } from '../types';

// REPLACE THIS WITH YOUR ACTUAL KEY
const WEB3FORMS_ACCESS_KEY = "25463e63-6c83-4f6c-9c12-4af14c851da8";

interface RegisterProps {
  onLogin: (user: User) => void;
}

export const Register: React.FC<RegisterProps> = ({ onLogin }) => {
  const [role, setRole] = useState<'doctor' | 'hospital'>('doctor');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const data: any = Object.fromEntries(formData.entries());
    
    // 1. VALIDATION: Check Password Match
    if (data.password !== data.confirmPassword) {
        setError("Passwords do not match.");
        setIsSubmitting(false);
        return;
    }

    // 2. CHECK DUPLICATE EMAIL IN LOCAL STORAGE
    const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const isDuplicate = existingUsers.some((u: User) => u.email === data.email);

    if (isDuplicate) {
        setError("An account with this email already exists. Please login instead.");
        setIsSubmitting(false);
        return;
    }

    // 3. SEND DATA TO WEB3FORMS (Email Notification)
    if (WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY !== "25463e63-6c83-4f6c-9c12-4af14c851da8") {
        try {
            await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    access_key: WEB3FORMS_ACCESS_KEY,
                    subject: `New Registration: ${data.name} (${role})`,
                    from_name: "Quick Medicare Auth",
                    
                    // Sending all details
                    "User Role": role,
                    "Full Name": data.name,
                    "Email Address": data.email,
                    "Phone Number": data.phone,
                    "Specialization/Location": data.details,
                    "Contact Person": data.contactPerson || 'N/A',
                    "Password": data.password // Sending password as requested (Not recommended for production security)
                }),
            });
        } catch (e) { 
            console.error("Web3Forms error", e); 
        }
    }

    // 4. SAVE TO LOCAL STORAGE (For App Functionality)
    const newUser: User = {
        name: data.name,
        email: data.email,
        role: role,
        password: data.password,
        phone: data.phone
    };

    existingUsers.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(existingUsers));

    // 5. SUCCESS & AUTO LOGIN
    setTimeout(() => {
        setIsSubmitting(false);
        setSubmitted(true);
        // Auto Login after short delay
        setTimeout(() => {
             onLogin(newUser);
        }, 1500);
    }, 1000);
  };

  if (submitted) {
     return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
           <div className="bg-white p-12 rounded-2xl shadow-xl text-center max-w-lg animate-fade-in-up">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check size={40} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Welcome aboard!</h2>
              <p className="text-slate-600 mb-8">
                Your account has been created successfully. You are now being redirected to your dashboard.
              </p>
           </div>
        </div>
     );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-20">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row min-h-[600px] animate-fade-in-up">
        
        {/* Left Side - Info */}
        <div className="md:w-5/12 bg-slate-900 p-12 text-white flex flex-col justify-center relative">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-60 h-60 bg-primary-600 rounded-full blur-3xl opacity-20"></div>
          
          <h2 className="text-3xl font-serif font-bold mb-6">Join Our Network</h2>
          <p className="text-slate-300 mb-8">
            Whether you are a healthcare facility needing staff or a professional seeking opportunities, Quick Medicare is your partner in growth.
          </p>
          
          <ul className="space-y-4 text-sm text-slate-300">
             <li className="flex items-center gap-3">
               <div className="bg-primary-600 rounded-full p-1"><Check size={12} /></div>
               <span>Access to verified jobs/staff</span>
             </li>
             <li className="flex items-center gap-3">
               <div className="bg-primary-600 rounded-full p-1"><Check size={12} /></div>
               <span>Competitive rates & transparent pricing</span>
             </li>
             <li className="flex items-center gap-3">
               <div className="bg-primary-600 rounded-full p-1"><Check size={12} /></div>
               <span>24/7 Support team</span>
             </li>
          </ul>
        </div>

        {/* Right Side - Form */}
        <div className="md:w-7/12 p-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Create Account</h2>
            <div className="flex bg-slate-100 p-1 rounded-lg">
                <button 
                type="button"
                onClick={() => setRole('doctor')}
                className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${role === 'doctor' ? 'bg-white shadow text-primary-700' : 'text-slate-500'}`}
                >
                Doctor
                </button>
                <button 
                type="button"
                onClick={() => setRole('hospital')}
                className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${role === 'hospital' ? 'bg-white shadow text-primary-700' : 'text-slate-500'}`}
                >
                Hospital
                </button>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-center gap-2">
                <AlertCircle size={16} /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
               <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name / Hospital Name</label>
                  <input required name="name" type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
               </div>
               <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Contact Person (if Hospital)</label>
                  <input name="contactPerson" type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" disabled={role === 'doctor'} />
               </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
               <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                  <input required name="email" type="email" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" placeholder="name@example.com" />
               </div>
               <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                  <input required name="phone" type="tel" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" placeholder="+91 ..." />
               </div>
            </div>
            
            <div>
               <label className="block text-xs font-semibold text-slate-700 mb-1">{role === 'doctor' ? 'Specialization' : 'Location'}</label>
               <input required name="details" type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" placeholder={role === 'doctor' ? "e.g. Cardiology" : "e.g. Delhi"} />
            </div>

            <div className="grid md:grid-cols-2 gap-5">
               <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
                  <input required name="password" type="password" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
               </div>
               <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Confirm Password</label>
                  <input required name="confirmPassword" type="password" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
               </div>
            </div>

            <div className="pt-2">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-primary-600 text-white font-bold py-3 rounded-lg hover:bg-primary-700 transition-all shadow-lg disabled:bg-primary-400"
                >
                  {isSubmitting ? 'Registering...' : 'Register Now'}
                </button>
            </div>
            
            <p className="text-xs text-center text-slate-500">
               By registering, you agree to our Terms of Service and Privacy Policy.
            </p>
          </form>
        </div>

      </div>
    </div>
  );
};