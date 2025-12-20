import React, { useState } from 'react';
import { Calendar, User, X } from 'lucide-react';
import { BlogPost } from '../types';

export const Blog: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const posts: BlogPost[] = [
    {
      title: "The Future of Telemedicine in Post-Pandemic Healthcare",
      excerpt: "How remote diagnostics and digital consultations are reshaping the medical landscape for doctors and patients alike.",
      content: "Telemedicine has rapidly evolved from a niche convenience to a fundamental component of modern healthcare. In the wake of the global pandemic, hospitals and private practices have adopted digital infrastructure that allows for seamless remote diagnostics. This shift not only protects patients and staff from infectious diseases but also expands access to specialized care in rural areas.\n\nKey benefits include:\n1. Reduced wait times for patients.\n2. Increased efficiency for minor consultations.\n3. Better management of chronic conditions through remote monitoring tools.\n\nAs we look to the future, AI-driven triage and integrated wearable data will further enhance the capabilities of telemedicine.",
      date: "Oct 12, 2023",
      author: "Dr. Sarah Jenkins",
      image: "images/blog.jpg"
    },
    {
      title: "Managing Burnout: A Guide for Resident Doctors",
      excerpt: "Practical strategies for maintaining mental health and work-life balance during the most demanding years of your career.",
      content: "Residency is notoriously demanding, often characterized by long shifts, high-stress decision-making, and emotional exhaustion. Burnout is a real threat that can compromise both physician well-being and patient safety.\n\nStrategies to combat burnout:\n- Prioritize sleep hygiene whenever possible.\n- Build a support network with fellow residents.\n- Seek professional mental health support early.\n- Remember that taking breaks makes you a better doctor.\n\nQuick Medicare supports our residents by advocating for fair shift rotations and ensuring adequate staffing levels so no single doctor is overwhelmed.",
      date: "Sep 28, 2023",
      author: "Dr. Raj Patel",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Locum Tenens: Pros and Cons for New Graduates",
      excerpt: "Is starting your career as a traveling doctor right for you? We explore the financial and lifestyle implications.",
      content: "For new medical graduates, the choice between a permanent position and locum tenens work can be difficult. Locum work offers flexibility, higher pay rates, and the chance to travel. However, it lacks the stability and long-term patient relationships of a permanent role.\n\nPros:\n- Higher hourly rates.\n- Control over your schedule.\n- Exposure to different hospital systems.\n\nCons:\n- Irregular income stream.\n- Constant travel can be tiring.\n- Less mentorship compared to a structured residency program.\n\nAt Quick Medicare, we help new graduates find the right balance that suits their career goals.",
      date: "Sep 15, 2023",
      author: "Quick Medicare Team",
      image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Blog Banner */}
      <div className="bg-primary-900 text-white py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-4 relative z-10 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Medical Insights</h1>
          <p className="text-xl text-primary-200 max-w-2xl mx-auto font-light">Latest news, career advice, and healthcare trends from the experts at Quick Medicare.</p>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <article key={idx} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full hover:-translate-y-2 reveal">
              <div className="h-56 overflow-hidden cursor-pointer" onClick={() => setSelectedPost(post)}>
                <img src={post.image} alt={post.title} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center gap-4 text-xs text-slate-500 mb-4 font-medium uppercase tracking-wider">
                  <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                  <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
                </div>
                <h3 
                  className="text-xl font-bold text-slate-900 mb-4 hover:text-primary-700 transition-colors cursor-pointer"
                  onClick={() => setSelectedPost(post)}
                >
                  {post.title}
                </h3>
                <p className="text-slate-600 text-sm mb-6 flex-grow leading-relaxed">{post.excerpt}</p>
                <button 
                  onClick={() => setSelectedPost(post)}
                  className="text-primary-700 font-bold text-sm hover:underline self-start mt-auto flex items-center gap-1"
                >
                  Read Full Article
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in-up">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto relative">
            <button 
              onClick={() => setSelectedPost(null)}
              className="absolute top-4 right-4 bg-slate-100 p-2 rounded-full text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition-colors z-10"
            >
              <X size={24} />
            </button>
            
            <div className="h-64 md:h-80 w-full relative">
              <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                 <h2 className="text-2xl md:text-4xl font-serif font-bold text-white shadow-sm">{selectedPost.title}</h2>
              </div>
            </div>

            <div className="p-8 md:p-12">
               <div className="flex items-center gap-6 text-sm text-slate-500 mb-8 border-b pb-4">
                  <span className="flex items-center gap-2"><Calendar size={16} /> {selectedPost.date}</span>
                  <span className="flex items-center gap-2"><User size={16} /> {selectedPost.author}</span>
               </div>
               <div className="prose prose-slate max-w-none">
                 <p className="whitespace-pre-line leading-loose text-lg text-slate-700">{selectedPost.content}</p>
               </div>
               <div className="mt-12 pt-8 border-t flex justify-end">
                  <button 
                    onClick={() => setSelectedPost(null)}
                    className="px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
                  >
                    Close Article
                  </button>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};