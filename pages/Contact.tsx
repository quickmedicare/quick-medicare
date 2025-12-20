import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 bg-white rounded-2xl shadow-xl overflow-hidden">
          
          {/* Contact Info Side */}
          <div className="bg-primary-600 p-10 text-white flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
              <p className="text-primary-100 mb-10 leading-relaxed">
                Whether you are a hospital looking for staff or a doctor looking for a job, we are here to help. Contact us today.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary-500 p-3 rounded-lg">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Phone</h3>
                    <p className="text-primary-100">+91 7290834006</p>
                    <p className="text-xs text-primary-200 mt-1">Mon-Sat 9am to 6pm</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-primary-500 p-3 rounded-lg">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Email</h3>
                    <p className="text-primary-100 break-all">quickmedicare.services@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-primary-500 p-3 rounded-lg">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Office</h3>
                    <p className="text-primary-100">Quick Medicare HQ,<br/>Delhi, India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12">
               <div className="flex gap-4">
                 {/* Social Icons Placeholder */}
                 <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-primary-400 transition-colors">f</div>
                 <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-primary-400 transition-colors">in</div>
                 <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-primary-400 transition-colors">t</div>
               </div>
            </div>
          </div>

          {/* Contact Form Side */}
          <div className="p-10">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Send us a Message</h2>
            
            {/* 
                NOTE: Web3Forms Access Key is required here. 
                Using a placeholder or a public demo key for structure. 
                User should replace value={access_key} with their actual key if they have one, 
                or the form action URL if using a specific backend.
                Since user didn't provide key, I am setting up the structure correctly.
            */}
            <form action="https://api.web3forms.com/submit" method="POST" className="space-y-6">
              <input type="hidden" name="access_key" value="25463e63-6c83-4f6c-9c12-4af14c851da8" />
              {/* Optional: Redirect after submission */}
              {/* <input type="hidden" name="redirect" value="https://web3forms.com/success" /> */}

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Your Name</label>
                  <input required type="text" name="name" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                  <input required type="email" name="email" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" placeholder="john@example.com" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                <select name="subject" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-white">
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Hospital Staffing">Hospital Staffing</option>
                  <option value="Doctor Recruitment">Doctor Recruitment</option>
                  <option value="Partnership">Partnership</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                <textarea required name="message" rows={5} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none resize-none" placeholder="How can we help you?"></textarea>
              </div>

              <button type="submit" className="w-full bg-primary-600 text-white font-bold py-3 rounded-lg hover:bg-primary-700 transition-all flex items-center justify-center gap-2">
                Send Message <Send size={18} />
              </button>
              
              <p className="text-xs text-slate-500 text-center mt-4">
                Note: This form requires a valid Web3Forms Access Key to function. Please configure it in the code.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};