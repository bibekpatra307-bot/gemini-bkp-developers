import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Cpu, Bot, Database, LineChart, Code, Shield } from 'lucide-react';

export default function AISoftwareSolutions() {
  return (
    <div className="flex flex-col w-full">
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
            <span className="text-blue-500">AI & Software Solutions</span>
          </div>
          
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full glass">
                <Cpu className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-blue-100 uppercase tracking-wider">AI & Software Solutions</span>
              </div>
              <h1 className="heading-1 text-white mb-6">AI & Software Solutions <br/><span className="text-blue-500">That Transform Ideas Into Intelligent Products</span></h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                We build custom software and AI-powered solutions that automate processes, unlock insights and drive innovation for your business.
              </p>
              <ul className="flex flex-col gap-3 mb-10">
                {['AI-Powered Intelligent Solutions', 'Scalable & Flexible', 'Secure & Reliable'].map((item, i) => (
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
              </div>
            </div>
            
            <div className="w-full lg:w-1/2">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl glass-dark border border-white/10 p-2 aspect-[4/3] flex items-center justify-center">
                 <Image 
                    src="https://picsum.photos/seed/aisoftware/1000/800" 
                    alt="AI & Software Solutions"
                    fill
                    className="object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white/5">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-blue-500 font-bold tracking-wider uppercase text-sm mb-3 block">Our Services</span>
            <h2 className="heading-2 text-white">AI & Software Solutions We Offer</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Code className="w-8 h-8 text-blue-500" />, title: 'Custom Software Development', desc: 'Robust, scalable and secure software tailored to your business needs.' },
              { icon: <Bot className="w-8 h-8 text-blue-500" />, title: 'AI & Machine Learning', desc: 'Intelligent models that learn, predict and help you make smarter decisions.' },
              { icon: <Database className="w-8 h-8 text-blue-500" />, title: 'Data Analytics & Visualization', desc: 'Transform raw data into meaningful insights with advanced analytics.' },
              { icon: <Cpu className="w-8 h-8 text-blue-500" />, title: 'Automation & RPA', desc: 'Automate repetitive tasks and improve efficiency with smart automation.' },
              { icon: <LineChart className="w-8 h-8 text-blue-500" />, title: 'Cloud Solutions & Integration', desc: 'Build, deploy and integrate powerful cloud solutions that scale.' },
              { icon: <Shield className="w-8 h-8 text-blue-500" />, title: 'API Development', desc: 'Seamless API development to connect systems and extend functionality.' }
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

      <section className="py-16 bg-transparent">
        <div className="container px-4 mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="heading-3 text-white mb-2">Have A Project In Mind?</h2>
            <p className="text-gray-400">Let's build an intelligent solution that drives real impact.</p>
          </div>
          <Link href="/contact" className="btn-primary whitespace-nowrap">
            Get In Touch <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
