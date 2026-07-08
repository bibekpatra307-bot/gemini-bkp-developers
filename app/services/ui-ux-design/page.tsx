import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Layout, PenTool, Eye, MousePointer, Smartphone, Layers, Search, Settings } from 'lucide-react';

export default function UIUXDesign() {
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
            <span className="text-blue-500">UI/UX Design</span>
          </div>
          
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full glass">
                <PenTool className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-blue-100 uppercase tracking-wider">UI/UX Design Services</span>
              </div>
              <h1 className="heading-1 text-white mb-6">Designing Experiences <br/><span className="text-blue-500">That Users Love</span></h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                We design intuitive, engaging & visually stunning UI/UX that enhance user satisfaction and drive business results.
              </p>
              <ul className="flex flex-col gap-3 mb-10">
                {['User-Centered Approach', 'Pixel Perfect Designs', 'Scalable Design Systems'].map((item, i) => (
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
                 <Image 
                    src="https://picsum.photos/seed/uiuxdesign/1000/800" 
                    alt="UI/UX Design"
                    fill
                    className="object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  {/* Floating Design Elements */}
                  <div className="absolute top-10 left-10 p-4 glass rounded-full animate-pulse">
                    <MousePointer className="text-white w-6 h-6" />
                  </div>
                  <div className="absolute bottom-10 right-10 p-4 glass rounded-full animate-bounce">
                    <Eye className="text-white w-6 h-6" />
                  </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTIONS WE OFFER */}
      <section className="py-24 bg-white/5">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-blue-500 font-bold tracking-wider uppercase text-sm mb-3 block">Our Services</span>
            <h2 className="heading-2 text-white">UI/UX Design Solutions We Offer</h2>
            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">From research to design, we create user-centered digital experiences.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Search className="w-8 h-8 text-blue-500" />, title: 'User Research', desc: 'Understanding users, goals and pain points to create better experiences.' },
              { icon: <Layers className="w-8 h-8 text-blue-500" />, title: 'Wireframing', desc: 'Low-fidelity wireframes to plan the layout and user flow.' },
              { icon: <PenTool className="w-8 h-8 text-blue-500" />, title: 'UI Design', desc: 'Beautiful, modern & pixel-perfect UI designs that reflect your brand.' },
              { icon: <MousePointer className="w-8 h-8 text-blue-500" />, title: 'Prototyping', desc: 'Interactive prototypes to visualize the product experience.' },
              { icon: <Eye className="w-8 h-8 text-blue-500" />, title: 'Usability Testing', desc: 'Testing designs with real users to ensure seamless usability.' },
              { icon: <Layout className="w-8 h-8 text-blue-500" />, title: 'Design System', desc: 'Consistent design systems and UI kits for scalable products.' }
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
            <h2 className="heading-2 text-white">Our UI/UX Design Process</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-4 relative">
            <div className="hidden md:block absolute top-12 left-0 right-0 h-1 bg-blue-100 z-0"></div>
            {[
              { num: '1', title: 'Discover' },
              { num: '2', title: 'Define' },
              { num: '3', title: 'Ideate' },
              { num: '4', title: 'Design' },
              { num: '5', title: 'Prototype' },
              { num: '6', title: 'Test & Refine' }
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
            <p className="text-gray-400">Let's create amazing user experiences together.</p>
          </div>
          <Link href="/contact" className="btn-primary whitespace-nowrap">
            Get In Touch <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
