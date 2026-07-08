"use client";

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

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
            <span className="text-blue-500">Contact Us</span>
          </div>
          <h1 className="heading-1 text-white mb-6">Let's Build Something <br/><span className="text-blue-500">Amazing Together</span></h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Have a project in mind or need expert consultation? We're here to help you turn your ideas into powerful digital solutions.
          </p>
        </div>
      </section>

      <section className="py-24 bg-slate-900/50">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 shadow-sm flex items-start gap-4 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="heading-3 text-lg text-white mb-2">Call Us</h4>
                <p className="text-slate-500 text-sm mb-1">Mon-Fri from 10am to 7pm</p>
                <a href="tel:+911234567890" className="text-lg font-medium text-white hover:text-blue-400">+91 12345 67890</a>
              </div>
            </div>

            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 shadow-sm flex items-start gap-4 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="heading-3 text-lg text-white mb-2">Email Us</h4>
                <p className="text-slate-500 text-sm mb-1">Our team will reply within 24 hours</p>
                <a href="mailto:hello@bkpdevelopers.com" className="text-lg font-medium text-white hover:text-blue-400">hello@bkpdevelopers.com</a>
              </div>
            </div>

            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 shadow-sm flex items-start gap-4 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="heading-3 text-lg text-white mb-2">Visit Us</h4>
                <p className="text-slate-500 text-sm mb-1">11th Floor, Techno Hub,</p>
                <p className="text-lg font-medium text-white">Surat, Gujarat - India</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 bg-white/5 rounded-3xl border border-white/10 shadow-xl overflow-hidden">
            {/* Form */}
            <div className="w-full lg:w-1/2 p-8 md:p-12">
              <h2 className="heading-2 text-white mb-2">Send Us A Message</h2>
              <p className="text-slate-500 mb-8">Fill out the form and our team will get back to you as soon as possible.</p>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-slate-300">Your Name</label>
                    <input required type="text" placeholder="John Doe" className="w-full bg-slate-900/50 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-slate-300">Your Email</label>
                    <input required type="email" placeholder="john@example.com" className="w-full bg-slate-900/50 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-slate-300">Phone Number</label>
                    <input type="tel" placeholder="+91 98765 43210" className="w-full bg-slate-900/50 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-slate-300">Subject</label>
                    <input required type="text" placeholder="Web Development" className="w-full bg-slate-900/50 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all" />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-300">Your Message</label>
                  <textarea required rows={5} placeholder="Tell us about your project..." className="w-full bg-slate-900/50 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all resize-none"></textarea>
                </div>

                <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-4 text-lg">
                  {isSubmitting ? 'Sending...' : (
                    <>Send Message <Send className="w-5 h-5 ml-2" /></>
                  )}
                </button>

                {isSuccess && (
                  <div className="p-4 bg-green-50 text-green-700 rounded-lg border border-green-200 text-center text-sm font-medium animate-[fadeInUp_0.3s_ease-out]">
                    Thank you! Your message has been sent successfully. We will contact you soon.
                  </div>
                )}
              </form>
            </div>

            {/* Map */}
            <div className="w-full lg:w-1/2 bg-gray-100 relative min-h-[400px]">
              {/* Google Maps iframe placeholder */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119066.41709424754!2d72.7398944598007!3d21.159340298319693!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04e59411d1563%3A0xfe4558290938b042!2sSurat%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1716388422471!5m2!1sen!2sin" 
                className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700" 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-xl border border-white/20 shadow-xl">
                <h4 className="font-heading font-bold text-xl text-white mb-2">BKP Developers</h4>
                <p className="text-slate-400 text-sm">11th Floor, Techno Hub, Near VR Mall, Surat, Gujarat - 395007, India</p>
                <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-sm">
                  <span className="font-medium text-white flex items-center gap-2"><Clock className="w-4 h-4"/> Working Hours</span>
                  <span className="text-slate-400">Mon - Sat: 10AM - 7PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
