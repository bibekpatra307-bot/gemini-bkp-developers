import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Smartphone, Layout, Zap, Shield, Search, Settings, Apple, Play } from 'lucide-react';

export default function MobileAppDevelopment() {
  return (
    <div className="flex flex-col w-full">
      {/* PAGE HEADER */}
      <section className="relative py-24 bg-transparent overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>
        </div>
        <div className="container relative z-10 px-4 mx-auto max-w-7xl">
          <div className="flex items-center gap-2 mb-4 text-sm font-medium text-gray-400">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>&gt;</span>
            <Link href="/services" className="hover:text-white transition-colors">Services</Link>
            <span>&gt;</span>
            <span className="text-blue-500">Mobile App Development</span>
          </div>
          
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full glass">
                <Smartphone className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-blue-100 uppercase tracking-wider">Mobile App Development</span>
              </div>
              <h1 className="heading-1 text-white mb-6">Mobile App Development Solutions That Drive <br/><span className="text-blue-500">Business Success</span></h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                We build powerful, user-friendly mobile apps for Android, iOS & cross-platform that engage users and grow your business.
              </p>
              <ul className="flex flex-col gap-3 mb-10">
                {['High-performance Native & Cross-platform Apps', 'Intuitive UI/UX Design', 'Secure & Scalable Architecture'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-gray-200">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-primary">
                  Get a Free Quote <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link href="/portfolio" className="btn-outline border-white/20 text-white hover:bg-white/10">
                  View Our Work <Layout className="w-5 h-5 ml-2" />
                </Link>
              </div>
            </div>
            
            <div className="w-full lg:w-1/2">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl glass-dark border border-white/10 p-2 aspect-[4/3] flex items-center justify-center">
                <div className="relative w-64 h-[500px] bg-gray-900 rounded-[2.5rem] border-8 border-white/5 shadow-2xl overflow-hidden">
                  <Image 
                    src="https://picsum.photos/seed/mobileapp/600/1200" 
                    alt="Mobile App Development"
                    fill
                    className="object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  {/* Notch */}
                  <div className="absolute top-0 inset-x-0 h-6 bg-gray-800 rounded-b-xl mx-auto w-32"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES WE OFFER */}
      <section className="py-24 bg-white/5">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-blue-500 font-bold tracking-wider uppercase text-sm mb-3 block">Our Services</span>
            <h2 className="heading-2 text-white">Custom Mobile App Solutions</h2>
            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">We create feature-rich mobile apps tailored to your business needs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Apple className="w-8 h-8 text-blue-500" />, title: 'iOS App Development', desc: 'High-performance iOS applications built for a seamless Apple ecosystem experience.' },
              { icon: <Play className="w-8 h-8 text-blue-500" />, title: 'Android App Development', desc: 'Scalable Android apps with robust performance and the latest Material Design.' },
              { icon: <Smartphone className="w-8 h-8 text-blue-500" />, title: 'Cross-Platform Development', desc: 'Build once, deploy anywhere with frameworks like React Native and Flutter.' },
              { icon: <Layout className="w-8 h-8 text-blue-500" />, title: 'App UI/UX Design', desc: 'Beautiful and intuitive designs that enhance user engagement and retention.' },
              { icon: <Shield className="w-8 h-8 text-blue-500" />, title: 'App Testing & QA', desc: 'Bug-free, secure and high-quality apps delivered on time.' },
              { icon: <Settings className="w-8 h-8 text-blue-500" />, title: 'App Support & Maintenance', desc: 'Ongoing support and maintenance for smooth app performance.' }
            ].map((feature, i) => (
              <div key={i} className="bg-slate-900/50 p-8 rounded-2xl border border-white/10 hover:shadow-lg transition-shadow duration-300">
                <div className="w-16 h-16 bg-white/5 rounded-xl shadow-sm flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h4 className="heading-3 text-lg text-white mb-3">{feature.title}</h4>
                <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24 bg-slate-900/50">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-blue-500 font-bold tracking-wider uppercase text-sm mb-3 block">Our Process</span>
            <h2 className="heading-2 text-white">Our Mobile App Development Process</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-4 relative">
            <div className="hidden md:block absolute top-12 left-0 right-0 h-1 bg-blue-100 z-0"></div>
            {[
              { num: '1', title: 'Requirement Analysis' },
              { num: '2', title: 'Planning & Strategy' },
              { num: '3', title: 'UI/UX Design' },
              { num: '4', title: 'Development' },
              { num: '5', title: 'Testing' },
              { num: '6', title: 'Deployment' }
            ].map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-white/5 border-4 border-blue-50 rounded-full flex items-center justify-center mb-4 text-blue-500 shadow-lg font-bold text-xl">
                  {step.num}
                </div>
                <h4 className="font-heading font-bold text-sm text-white">{step.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-transparent">
        <div className="container px-4 mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="heading-3 text-white mb-2">Have A Project In Mind?</h2>
            <p className="text-gray-400">Let's build an intuitive app that drives real impact.</p>
          </div>
          <Link href="/contact" className="btn-primary whitespace-nowrap">
            Get In Touch <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
