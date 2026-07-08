import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Code, Layout, Smartphone, Zap, Shield, Search, Settings, Monitor, Server, Database } from 'lucide-react';

export default function WebsiteDevelopment() {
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
            <span className="text-blue-500">Website Development</span>
          </div>
          
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full glass">
                <Code className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-blue-100 uppercase tracking-wider">Website Development</span>
              </div>
              <h1 className="heading-1 text-white mb-6">Modern, Responsive & High-Performance <br/><span className="text-blue-500">Websites</span></h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                We build custom websites tailored to your business goals. From landing pages to complex web applications, we deliver solutions that look great and perform exceptionally.
              </p>
              <ul className="flex flex-col gap-3 mb-10">
                {['Custom Websites Built for Performance', 'Responsive Design for All Devices', 'SEO Friendly & Fast Loading'].map((item, i) => (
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
              <div className="relative rounded-2xl overflow-hidden shadow-2xl glass-dark border border-white/10 p-2">
                <div className="bg-gray-900 rounded-xl overflow-hidden aspect-[4/3] relative">
                  <Image 
                    src="https://picsum.photos/seed/webdev/1000/800" 
                    alt="Website Development"
                    fill
                    className="object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  {/* Floating UI element */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 glass rounded-xl border border-white/20 shadow-2xl p-4 flex flex-col gap-4">
                    <div className="w-full h-8 bg-white/10 rounded-md"></div>
                    <div className="w-3/4 h-32 bg-white/5 rounded-md mt-4"></div>
                    <div className="w-1/2 h-8 bg-white/10 rounded-md mt-auto"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US / FEATURES */}
      <section className="py-24 bg-white/5">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-blue-500 font-bold tracking-wider uppercase text-sm mb-3 block">Why Choose Us</span>
            <h2 className="heading-2 text-white">We Build Websites That Drive Results</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Layout className="w-8 h-8 text-blue-500" />, title: 'Custom & Unique', desc: 'Every website is uniquely designed to match your brand and goals.' },
              { icon: <Smartphone className="w-8 h-8 text-blue-500" />, title: 'Mobile Responsive', desc: 'Looks perfect on all devices - desktops, tablets & smartphones.' },
              { icon: <Search className="w-8 h-8 text-blue-500" />, title: 'SEO Friendly', desc: 'Clean code structure and SEO best practices to rank higher on Google.' },
              { icon: <Zap className="w-8 h-8 text-blue-500" />, title: 'Fast & Secure', desc: 'Optimized for speed and built with the latest security standards.' }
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

      {/* TECHNOLOGIES */}
      <section className="py-20 bg-slate-900/50 border-t border-white/10">
        <div className="container px-4 mx-auto max-w-7xl text-center">
          <span className="text-blue-500 font-bold tracking-wider uppercase text-sm mb-8 block">Technologies We Use</span>
          <div className="flex flex-wrap justify-center gap-8 lg:gap-16 items-center opacity-70">
            {/* Tech logos placeholders */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center"><Code className="text-orange-500 w-8 h-8" /></div>
              <span className="font-medium text-sm">HTML5</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center"><Monitor className="text-blue-500 w-8 h-8" /></div>
              <span className="font-medium text-sm">CSS3 / Tailwind</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center"><Zap className="text-yellow-500 w-8 h-8" /></div>
              <span className="font-medium text-sm">JavaScript</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center"><Layout className="text-cyan-500 w-8 h-8" /></div>
              <span className="font-medium text-sm">React / Next.js</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center"><Server className="text-green-500 w-8 h-8" /></div>
              <span className="font-medium text-sm">Node.js</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center"><Database className="text-purple-500 w-8 h-8" /></div>
              <span className="font-medium text-sm">MongoDB / SQL</span>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24 bg-white/5">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-blue-500 font-bold tracking-wider uppercase text-sm mb-3 block">Our Process</span>
            <h2 className="heading-2 text-white">Our Website Development Process</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
            <div className="hidden md:block absolute top-12 left-0 right-0 h-1 bg-blue-50 z-0"></div>
            {[
              { num: '1', title: 'Requirement Analysis', icon: <Search className="w-6 h-6" /> },
              { num: '2', title: 'Planning & Wireframing', icon: <Layout className="w-6 h-6" /> },
              { num: '3', title: 'Design & Development', icon: <Code className="w-6 h-6" /> },
              { num: '4', title: 'Testing & Optimization', icon: <Settings className="w-6 h-6" /> },
              { num: '5', title: 'Deployment & Support', icon: <Zap className="w-6 h-6" /> }
            ].map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-white/5 border-4 border-blue-50 rounded-full flex items-center justify-center mb-4 text-blue-500 shadow-lg">
                  {step.icon}
                </div>
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm mb-3">
                  {step.num}
                </div>
                <h4 className="font-heading font-bold text-lg text-white">{step.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-transparent">
        <div className="container px-4 mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="heading-3 text-white mb-2">Have a custom requirement?</h2>
            <p className="text-gray-400">Let's discuss your project and get a customized solution for your business.</p>
          </div>
          <Link href="/contact" className="btn-primary whitespace-nowrap">
            Get a Free Quote <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
