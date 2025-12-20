import React from 'react';
import { ArrowRight, CheckCircle, Clock, Shield, Users, Activity, Star } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col overflow-x-hidden">
      {/* 1. Hero / Brand Section */}
      <section className="relative min-h-[92vh] flex items-center justify-center bg-slate-50 overflow-hidden">
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-50 rounded-full blur-3xl opacity-60 translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-50 rounded-full blur-3xl opacity-60 -translate-x-1/3 translate-y-1/3"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 text-center md:text-left animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md border border-slate-100 text-primary-800 font-bold text-xs uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-primary-600 animate-pulse"></span>
              Healthcare Consultancy Services
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-black text-slate-900 leading-[1.1]">
              Timely doctors, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-800 to-emerald-600">
                timeless care.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 md:max-w-lg mx-auto md:mx-0 font-light leading-relaxed">
              We specialize in providing verified doctors and nurses across all medical fields at attractive pricing for hospitals and healthcare facilities.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start pt-4">
              <a 
                href="#/hospitals" 
                className="px-8 py-4 bg-primary-900 text-white font-bold rounded-lg shadow-xl shadow-primary-900/20 hover:bg-primary-800 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Request Staff <ArrowRight size={18} />
              </a>
              <a 
                href="#/register" 
                className="px-8 py-4 bg-white text-slate-800 font-bold rounded-lg shadow-md border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center hover:-translate-y-1"
              >
                Join as Doctor
              </a>
            </div>
          </div>
          <div className="relative hidden md:block">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary-200 to-emerald-200 rounded-2xl blur-lg opacity-40 animate-pulse"></div>
            <img 
              src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Medical Team" 
              className="rounded-2xl shadow-2xl z-10 relative object-cover h-[600px] w-full border-4 border-white"
            />
            
            {/* Floating Stats Card */}
            <div className="absolute top-10 -left-10 bg-white p-5 rounded-xl shadow-xl z-20 max-w-xs animate-bounce-slow border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="bg-yellow-100 p-2 rounded-full text-yellow-600">
                  <Star size={20} fill="currentColor" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Trusted By</p>
                  <p className="text-lg font-serif font-bold text-slate-900">500+ Hospitals</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl z-20 max-w-xs border border-slate-100">
               <div className="flex items-center gap-4 mb-3">
                <div className="bg-primary-100 p-3 rounded-full text-primary-700">
                  <Users size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">Verified Professionals</p>
                  <p className="text-2xl font-bold text-slate-900">5,000+</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Services Section */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 reveal">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">Our Services</h2>
            <p className="text-slate-600 text-lg">Comprehensive medical staffing solutions designed to meet the dynamic needs of modern healthcare institutions.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: <Activity size={32} />, 
                title: "Permanent Placement", 
                desc: "Secure long-term commitment from top-tier medical professionals for your institution's growth." 
              },
              { 
                icon: <Clock size={32} />, 
                title: "Locum Tenens", 
                desc: "Flexible, short-term staffing to cover leaves, weekends, or sudden spikes in patient volume." 
              },
              { 
                icon: <Shield size={32} />, 
                title: "24x7 Resident Services", 
                desc: "Round-the-clock Senior and Junior Resident coverage for ICU, Wards, and Emergency Departments." 
              }
            ].map((service, idx) => (
              <div key={idx} className="bg-slate-50 p-10 rounded-2xl hover:shadow-2xl transition-all duration-500 border border-slate-100 group hover:-translate-y-2 reveal">
                <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center text-primary-700 shadow-sm mb-8 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-6">{service.desc}</p>
                <a href="#/hospitals" className="text-primary-700 font-bold text-sm uppercase tracking-wider hover:underline flex items-center gap-2">
                  Learn More <ArrowRight size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Specialization Section */}
      <section className="py-24 bg-primary-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/medical-icons.png')]"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center reveal">
            <div>
              <div className="inline-block px-3 py-1 bg-primary-800 rounded-full text-xs font-bold tracking-widest mb-6 border border-primary-700">SPECIALIZATION</div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">Expertise Across All Medical Fields</h2>
              <p className="text-primary-100 text-lg mb-10 leading-relaxed font-light">
                We don't just fill positions; we understand medicine. From general practitioners to specialized surgeons, our database includes verified professionals across all major disciplines.
              </p>
              <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                {['Anesthetists', 'Radiologists', 'Pediatricians', 'Surgeons', 'ICU Doctors', 'Gynecologists', 'GDMOs', 'Nurses (BSc/GNM)'].map((spec) => (
                  <div key={spec} className="flex items-center gap-3">
                    <div className="bg-primary-500 rounded-full p-1">
                      <CheckCircle size={14} className="text-white" />
                    </div>
                    <span className="font-medium text-lg">{spec}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-primary-400 blur-[100px] opacity-20 rounded-full"></div>
              <div className="grid grid-cols-2 gap-4">
                 <img src="https://images.unsplash.com/photo-1551076805-e1869033e561?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" className="rounded-2xl shadow-lg mt-12 hover:scale-105 transition-transform duration-500" alt="Surgeon" />
                 <img src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxAQEBUQEBAQEA8QFRAQDxAPDw8VEA8PFRUXFhURFRUYHSggGBoxGxUVITEhJSkrLi4uFx8zODMsNygtLisBCgoKDg0OGhAQGi0lHyUtLS0tLS0vLS0tLS0tLS0tLSstLS0tLS0tLS0rLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIAOEA4QMBEQACEQEDEQH/xAAcAAABBQEBAQAAAAAAAAAAAAADAQIEBQYABwj/xABDEAABAwIDBAcFBQUHBQEAAAABAAIDBBESITEFQVFhBhMiMnGBkQcUQqGxI1JywdEzYnOy8CRDgqKzwuEVNJKToxf/xAAbAQEAAwEBAQEAAAAAAAAAAAAAAQIDBAUGB//EADURAQACAgAFAgQEBQIHAAAAAAABAgMRBBIhMUEFURMiMnFhgbHBIzNCkdEU4SQ0Q1JyofD/2gAMAwEAAhEDEQA/APQ2d9ykTadtyoTCaiSIOQcg5AqBVAUIFCByBQgVA4IFRBboFug66DroOQNuiQpWoGxxkG6lA11A66DrqQ4KYQKgyrO+5BPotVCR5pMO5QkH3k8E2F95PBAnvJ4JsL7weCBfeOSDjU8io2O95PBSO95PBAvvR4IFFUeCBwqjwQL73yQL73yQd75yQMdtG25DQzKkkXsho5k5LrIJF0QZdEkRBSrAYeqpdiQOYVKBQphAiDLM77vJBPo9VCUh6hJhI5IOxt4hB2NvEIFxt4hA4WOiDi1AuFAuDkgXByQdg5IK7bW2aajZjqZWxg91pN3v/C0ZlBl//wBMpCbMhncNxPVtv/mKaW0vthdJaasJZGSyUZmKQAPtxHEIiY0u8ARBksYsoDGICs7wUiWgGSgUKUOUgQVUuQPZqiBVaECIhl2d93kiU+j1UJPq9FCUGWLGLEn1QAkpQ0d4+pQBpqc9ZhLja19VXQmx0QLjmcuashYsYGgAIkQoHM1QHupQ66DE+0jpsNnx9TCWmskF23AIgj06xw3ngPPdmTEPBqyvklkMsr3SSO1e9xc93mVKx0FVwJuNzRcjx4ImGjoZ52x9a+9mEFjiCCOQcLEeqpuN6X5Z1uXp3Q/pq2bDBO4F7sopb5PO5jj976+KbUmvmGzk0RQFiArO8FIlXQDJQKzRTCDiclKAAVVYt0D2FEDBWhAiDLM/aO8Agn0eqhJ9ZooSihACpp8RvfTcgLSxZ4jrogkxRgEneUBXOQGKBC4AXOiAB2pENXt9QpRoGo2/TsaXGRtmguOY0Auhp829Itrvq6iSokJxSuc+33W/Cwcg0AeSmF0CmpnTOwty+8fyVL35WmPHNpeidFOj0bACWgnmuK+SZl3Ux1rDcN2dDJH1ZY23gFasqWeW9KaN+y6oOYT7u8g2ueweLeHFdNJ5unlzZK8vWOz3PYG0hVUkc4IJewYraYxk75hWY2jUpUZRUZmoUiUgESgczRTCDnaKyEYFUWOugew5qUDhTCJE8lKGXYPtD4KEp1JqoSfW6IlEBUB18kECk2jeQx20RC2DkS4m5CCUUEXa37F9tcJ+iD5vBq5HOs99hf4itOiEeeqka12NztC2xJ8CkphTwkuN+Y/r6fNVnotHVseitLhZjLC+50Dmg/PVceWdz3d+Guq9m52RXRuyF2katcLOCxmumu9tJRzsGbiGjiSAFarO0Mf7XurfRdY1zX2ewBzSCBc8Qt8f1scn8uRvYn0gBp3UchsWuvETxIsWH0BHmtp6S5pjcbenRlFBW6hSJd0ASUD2aK0Ik52ilCKFRY4FA6PVShJCmESKpQzR758FCUqk1USmBK3RBDsoCoBspmg4gM+KkHBUB8ZzCCaUSbM0FpB0QVTdlwD+7b6BSh5N7ZqJomjEbQxrIS4gW7TnSgfQD1UxK0PPaGMPlYzS5bfz1CpedVmWmON2iG8f0VMjMQL7C1g19i3mBouSmXTtvhifKbsnZc3X4QSIzoCSSwcLkkneqXvFuy9KzWOspHSv3tsnVxMbhZYR4/jN8yScgr0ivlS0218oPT6nl/6W8SNZeN8OGSMACRpcBe27M6LamovEQxybmk77sN0W2lJSTNe0Yrlwkj1D2twk5eZ+a2tG3PWX0dsqRr42PY4uje1r2YnYrNcLgX1PmohSe6wZqFKElAFyAjNFaESc7RSqi2VFyhA+PVShJCmESIpQzJPbPgoSlUZ7ShMDVmiCGFAWykKEC2QPiGYUCcUSR+iCLZSh5X7YKAOk6w6tgaR4CXC7/Ubl4KFqvMdmROEjX27rgT81XJPTTbDE822/ptuykYY7DLMnO3gFw8uno821vsbazBI0PD8eVy61nHiLKvJrqT16NHtjakLTGXNvG+4x2IwPyyNxodx5LS3RlSu1P7SGh+y34LZvp7+HWst8yFti7xLHP0jTB7M2A5lbQSX7M8rnZjMdTJaS/LDbXiunfRyvaeicBjo4GEWtG024A9oD0NlVWe69ZqFKEhAEoCsVoVk9wyUoRVRcqBzNVKEgKYRIqlCjc1UXPpm56IJLhdA3AOCBcA4IOwjggXCOCAFROGbkDqefGL2sgHNW4TayGkiIhwvZBjfanSB1IX2FwWsJO5rnsJH+QKJWq82rqOkZHHHA8SVDG/2wtuW9Y4ktGLQnJ3kQscnh04Z6yHR0YxtktdzdQb4XN3gj81nF9dHRNIt1a/ZVFSyODsUkbvuNLHtuBlbFmM+Kn5ZTrJEeJT9u0dRK3qzgbTktDAW3nsBcvc4HCOQA4ZpfUdlKfiF0g2fjp4KQXHvErZJCM3NgiBOIA79XD+GtMVdRthnvzW17KPotQmfarhI4tjpI5WRMOWCWcnrGeIL5BfeGNK1nsw/F6zCALAZAZAcAiqWxSgYlAEoJEAurQrKQ5uvgiFeqrORJ0eqISArQiRfVShBwhVWIVCTA5A5ByBUHIK/ae5RKYE2f3URKHWntlEp8YJYAHFuWo1RDzXp03qmvbN1lVI7E5l6qXBEy+TjCBhAytc63ULwwnRwmSOR7t7wxlgAA1jBpb8R+ayzTqYh04I3EytKefB3hlxWExt0VnTTbDniLm3a3dnvVYjq0tPTo2uzI2TvIIJYwA5/Eb7+S3pEWlx5bTWOg0MJdWmQ2wsBiYLDXCCPCwx/+wrocvhVbE2aIK6qyGGbq3NvckBoOAeFgRywt4onw0UKKJTCge5yAWMoJtLqrwrKRKbX8EQrA4Kq5QRxQPj1RA4VkSL5qUIqosG9AJqhJ6kcg5AqCv2odFEpg/Z3dKQiUSv75UJQ+kW2RTQNHWCJzyQX2DnMaGlxcAcr5AZ5ZqYO3WXi/Sba75z1UJd1cjgHGRxM1TId7zbu5XI4WC0tSaRuymLLXJMxRa01OIYmxNzDRYn7zjm4+q8+1uadvUpWKxoPBc2ULabXo/GBHoLqIlNlpXbSlooTUxM6xsRa6eK3akp9H4DueLhw44SN62xTqXNmruF3S7UpZg10M8ZNQG1MGdi4ANaTbho0jmV0xEz2cdrxXW5TWwAvdKRZxbgtwzN/yHlzUJJAiEluqBzkAkE6k3K8KyPUaHwRCrCouWyAkIzUwhJCsiRfRSIhVEhvQDChJyDkCqRwQV21NQolKHNtunpI7zyBpPdaLl7vBo+uivjx2v2hhmz48X1Sw+3vaDdx92isNMc2Z8mNP1K6a8LH9UuK3qEz9Ef3Yfau26ipIdNK6S2gNg0eDW5cVtWla9oc9sl7/AFSpnvPXNLcurs4fiOf0ssrVi9piezspacOOsx37tjQ1DZ47jJwycOB/ReTmxTjtqXucPnjNTmj80qjoy65HwWuOR3rGXTDQ9HMRJB+FRHct2X1ewGF7ToWkHwIVpnozju8xo9pltQ+mzYwkzQAHsYiB1zQNLEjFb8XFe3wlZxTEXjvD5f1Sa8Tjm+KelJnp7+8//eGz2f0onhs3EJGZBzH7hxadW+GYXXk4Wl/wl5PD+qZsXedx7S0mzOklPIbF2B2++bc+a4cnCZK9ur2sPquDJ0mdT+P+WhYQcwQQdCNCuV6W4nrB7kAkE6k1V4VkefQ+CIVgVFyoCRaqYQkBWRIvkpQiFUWDegGFCSoFQcg5BhenPTCOB5p4CH1DReR2rYeR4v5bt/BdOHBz9bdnDxfFTjjlp3/R5hNXvkkJkcXOdc4ibm4/r5LujUdIePesz8890KpJulmmPsiA6rNubCMyfD6LPF5lvxPTlj8FjsysMMgdq05PHEfqo4jDGWmvPg4TiZwX5vHlv9ntGT2G4cLG2hac14Foms6l9XWa2ruOy42cAx3I6qILdYRul+1wxgiYe3IMyPhZ/wA/qvT4Dh/iX5p7R+rw/V+M+Di5K/Vb/wBR5/w862004WzM/aQuD287ajwtkvX4inNXcPnvT8vw8vLPaViyrBYHsNw8Bw42O78lpiyc1N+XPxXC/CzTXx4+wsVWWlrR3nfXQD5labc049xM+IbHo90l6kgOJMRIY7k69g4Lnz8NW9dx3dfBcffBeK2619noLJA5oc0gtcAWkaEHevImJidS+qpet6xas7iTVCybSaq6spExyPgiFYFRcqAkWqmEJAVkSJ6qUIpVFgnoBhQkqBUHIM/07297jRPlaQJn2ig/iO+LyALvJaY681mWa/LXbwSGRxxPJJc92ZJuTvJJ43K9CryMnWYg1slnjz+ib6nLukpswuLrSezmrOpV51Ky8urwdANfBv0VcPZrxf1R9hVo5mo6JbRwnqXHI5s8d7fzXncfw+4+JX83sek8Xq3wbfl/hsHVLWMLnHQLy8VLZLxSveXtcRmphxzkv2hlax7pHlzrODs+YHIr6zDhjFSKQ/O+J4q3EZbZbd/28QhV0N2EcVe0dFMN9XiVdst2Evjfk6L7RnAxv19HfzLlxTyZJifPV63Ex8bh63r46T9h6Z13Of8AdFh+I5fn8lvHfbgvHyxX3SK+fq6cje6xHjdXvOqMcNOfPt6T0J2zd3uzzm5rZYb823cwfM+RXBxuLpF4/N63pPETEzht27x+8fv/AHa9ee91MpVdVIl0PgiFYFRc5ASHVTCBwrQiRbqUIhVFg3oBhQkqDkCoPEPa1t33ir6hhvFSXjyOTpjbrD5WDf8ACeK68VdV37uDPfmtr2ZGHujzXTHZxX+pGfJ2gedlSZ6tYr8srOB9xZbVlxXjUodQcN9+7LjwWV7anUd3Zhx88bnpATZJGjEY7NyzuT5rOvPWG9/hZJ7ztNjOIXW9Zi0bcOSk47TWRoHkG4yLcxyIU6iY1KkzNZiYX1RtXrQyxd3QXggAdZvaMzcW0OWuiw4Pha4bTbzPb7On1Tj7cTWtI6RHf8Z/2FieDkvTiXzto06Zl3WUTG5KzqNqWtBZUiTLq+zFIeDJOyD6kFcnExMTzx409v028Wp8K39Wy1FaIrNe3tOJc8DdY4R88XotPiRGvxc8cNa02146B7XnxvawHK7f1TLbcxBwtOWs2lpDUvh93qWjtQuAI4saQcPo5w81pkpzVmHLwuXkydPEvYoZWva17TdrwHNPFpFwV4MxqdS+xiYtETCdSq8IlJk0PgkoVgVFzkBYdVMIGCsiRVKEQqiwb0SGoHIFQUnTLbYoaOSYEdYfs4Ad8zr4fTN3g1aY6c1tM82TkrMvneocSbkkk5knMknUld0vLrJ7X2aFMT0VmNyh1Rs4HcSD81nZvjjcTCzgdYraJcl43BcN8VtcXDQ4RY+mL1WPfJLqiYrgrP4mdSRnc333JN+R4rTkhh8adpTIcIbkQ1wcWEg9pmNwBHHLLxBVcPmGnGa+WY9iuZbw3rbTiidpEeWe47rfTP8Aq6vDOeqZRSFaVlzZqrIutmtXHEb6IVRQGWnmA7z23Z+Jvab8wFlanPS0e7px8R8LPjnxEs1X1PWzRvOjoo5POxxf5w5cNLc2vwfRZscU5pjzP6pGymdZNid3W3J8BmVvjjmtuXBxM8mLVe8tNRyGWB99MbsI4Cwy+S6qfNEvIyxGPJWPwekez+u6yjDD36dxjP4NWH0Nv8K8fi8fLk37vqfTs3xMOvbo2FIsvDtlJk0PgolCsCoucgLDqphAw1VoQKpQhlUWDciTFA5ByDxr2qbc94qvd2G8VLdpto6c98+WTfJy7cFNV37vM4rLzW5Y8MHKFrLGpW6WUwT3RZRkQc948VnLak9U0FaOeYXNFSxvo5pQfto5ackXP7FzXt007xbuVf8Aqfk0mP4Ex7ShgLZxLupcHUFILC8b65pdvIxxuDfLEf8AyWeOPnt+To4i38Kn5qs5cxvWzj7lwODbts5meRvcck1MR0OaJnr3GpJRcbs8+SvWWWWkrOokFtbAXueAGpWtp6OSlZ3qI6i7IrZWvcX0zJIMJbGx8r43h1xZ5w58cl5t+Mvv5Z1D6HD6Pgiv8WN289Z/ZWN2VJlijprgWvhcbAuLjqOJJ81y/E8vUnHWYiEqn2dK3dT4Tk5ohtiHC6mM1o7SrPD47d6x/YrIKpgwMmiA1IbAAL8cip+PaPMqzwuGZ3NY/tA9BLtGF+NlSwcQGOAdkRnY56lVnJzd2lcda/TGnq3s+nldSNM73SSh8gc9wydnfs8RnbxBUb2mYaiQ9k+CiUK4Ki5UBYdVMIGGqtCJGUoQiqLBvRIZUDkFZ0m2oaSklqAC50bTgABPbOTSf3QTc8gr0rzWiFMluWszD58kcSSSSXOJJJNyScySV6Wnib2E9qiYWiTbWRO0SqyF1nZvj7pI0HgFdjPda7A7QqIvv00rgOL4S2YfKN3qqW6TEtsfWLR+CE2Va7ck1XQk/sLCfgqahvk+KBw/lKis6vK+Sk2w1n2mVf7w0+O9ac0Ob4cwRs5actOCjm0maRaOpzZRfmrbVmkptJeR4b8LbOkvoeDfXPyXNxObUckO70/hI5vi2/L/ACunTNaMzkuB7OjqfE9hmDSYwcJdlYG9sxrqLXUc0b0tyTrYmKwvwUqmsHHUoDxAXz7otf8AQc1rhxTktyw5eM4mOGxTees+I95esbOEbWMDAGxhrcAGmG2SpHSdNu8bWcndKmSEELNcqAsOqmESONVaEDKUIJVFjCESG9QEQdb9DzQec9L/AGaiTFPs4til1dSvyp5OOA/3buXd8NVtTNarDLw1L/d5g+nmbK6CaCSGeMYnxvbnhvbEDvHMZLojPTzOnFPB5N/L1CkG61lruJjow5ZrOrIdYLNKpbs2xfULE7sjwH0VonopaPmlZdHKlsdXE5/cL+rkvoI5AY3k8sLiq3jcNMXS0IdXTuikdE/J8bnMcP3mmx+itE76s7V1MxK3zdsy/Cry5gQi/wDO35KO9vyW7Y4j3n9lIHZqdqTHhc7D2Z15LnuwxR2xuyxOO5refPcsc/EfDjp3dPB8FOedz0iO64q9sRdUxvu0Zhic/qGuB7TrAHP4r5E3XFW2WZmYn7vZyYuHrStZr27K+WCSGFs74wY3uDnEFoa4nOxDe6NwSb80zDOMfJEW10T9tPZNTipgj6tsYaJWt0LTk2QAc8j4hUpPXlltlpExzQ7ojVOLJI8ZwObJZm4m2IH1UX6XTSN4jZa5ut8h8ytXKFR1ss78MLbgZFxvYchxKra0Va4sM3+zSy0gtHGxzpJSDjY1hNnX5Xv4brL1uB+XHM3jX4z5fKet/PxMVw35tR2jxP3jz+j0TYkT2U7GyNwvaCLG1wL5fJedeIi0xWdw+gxXtekWvGp8x+KxbKQLbiq7X0QKElQFh1UwiR96sgZShBVFiOyCJRyVA5AqBUGO9pLh1cIsMRc83sLgADK/C7h6LLN2dXDR80vPTCx2rQfELCLTHaXXbHW0atG1fVbHZNNFBG2zp5I4uyTkHOALrcgSfJdOPPknpMuLNwuGvWK6lUbVjZHUTRxi0ccs0cYvezGPLWi+/IBenWekPDyV+aUTEN4J5NIB+ai0z4Tjik/VLS1M9BOBJPPN14a0OcyIgy4WgDECCMdgBiBANtFSOeO0NZ+HbvKDV7UZJFFTRxmGGJz3CQvvM9z9S4gBu5mQHwDPJWim5+aVbZuSPkjt7oNNEZJAxzrF7w1z3Z2JNi48VNp5azPsyrHxLxHv+70Gi2PDHB1bBJIXOJe92EM0s7dyG9eXkyzktuX0eDh64aTWJZueilt1gZK+lZjFO/CDjF7OksM7ZZZLSJiOk92N62t1iOgWzNqxBxgmdeKS7cBJAudRbjw5hVvWfqhOK+vlsstjUzqdxgecdLJiDHH44X3xMdwOfzWVrbnm8t601HL4TNgbKZDN1QJwXcASbuzBF78bFRNpmdrRSK11CDP0KmjP2tQJGA27DC245kkrScvtDGmCPMtv0T6LMwY33awdljGGxOWbifNRi3vmk4m0cvw48trs6jigFoY2sG+wzPi45nzXTfJa87tO3nYsGPFGqV0nWDvFUahltkChBwQGg1UwiRy1WQddT1QjtG9UWBlciQFAVByBUGG9pDrviHBrz6kfosczr4XywzmncbHwWDsH6OTMp62OpnDpI4sZaGNGISFpaHWJzABd8lrS8Qwy47Wjoxu06ed00snVuLZJJZARY5OeXDIeK76Z6a7vKycJk3vSKI5N7HjxY5axlr7uaeHyR/TI8dHK7SN5/wAJH1UTnxx5TXhcs9qykR7GqjpC4+bP1Vf9Ti91/wDQ5v8AtW2y+jc7pQZW9WLgkYgXl3le3FZ5eLrrVestcHp94tE36RC/6R7SexnukZIdOXYnfciGTyOZvbzXLir5ejnvqNe6qikdEAGOc1rdG4jh9FpMRPdz1vavaSv2nc3kiaSfjbk7/lZzi9pbRxHvA0U2NosbgHLlytuWUxMT1dFbRMbhYbNdeTFvAHjwVZXbCnj6xoYc7kOJ5DMop2nbR7ObZrm6WIIHK1vyW+Ps5M/eJTAtWAjXIJDSHeKAbmWQIgfHJhKlCWxwdorQrJ+FW2rpDkO5ZtQHoBlQECBUCoMP7Q4/tIjuLCPR1/zCxy94dnDdpYiZvBYuoNo4obOuOSGz2uCjRseJ43C/gmjaxppbbrW3lRo2lGtiaSXPaDxcRb1Vqwpafdn9vdIaW7GNxSubiJdEW4Re2VzrpuXXiwZJj2+7gz8TiidT1+zP1+1cWUbMA4k4nH8guunD6+qdvOycXzfRGkaCqcXdo3HgFtXFTfZzZM+XXSwjtomKUH4NHtAGY4+Kz4jBS0aiG/B8XkrqbTuGmpakAh7SC053GhBXkTWY6S+hraJjcN5sCobbtWuQMJ8VNYVyT7NDSOu7yN1rTuwy/SmrVzOQPaUEhjwcig58dkAyFKHNJGYQF94dyU7AyoSG5AJ5soAxO37wQKJm8Qgd1reIQUnS2hFRB2M5IziaBqQe80fI+Speu4bYb8tnnn/Rqp+bYJSPwkfWyxikuqctfdHn2PUs70MrRxwOI9RkpmswRkifKB2Rq75qNSnnr7kdtCBmrh6qYxXntCk58de8os3Sdgyja5x5Cw+a0rwt57sb8djr2V1Tt2ofk0iMcs3epXTThKx36uLJ6hafp6K6Rr3glznPOTu04nfz8V0xjiI6Q47Z5tPWSMCvDOZS7XCv4Yb1JsPeCiO6b9jdpNs5Rkjqtgn5UnZL5I7DMxOzBF+w7eMvXzXLl4eZ+aIehw/G0r8lp09F6K7KqZQHxvuy+HE0izSLXB4ahcdscxOph6FOIraNxO4elUVKImYb4nfE46uP6K0Rpna3NI6so5ByB7SgkRS7iiCyR7wpA7IEQKQgE5EgTsxNIUCtGzWc/UonYgoG8/VDZfcW8/VDZfcW8/UobcNnt5+pQQduwthpZ5c/s4pX6nUMJA9VasbmIUvbVZl4HgyF/Bek8TfUySMAZqJhattyZFFqfRRELWv4EEanSvMfGBfkcvVWjurbsZJHbIhRMaWrbfY5hsiswWFva80iOpaflLtdv2inLHVHCz8i72AwYbHTUeB1W+GOjzuNmd7h6L0HqOql6v4JgRyxtGJp9MQ8gseOxxNOaPDf0bibVy/Dntb9Y/2bkryH1DlI5ByBUDggLFLbXRSgVzAcwgZgKBpQBeiVbHWYnltshvTQl2QLZB1kC2QLZBnun78Ozp/3gxmX70jQflda4Y3eHPxVuXFMvELZ2tkF6DxfCPNG4m+QHiqzEy1pasQWx5IjcOH0QkllJtLitI2x7w+avHzQwtuk7jsBJDZVmNNa326AdrwSO5fsTaJBlPr5FRk62TgjWNc0JwtHoumnSHn5o5rS0mxq8huK/aic17eYDhcfMqb156zHu56W+FlraPExLcO2hJqDcH6Lwprp9tExMbhd0c4e0HeqpSAgWyDkCoFCkEjeQiBevHBAIoIlbJhaUSodnS/alTIuw9QH3QddAqBUGW9pL7UNvvyxt/md/tXRwsfxHD6jOsE/eHjcm9d0vIgF1yoaR0JhROzSFCSs1CmET2I8Fjskn5ZImL1T2EPF+S1jrDmndJVlXiYHW1sbLC+4dmLVpjZlPZtsg4OGts3HXM66rirNuZ7F4pyTvs0GzwBppu8F61HyueZnuvaPUeIWzzrthTvLo2kD+gV4vE15ckw+x9My/F4as/l/ZbUMuG3zXO711G+4uoBEHIFCBVKHIFQOKCt2gbmyJQ4acNfcIlYAIg4IFQKg5Bj/AGoO/ssY4zA+jH/qurhPrn7PN9U/lR9/2l5JMu2Xl0DwqF9mkqEwYoWIEEusju0OWlo6bY4ratMBUb7KtZXy12kzRBzSbcvVXtETDGlpidOn2R1EMMoDvtQS64FjfMEHfkfkubH0tL0s87pXY+zZAXBu/TNddJ8PJ4isxEyv6djuFl0Q8q8w2/R8XhHIn5ryeOj+Jt9T6Hb/AIeY/H9Vn1VswuJ7KVSS2NtxQWQUDkCqUFQKg6yBXZBBVntOJUpMYO0glgKAtkCoOQKAgx3tQb/Zov4tv/m/9F1cJ9c/Z5nqn8qPu8lkC7ZeZU1wyy3qEwYQAi0TswqFjFCVpA3FGt69auO88uRXRjC4hYx0l1261aOXZIDcJkN79oBnLcb/AJKZydOysYNW7ruopmS0sUAZI7qQ0Ymjvdkgjfx4LCmq2mfd2ZYnJSKxvoqqvYjo4zL7vMy2Gz5A5rQSQLZgX3ral4tbUOTLhmlJm0SdRyyWs6xO5dlZny8TLSm9w2vQ55s9jjfuuHhchcHHx9Mvb9Bv9dftP6tNGNy819EG5tignUktxY6oJKgKpQVAqDkCT90oKyLeiTYu8pExQFQcgVByDI+07/tY/wCMP9KRdXCfX+TzPVf5MfeP3eQv1XbLy69iFEhu1USvHYw6KFjQoStNm90rfH2cXEfUgS/tCs7fU6q/Q9Q2V+081yZOz1MP1S9J2b3AuaXbDPe0z/sj+Nn1XRwn8x5/qf8Ay8/eHmNHr5BevD5PN2a7ol+2P8L/AHhcXH/RH3er6D/Nt/4/u1gXlPqSVCBafUILMKAoUhQiHIOQf//Z" className="rounded-2xl shadow-lg hover:scale-105 transition-transform duration-500" alt="Nurse" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Motto & Vision Section */}
      <section className="py-24 bg-slate-50 text-center">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto reveal">
            <span className="uppercase tracking-[0.3em] text-primary-700 font-bold text-xs mb-6 block">Our Motto</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-slate-900 mb-10 leading-tight">
              "Timely doctors, <br/> timeless care."
            </h2>
            <div className="w-24 h-1.5 bg-primary-600 mx-auto rounded-full mb-10"></div>
            <p className="text-xl text-slate-600 leading-relaxed font-light">
              We believe that healthcare timing is critical. Our mission is to ensure that no patient waits for care because of staffing shortages. We bring you the right expertise at the right moment.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Value Proposition (Why Us) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
             <div className="order-2 md:order-1 relative reveal">
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-slate-100 rounded-full blur-3xl"></div>
                <img 
                  src="data:image/png;base64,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" 
                  alt="Handshake" 
                  className="rounded-2xl shadow-2xl relative z-10"
                />
                <div className="absolute -bottom-8 -right-8 bg-primary-900 text-white p-8 rounded-2xl shadow-xl z-20 max-w-xs">
                  <p className="font-serif text-2xl font-bold mb-2">100%</p>
                  <p className="text-primary-200">Commitment to verified and qualified staffing.</p>
                </div>
             </div>
             <div className="order-1 md:order-2 reveal">
               <h2 className="text-4xl font-serif font-bold text-slate-900 mb-8">Why Choose Quick Medicare?</h2>
               <div className="space-y-8">
                 {[
                   { title: "Verified Doctors", desc: "All professionals come with valid medical registration & credentials verified by our team." },
                   { title: "Cost-Effective", desc: "Save HR time and recruitment costs with our competitive pricing models." },
                   { title: "Continuity of Care", desc: "Ensure smooth patient service & hospital reputation with our reliable locum network." },
                   { title: "On-Demand Availability", desc: "Quick response for urgent staffing gaps, emergencies, or night shifts." }
                 ].map((item, i) => (
                   <div key={i} className="flex gap-5">
                     <div className="bg-primary-50 p-4 rounded-xl h-fit text-primary-700 font-bold text-xl border border-primary-100 shadow-sm">{i + 1}</div>
                     <div>
                       <h3 className="font-bold text-slate-900 text-xl mb-2">{item.title}</h3>
                       <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                     </div>
                   </div>
                 ))}
               </div>
             </div>
          </div>
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="py-20 bg-slate-900 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-primary-600 opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10 reveal">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Ready to optimize your staffing?</h2>
          <p className="text-slate-300 text-lg mb-10 max-w-2xl mx-auto">Join the network of 500+ hospitals delivering uninterrupted care.</p>
          <a href="#/contact" className="px-10 py-4 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-full transition-all shadow-lg hover:shadow-primary-600/50 inline-flex items-center gap-2">
            Contact Us Today <ArrowRight size={20} />
          </a>
        </div>
      </section>
    </div>
  );
};