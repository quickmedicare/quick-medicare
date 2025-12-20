import React, { useState, useEffect } from 'react';
import { X, Send } from 'lucide-react';

// REPLACE THIS WITH YOUR ACTUAL KEY
const WEB3FORMS_ACCESS_KEY = "25463e63-6c83-4f6c-9c12-4af14c851da8";

export const EnquiryPopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Show popup after 2 seconds only if not shown in this session
    const hasShown = sessionStorage.getItem('enquiryPopupShown');
    if (!hasShown) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        sessionStorage.setItem('enquiryPopupShown', 'true');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: "Quick Enquiry Popup - Quick Medicare",
          from_name: "Quick Medicare Website",
          ...data
        }),
      });
      
      const result = await response.json();
      if(result.success) {
        setSubmitted(true);
        setTimeout(() => setIsOpen(false), 2000);
      } else {
        alert("Check API Key");
      }
    } catch (error) {
       console.error(error);
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in-up">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md relative overflow-hidden">
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X size={24} />
        </button>

        <div className="bg-primary-900 p-6 text-white text-center">
          <h3 className="text-xl font-serif font-bold mb-1">Quick Enquiry</h3>
          <p className="text-primary-100 text-sm">Get a callback from our staffing experts</p>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Send size={24} />
              </div>
              <h4 className="text-xl font-bold text-slate-800">Request Sent!</h4>
              <p className="text-slate-500 mt-2">We will contact you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">Are you a?</label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="border rounded-lg p-2 flex items-center justify-center gap-2 cursor-pointer hover:bg-slate-50 peer-checked:bg-primary-50 peer-checked:border-primary-500">
                    <input type="radio" name="type" value="Hospital" className="accent-primary-600" defaultChecked />
                    <span className="text-sm font-medium">Hospital</span>
                  </label>
                  <label className="border rounded-lg p-2 flex items-center justify-center gap-2 cursor-pointer hover:bg-slate-50 hover:bg-slate-50 peer-checked:bg-primary-50 peer-checked:border-primary-500">
                    <input type="radio" name="type" value="Doctor" className="accent-primary-600" />
                    <span className="text-sm font-medium">Doctor</span>
                  </label>
                </div>
              </div>
              <div>
                <input required name="name" type="text" placeholder="Your Name" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm" />
              </div>
              <div>
                <input required name="phone" type="tel" placeholder="Phone Number" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm" />
              </div>
              <div>
                <textarea name="requirement" placeholder="Brief Requirement..." rows={2} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm resize-none"></textarea>
              </div>
              <button disabled={isSubmitting} className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-lg transition-colors shadow-lg shadow-primary-200 disabled:bg-primary-400">
                {isSubmitting ? 'Sending...' : 'Submit Enquiry'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};