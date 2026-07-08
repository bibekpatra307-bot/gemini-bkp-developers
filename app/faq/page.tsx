"use client";

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, ChevronDown, MessageCircle, Phone, Mail } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "What services does BKP Developers offer?",
      a: "We offer a wide range of digital services including website development, mobile app development, UI/UX design, e-commerce solutions, AI & software solutions, and SEO & digital marketing to help your business grow online."
    },
    {
      q: "How long does it take to complete a project?",
      a: "The timeline depends on the project's complexity and requirements. A standard website might take 2-4 weeks, while a complex mobile app or custom software could take 2-4 months. We provide a detailed timeline during the planning phase."
    },
    {
      q: "Do you provide support after the project is completed?",
      a: "Yes, absolutely! We provide comprehensive post-launch support and maintenance services. Depending on your package, this can range from 1 to 6 months of free support, with options for long-term maintenance contracts."
    },
    {
      q: "How do you ensure the quality of your work?",
      a: "We have a strict quality assurance process. Every project goes through rigorous testing phases, including unit testing, integration testing, and user acceptance testing (UAT) to ensure bug-free and high-performance delivery."
    },
    {
      q: "Do you work with businesses of all sizes?",
      a: "Yes, we work with startups, small-to-medium businesses (SMBs), and large enterprises. We tailor our solutions and pricing to match your specific needs and budget."
    },
    {
      q: "Can you redesign my existing website or app?",
      a: "Yes, we specialize in revamping existing digital products. We can improve your UI/UX, optimize performance, upgrade technologies, and add new features to your current website or mobile app."
    },
    {
      q: "Will my website be mobile-friendly and SEO optimized?",
      a: "Yes, all our websites are built with a mobile-first approach ensuring they look perfect on all devices. We also implement on-page SEO best practices in our code structure to help you rank better on search engines."
    }
  ];

  return (
    <div className="flex flex-col w-full">
      <section className="relative py-24 bg-transparent overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>
        </div>
        <div className="container relative z-10 px-4 mx-auto max-w-7xl text-center">
          <div className="flex items-center justify-center gap-2 mb-4 text-sm font-medium text-gray-400">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>&gt;</span>
            <span className="text-blue-500">FAQ</span>
          </div>
          <h1 className="heading-1 text-white mb-6">Frequently Asked <br/><span className="text-blue-500">Questions</span></h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Find answers to common questions about our services, process, and policies.
          </p>
        </div>
      </section>

      <section className="py-24 bg-slate-900/50">
        <div className="container px-4 mx-auto max-w-3xl">
          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-sm">
                <button 
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none hover:bg-gray-50 transition-colors"
                >
                  <span className={`font-heading font-medium text-lg ${openIndex === i ? 'text-blue-500' : 'text-white'}`}>
                    {faq.q}
                  </span>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${openIndex === i ? 'rotate-180 text-blue-500' : ''}`} />
                </button>
                
                <div 
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === i ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-slate-400 leading-relaxed border-t border-white/10 pt-4">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-white/5 p-8 rounded-3xl border border-white/10 shadow-lg text-center">
            <h3 className="heading-3 text-white mb-2">Can't Find the Answer You're Looking For?</h3>
            <p className="text-slate-500 mb-8">Our team is ready to help you with any questions you may have.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="tel:+911234567890" className="flex items-center gap-2 px-6 py-3 rounded-full bg-blue-50 text-blue-500 font-medium hover:bg-blue-600 hover:text-white transition-colors">
                <Phone className="w-5 h-5" /> Call Us
              </a>
              <a href="mailto:hello@bkpdevelopers.com" className="flex items-center gap-2 px-6 py-3 rounded-full bg-blue-50 text-blue-500 font-medium hover:bg-blue-600 hover:text-white transition-colors">
                <Mail className="w-5 h-5" /> Email Us
              </a>
              <Link href="/contact" className="flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors">
                <MessageCircle className="w-5 h-5" /> Contact Form
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
