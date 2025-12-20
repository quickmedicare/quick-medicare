import React, { useState } from 'react';
import { Shield, Lock, ArrowRight, User as UserIcon, Building2, AlertTriangle, X, Send, CheckCircle, Mail, Phone } from 'lucide-react';
import { User } from '../types';

// REPLACE THIS WITH YOUR ACTUAL KEY
const WEB3FORMS_ACCESS_KEY = "25463e63-6c83-4f6c-9c12-4af14c851da8";

interface LoginProps {
  onLogin: (user: User) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [role, setRole] = useState<'doctor' | 'hospital'>('doctor');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [error, setError] = useState('');

  // Forgot Password State
  const [showForgotPass, setShowForgotPass] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetPhone, setResetPhone] = useState('');
  const [isResetting, setIsResetting] = useState(false);
  const [resetStatus, setResetStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setError('');

    // 1. Fetch users from Local Storage
    let registeredUsers: User[] = [];
    try {
        registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    } catch (e) { registeredUsers = []; }
    
    // 2. Find User
    const user = registeredUsers.find(u => u.email === email && u.role === role);

    if (!user) {
        setError("User not found. Please check your email or role.");
        setIsLoggingIn(false);
        return;
    }

    // 3. Check Password
    if (user.password !== password) {
        setError("Incorrect password. Please try again.");
        setIsLoggingIn(false);
        return;
    }

    // 4. SEND LOGIN ALERT TO WEB3FORMS (Silent)
    try {
        fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
                access_key: WEB3FORMS_ACCESS_KEY,
                subject: `User Login Alert: ${user.name}`,
                from_name: "Quick Medicare Auth",
                message: `User Logged In Successfully.\n\nName: ${user.name}\nEmail: ${user.email}\nRole: ${user.role}\nTime: ${new Date().toLocaleString()}`
            }),
        });
    } catch(err) { 
        // Silent catch
    }

    // 5. Login Success
    onLogin(user);
    setIsLoggingIn(false);
  };

  const handleForgotPassSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsResetting(true);
    setResetStatus('idle');

    try {
        // SEND RESET REQUEST TO WEB3FORMS (Email + Phone)
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
                access_key: WEB3FORMS_ACCESS_KEY,
                subject: `Password Reset Request - ${resetEmail}`,
                from_name: "Quick Medicare Auth",
                "Request Type": "Forgot Password",
                "User Email": resetEmail,
                "User Phone": resetPhone,
                "Timestamp": new Date().toLocaleString()
            }),
        });

        const result = await response.json();
        
        if (result.success) {
            setResetStatus('success');
            // Auto close after 3 seconds
            setTimeout(() => {
                setShowForgotPass(false);
                setResetPhone('');
                setResetEmail('');
                setResetStatus('idle');
            }, 3500);
        } else {
            console.error("Web3Forms Error:", result);
            setResetStatus('error');
        }
    } catch (err) { 
        console.error(err);
        setResetStatus('error');
    } finally {
        setIsResetting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-20 relative">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-5xl w-full flex flex-col md:flex-row min-h-[600px] animate-fade-in-up">
        
        {/* Left Side - Brand */}
        <div className="md:w-1/2 bg-primary-900 p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/medical-icons.png')]"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-12">
              <div className="h-10 w-10 overflow-hidden rounded bg-white">
                  <img src="images/logo.jpg" alt="Logo" className="w-full h-full object-cover" />
              </div>
              <h1 className="text-2xl font-serif font-bold">Quick Medicare</h1>
            </div>
            
            <h2 className="text-4xl font-bold mb-6 leading-tight">Welcome to the<br/>Professional Portal</h2>
            <p className="text-primary-200 text-lg leading-relaxed">
              Seamlessly manage staffing requirements, view applications, and access exclusive pricing structures tailored for your institution.
            </p>
          </div>

          <div className="relative z-10 mt-12">
            <p className="text-sm text-primary-300 mb-2">Don't have an account?</p>
            <a href="#/register" className="inline-block px-6 py-2 border border-white/30 rounded-full hover:bg-white hover:text-primary-900 transition-all font-semibold text-sm">
              Create New Account
            </a>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="md:w-1/2 p-12 flex flex-col justify-center">
          <div className="text-center mb-10">
             <h3 className="text-2xl font-bold text-slate-900 mb-2">Sign In</h3>
             <p className="text-slate-500">Access your dashboard</p>
          </div>

          <div className="flex bg-slate-100 p-1.5 rounded-xl mb-8">
            <button 
              type="button"
              onClick={() => setRole('doctor')}
              className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${role === 'doctor' ? 'bg-white shadow-md text-primary-700' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <UserIcon size={18} /> Doctor
            </button>
            <button 
              type="button"
              onClick={() => setRole('hospital')}
              className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${role === 'hospital' ? 'bg-white shadow-md text-primary-700' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Building2 size={18} /> Hospital
            </button>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-lg flex items-start gap-3 text-sm">
                <AlertTriangle size={18} className="shrink-0 mt-0.5" />
                <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all" 
                placeholder={role === 'doctor' ? "doctor@example.com" : "admin@hospital.com"}
                required 
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-3.5 text-slate-400" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all" 
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>
            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center gap-2 cursor-pointer text-slate-600">
                <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                Remember me
              </label>
              <button type="button" onClick={() => { setShowForgotPass(true); setResetStatus('idle'); }} className="text-primary-700 hover:underline font-medium">Forgot password?</button>
            </div>
            <button disabled={isLoggingIn} className="w-full bg-primary-900 text-white font-bold py-4 rounded-lg hover:bg-primary-800 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary-900/20 transform active:scale-95 disabled:bg-primary-700">
              {isLoggingIn ? 'Signing in...' : (
                  <>Sign In <ArrowRight size={18} /></>
              )}
            </button>
          </form>
          
          <p className="text-xs text-center text-slate-400 mt-6">
            {role === 'hospital' 
              ? "*Hospital Login grants access to pricing and exclusive service proposals." 
              : "*Doctor Login grants access to latest Locum and Permanent openings."}
          </p>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotPass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in-up">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 relative">
                <button onClick={() => setShowForgotPass(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
                    <X size={24} />
                </button>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Reset Password</h3>
                <p className="text-slate-500 text-sm mb-6">Enter your email and phone number. Our team will verify your identity and send a reset link.</p>
                
                {resetStatus === 'success' ? (
                   <div className="bg-green-50 p-4 rounded-lg text-green-700 flex flex-col items-center justify-center text-center">
                      <CheckCircle size={32} className="mb-2" />
                      <p className="font-bold">Request Sent!</p>
                      <p className="text-sm">Our team will contact you shortly.</p>
                   </div>
                ) : (
                    <form onSubmit={handleForgotPassSubmit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                            <div className="relative">
                                <Mail size={16} className="absolute left-3 top-2.5 text-slate-400" />
                                <input 
                                    required 
                                    type="email" 
                                    value={resetEmail}
                                    onChange={(e) => setResetEmail(e.target.value)}
                                    className="w-full pl-10 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                                    placeholder="your@email.com"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                            <div className="relative">
                                <Phone size={16} className="absolute left-3 top-2.5 text-slate-400" />
                                <input 
                                    required 
                                    type="tel" 
                                    value={resetPhone}
                                    onChange={(e) => setResetPhone(e.target.value)}
                                    className="w-full pl-10 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                                    placeholder="+91 XXXXX XXXXX"
                                />
                            </div>
                        </div>
                        {resetStatus === 'error' && (
                             <p className="text-xs text-red-500 font-bold">Failed to send request. Please check API Key or Internet.</p>
                        )}
                        <button disabled={isResetting} className="w-full bg-primary-600 text-white font-bold py-3 rounded-lg hover:bg-primary-700 transition-all disabled:bg-primary-400 flex justify-center items-center gap-2">
                            {isResetting ? 'Sending Request...' : <>Request Reset <Send size={16} /></>}
                        </button>
                    </form>
                )}
            </div>
        </div>
      )}

    </div>
  );
};