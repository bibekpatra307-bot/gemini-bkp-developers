"use client";

import Link from 'next/link';
import { Menu, X, ChevronDown, Rocket } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { 
      name: 'Services', 
      path: '/services',
      hasDropdown: true,
      dropdownItems: [
        { name: 'Website Development', path: '/services/website-development' },
        { name: 'Mobile App Development', path: '/services/mobile-app-development' },
        { name: 'UI/UX Design', path: '/services/ui-ux-design' },
        { name: 'E-commerce Solutions', path: '/services/ecommerce-solutions' },
        { name: 'AI & Software Solutions', path: '/services/ai-software-solutions' },
        { name: 'SEO & Digital Marketing', path: '/services/seo-digital-marketing' },
      ]
    },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-dark py-4' : 'bg-transparent py-6'}`}>
      <div className="container px-4 mx-auto max-w-7xl">
        <nav className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex items-center justify-center w-10 h-10 text-white transition-transform duration-300 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-800 shadow-lg shadow-blue-500/20 group-hover:scale-110">
              <span className="font-bold text-xl tracking-tighter">B</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-white">BKP <span className="text-blue-500">Developers</span></span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.name} className="relative group">
                  <Link 
                    href={link.path}
                    className="font-medium text-sm text-slate-300 hover:text-blue-400 flex items-center gap-1 transition-colors"
                  >
                    {link.name}
                    {link.hasDropdown && <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />}
                  </Link>
                  
                  {/* Dropdown */}
                  {link.hasDropdown && (
                    <div className="absolute top-full left-0 pt-4 opacity-0 translate-y-4 invisible group-hover:opacity-100 group-hover:translate-y-0 group-hover:visible transition-all duration-300">
                      <div className="w-64 py-2 bg-slate-900 rounded-xl shadow-xl border border-white/10 flex flex-col overflow-hidden">
                        {link.dropdownItems?.map((item) => (
                          <Link 
                            key={item.name} 
                            href={item.path}
                            className="px-4 py-2.5 text-sm text-slate-300 hover:text-blue-400 hover:bg-white/5 transition-colors"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn-primary py-2.5 px-5 text-sm flex items-center gap-2">
              Start a Project
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-slate-900 shadow-2xl border-t border-white/10 max-h-[80vh] overflow-y-auto">
          <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <div key={link.name} className="flex flex-col border-b border-white/5 pb-4 last:border-0">
                <Link 
                  href={link.path}
                  className="font-medium text-white py-2 flex items-center justify-between"
                  onClick={() => !link.hasDropdown && setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
                {link.hasDropdown && (
                  <div className="flex flex-col pl-4 mt-2 gap-2 border-l-2 border-white/10">
                    {link.dropdownItems?.map((item) => (
                      <Link 
                        key={item.name} 
                        href={item.path}
                        className="text-sm text-slate-400 py-1.5"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link 
              href="/contact" 
              className="btn-primary w-full mt-4 flex items-center justify-center gap-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Start a Project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
