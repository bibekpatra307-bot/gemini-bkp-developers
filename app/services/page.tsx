import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Code, Smartphone, PenTool, ShoppingCart, Cpu, TrendingUp, CheckCircle, Search } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Code className="w-10 h-10 text-blue-500" />,
      title: "Website Development",
      description: "Modern, responsive and high-performance websites tailored to your business goals. We build custom sites, landing pages, and complex web applications.",
      features: ['Custom Websites', 'CMS Development', 'Landing Pages'],
      link: "/services/website-development"
    },
    {
      icon: <Smartphone className="w-10 h-10 text-blue-500" />,
      title: "Mobile App Development",
      description: "Android & iOS apps that deliver seamless native experiences. From concept to deployment, we build apps that engage users and drive growth.",
      features: ['Native Android Apps', 'Native iOS Apps', 'Cross-Platform Apps'],
      link: "/services/mobile-app-development"
    },
    {
      icon: <PenTool className="w-10 h-10 text-blue-500" />,
      title: "UI/UX Design",
      description: "Beautiful, user-friendly designs that enhance user experience. We focus on intuitive navigation and stunning visuals.",
      features: ['Wireframing', 'Prototyping', 'User Research'],
      link: "/services/ui-ux-design"
    },
    {
      icon: <ShoppingCart className="w-10 h-10 text-blue-500" />,
      title: "E-commerce Solutions",
      description: "Powerful e-commerce websites to boost your online sales. Secure, scalable, and optimized for conversions.",
      features: ['Online Stores', 'Payment Gateway Integration', 'Inventory Management'],
      link: "/services/ecommerce-solutions"
    },
    {
      icon: <Cpu className="w-10 h-10 text-blue-500" />,
      title: "AI & Software Solutions",
      description: "Smart AI solutions and custom software to streamline your business operations and automate repetitive tasks.",
      features: ['AI Integration', 'SaaS Solutions', 'Custom Software'],
      link: "/services/ai-software-solutions"
    },
    {
      icon: <TrendingUp className="w-10 h-10 text-blue-500" />,
      title: "SEO & Digital Marketing",
      description: "Rank higher on search engines, reach more customers, and grow your brand with data-driven marketing strategies.",
      features: ['SEO Optimization', 'Social Media Marketing', 'PPC Campaigns'],
      link: "/services/seo-digital-marketing"
    }
  ];

  return (
    <div className="flex flex-col w-full">
      {/* PAGE HEADER */}
      <section className="relative py-24 bg-transparent overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>
        </div>
        <div className="container relative z-10 px-4 mx-auto max-w-7xl text-center">
          <div className="flex items-center justify-center gap-2 mb-4 text-sm font-medium text-gray-400">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>&gt;</span>
            <span className="text-blue-500">Services</span>
          </div>
          <h1 className="heading-1 text-white mb-6">Smart Solutions For <br/><span className="text-blue-500">Your Digital Success</span></h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            We provide end-to-end IT services to help your business grow, scale and succeed in the digital world.
          </p>
        </div>
      </section>

      {/* ALL SERVICES LISTING */}
      <section className="py-24 bg-slate-900/50">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white/5 p-10 rounded-3xl border border-white/10 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
                    <div className="text-blue-500 group-hover:text-white transition-colors">
                      {service.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="heading-3 text-white mb-3 group-hover:text-blue-400 transition-colors">{service.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{service.description}</p>
                  </div>
                </div>
                
                <div className="mt-auto pt-6 border-t border-white/10">
                  <ul className="flex flex-col gap-3 mb-8">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-blue-500 shrink-0" />
                        <span className="text-slate-300 font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={service.link} className="btn-outline w-full justify-between group-hover:bg-transparent group-hover:text-white group-hover:border-primary transition-all duration-300">
                    Explore Service <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="py-20 bg-white/5">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-blue-500 font-bold tracking-wider uppercase text-sm mb-3 block">Our Process</span>
            <h2 className="heading-2 text-white">How We Work</h2>
            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">We follow a simple, transparent and effective process to deliver the best results.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: '01', title: 'Discovery', desc: 'We understand your business needs and goals.', icon: <Search className="w-6 h-6" /> },
              { num: '02', title: 'Planning', desc: 'We plan the strategy, timeline and resources.', icon: <PenTool className="w-6 h-6" /> },
              { num: '03', title: 'Development', desc: 'We build your solution with clean and scalable code.', icon: <Code className="w-6 h-6" /> },
              { num: '04', title: 'Launch & Support', desc: 'We launch and provide ongoing support for your growth.', icon: <CheckCircle className="w-6 h-6" /> }
            ].map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center p-8">
                {i < 3 && <div className="hidden lg:block absolute top-16 left-[60%] w-full h-[2px] border-t-2 border-dashed border-white/10"></div>}
                <div className="relative z-10 w-20 h-20 bg-white/5 border-4 border-blue-50 rounded-full flex items-center justify-center mb-6 text-blue-500 shadow-lg">
                  {step.icon}
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-transparent rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {step.num}
                  </div>
                </div>
                <h4 className="font-heading font-bold text-xl text-white mb-3">{step.title}</h4>
                <p className="text-slate-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-transparent">
        <div className="container px-4 mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="heading-3 text-white mb-2">Ready to Start Your Project?</h2>
            <p className="text-gray-400">Let's discuss your idea and turn it into a successful digital solution.</p>
          </div>
          <Link href="/contact" className="btn-primary whitespace-nowrap">
            Get In Touch <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
