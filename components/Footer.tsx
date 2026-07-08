"use client";

import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Instagram, MapPin, Phone, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-transparent text-slate-400 pt-20 pb-10 relative border-t border-white/5">
      <div className="container px-4 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Company Info */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex items-center justify-center w-12 h-12 text-white transition-transform duration-300 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-800 shadow-lg shadow-blue-500/20 group-hover:scale-110">
                <span className="font-bold text-2xl tracking-tighter">B</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight text-white">BKP <span className="text-blue-500">Developers</span></span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              We are a creative team of developers, designers, and problem solvers building modern websites, mobile apps, and intelligent digital solutions to drive business growth.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-blue-600 after:rounded-full">Quick Links</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
              <Link href="/" className="text-sm hover:text-blue-400 transition-colors">Home</Link>
              <Link href="/pricing" className="text-sm hover:text-blue-400 transition-colors">Pricing</Link>
              <Link href="/about" className="text-sm hover:text-blue-400 transition-colors">About Us</Link>
              <Link href="/blog" className="text-sm hover:text-blue-400 transition-colors">Blog</Link>
              <Link href="/services" className="text-sm hover:text-blue-400 transition-colors">Services</Link>
              <Link href="/contact" className="text-sm hover:text-blue-400 transition-colors">Contact Us</Link>
              <Link href="/portfolio" className="text-sm hover:text-blue-400 transition-colors">Portfolio</Link>
              <Link href="/career" className="text-sm hover:text-blue-400 transition-colors">Career</Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-blue-600 after:rounded-full">Services</h3>
            <ul className="flex flex-col gap-3">
              <li><Link href="/services/website-development" className="text-sm hover:text-blue-400 transition-colors">Website Development</Link></li>
              <li><Link href="/services/mobile-app-development" className="text-sm hover:text-blue-400 transition-colors">Mobile App Development</Link></li>
              <li><Link href="/services/ui-ux-design" className="text-sm hover:text-blue-400 transition-colors">UI/UX Design</Link></li>
              <li><Link href="/services/ecommerce-solutions" className="text-sm hover:text-blue-400 transition-colors">E-commerce Solutions</Link></li>
              <li><Link href="/services/ai-software-solutions" className="text-sm hover:text-blue-400 transition-colors">AI & Software Solutions</Link></li>
              <li><Link href="/services/seo-digital-marketing" className="text-sm hover:text-blue-400 transition-colors">SEO & Digital Marketing</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-blue-600 after:rounded-full">Contact Us</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-300">Surat, Gujarat, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-500 shrink-0" />
                <span className="text-sm text-slate-300">+91 12345 67890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-500 shrink-0" />
                <span className="text-sm text-slate-300">hello@bkpdevelopers.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {currentYear} BKP Developers. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/terms-and-conditions" className="text-sm text-slate-500 hover:text-blue-400 transition-colors">Terms & Conditions</Link>
            <Link href="/privacy-policy" className="text-sm text-slate-500 hover:text-blue-400 transition-colors">Privacy Policy</Link>
            <Link href="/faq" className="text-sm text-slate-500 hover:text-blue-400 transition-colors">FAQ</Link>
          </div>
        </div>
      </div>

      <button 
        onClick={scrollToTop}
        className="absolute bottom-8 right-8 w-12 h-12 rounded-full bg-blue-600/10 border border-blue-500/30 text-blue-400 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300 z-50 animate-[bounce_2s_infinite]"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
}
