import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Code, Smartphone, PenTool, ShoppingCart, Cpu, TrendingUp, CheckCircle, Users, Briefcase, Award, Star } from 'lucide-react';

export default function Home() {
  const services = [
    {
      icon: <Code className="w-8 h-8 text-blue-500" />,
      title: "Website Development",
      description: "Modern, responsive and fast websites tailored to your business.",
      link: "/services/website-development"
    },
    {
      icon: <Smartphone className="w-8 h-8 text-blue-500" />,
      title: "Mobile App Development",
      description: "Android & iOS apps that deliver seamless experiences.",
      link: "/services/mobile-app-development"
    },
    {
      icon: <PenTool className="w-8 h-8 text-blue-500" />,
      title: "UI/UX Design",
      description: "Beautiful, user-friendly designs that enhance user experience.",
      link: "/services/ui-ux-design"
    },
    {
      icon: <ShoppingCart className="w-8 h-8 text-blue-500" />,
      title: "E-commerce Solutions",
      description: "Powerful e-commerce websites to boost your online sales.",
      link: "/services/ecommerce-solutions"
    },
    {
      icon: <Cpu className="w-8 h-8 text-blue-500" />,
      title: "AI & Software Solutions",
      description: "Smart AI solutions and custom software for your business.",
      link: "/services/ai-software-solutions"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-blue-500" />,
      title: "SEO & Digital Marketing",
      description: "Rank higher, reach more customers and grow your brand.",
      link: "/services/seo-digital-marketing"
    }
  ];

  const projects = [
    {
      title: "LearnHub",
      category: "E-learning Platform",
      image: "https://picsum.photos/seed/learnhub/800/600",
      link: "/portfolio/learnhub"
    },
    {
      title: "FoodieX",
      category: "Food Delivery App",
      image: "https://picsum.photos/seed/foodiex/800/600",
      link: "/portfolio/foodiex"
    },
    {
      title: "DreamHome",
      category: "Real Estate Website",
      image: "https://picsum.photos/seed/dreamhome/800/600",
      link: "/portfolio/dreamhome"
    }
  ];

  return (
    <div className="flex flex-col w-full text-white">
      
      {/* HERO SECTION */}
      <section className="relative pt-24 pb-20 overflow-hidden lg:pt-32 lg:pb-32 flex flex-col items-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="container relative z-10 px-4 mx-auto max-w-7xl flex flex-col items-center text-center mt-12 animate-[fadeInUp_1s_ease-out]">
          <div className="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-[0.2em] mb-6 inline-flex items-center gap-2">
             Innovate • Develop • Deliver
          </div>
          <h1 className="heading-1 mb-6 text-gradient">
             Engineering Excellence <br className="hidden md:block"/>For The <span className="text-blue-600 italic">Digital Frontier</span>
          </h1>
          <p className="max-w-2xl text-slate-400 text-lg leading-relaxed mb-10 mx-auto">
             BKP Developers crafts high-performance software solutions, from enterprise systems to bespoke mobile experiences, ensuring your vision scales beyond limits.
          </p>
          
          <div className="flex items-center gap-4 justify-center">
            <Link href="/portfolio" className="px-8 py-4 bg-white text-slate-950 font-bold rounded-xl hover:bg-slate-100 transition-all shadow-lg">
              View Portfolio
            </Link>
            <Link href="/services" className="px-8 py-4 bg-slate-900 border border-white/10 text-white font-bold rounded-xl hover:bg-slate-800 transition-all">
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="relative z-20 mb-20 container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 glass-dark rounded-2xl p-8">
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-16 h-16 bg-blue-600/20 rounded-full flex items-center justify-center mb-2">
              <Users className="w-8 h-8 text-blue-500" />
            </div>
            <h3 className="heading-2 text-white">100+</h3>
            <p className="text-slate-400 font-medium">Happy Clients</p>
          </div>
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-16 h-16 bg-blue-600/20 rounded-full flex items-center justify-center mb-2">
              <Briefcase className="w-8 h-8 text-blue-500" />
            </div>
            <h3 className="heading-2 text-white">250+</h3>
            <p className="text-slate-400 font-medium">Projects Completed</p>
          </div>
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-16 h-16 bg-blue-600/20 rounded-full flex items-center justify-center mb-2">
              <Award className="w-8 h-8 text-blue-500" />
            </div>
            <h3 className="heading-2 text-white">4+</h3>
            <p className="text-slate-400 font-medium">Years Experience</p>
          </div>
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-16 h-16 bg-blue-600/20 rounded-full flex items-center justify-center mb-2">
              <Star className="w-8 h-8 text-blue-500" />
            </div>
            <h3 className="heading-2 text-white">99%</h3>
            <p className="text-slate-400 font-medium">Client Satisfaction</p>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-20 bg-slate-900/50">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="flex flex-col items-center text-center mb-16">
            <span className="text-blue-500 font-bold tracking-wider uppercase text-sm mb-3">Our Services</span>
            <h2 className="heading-2 text-white mb-6">Complete Digital Solutions</h2>
            <p className="text-slate-400 max-w-2xl text-lg">We provide end-to-end IT services to help your business grow, scale and succeed in the digital world.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="group bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-xl hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-2">
                <div className="w-14 h-14 bg-blue-600/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <div className="text-blue-500">
                    {service.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{service.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-6">{service.description}</p>
                <Link href={service.link} className="inline-flex items-center text-blue-400 font-medium hover:text-blue-300 transition-colors group-hover:translate-x-2 duration-300">
                  Read More <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW SECTION */}
      <section className="py-20 relative border-t border-white/5">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              <span className="text-blue-500 font-bold tracking-wider uppercase text-sm mb-3 block">About Us</span>
              <h2 className="heading-2 text-white mb-6">Building The Future With Technology</h2>
              <p className="text-slate-400 mb-6 text-lg leading-relaxed">
                BKP Developers is a leading software development company delivering innovative, reliable and high-quality digital solutions. We transform ideas into powerful digital products.
              </p>
              <ul className="flex flex-col gap-4 mb-10">
                {['Dedicated & Experienced Team', 'On-Time Delivery', 'Quality & Performance Focused'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-blue-500 shrink-0" />
                    <span className="text-slate-300 font-medium text-lg">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/about" className="btn-outline">
                Learn More About Us <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
            <div className="w-full lg:w-1/2">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] group border border-white/10">
                <Image 
                  src="https://picsum.photos/seed/office/1000/800" 
                  alt="BKP Developers Team"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/50 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="glass-dark p-6 rounded-xl text-white border border-white/20">
                    <h4 className="font-heading font-bold text-2xl mb-2">Innovate. Develop. Deliver.</h4>
                    <p className="text-slate-300">Your trusted digital transformation partner.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="py-20 bg-slate-900/50">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="text-blue-500 font-bold tracking-wider uppercase text-sm mb-3 block">Our Work</span>
              <h2 className="heading-2 text-white">Featured Projects</h2>
            </div>
            <Link href="/portfolio" className="inline-flex items-center text-slate-300 font-medium hover:text-white transition-colors">
              View All Projects <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="group bg-white/5 rounded-2xl overflow-hidden shadow-sm hover:border-blue-500/50 transition-all duration-300 border border-white/10 backdrop-blur-xl">
                <div className="relative h-64 overflow-hidden">
                  <Image 
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                    <span className="bg-white/10 border border-white/20 text-white font-medium px-6 py-2 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      View Details
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <span className="text-sm text-blue-400 font-medium mb-2 block">{project.category}</span>
                  <h3 className="heading-3 text-white mb-4">{project.title}</h3>
                  <Link href={project.link} className="inline-flex items-center text-slate-400 font-medium hover:text-blue-400 transition-colors">
                    View Project <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 relative overflow-hidden border-t border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="container relative z-10 px-4 mx-auto max-w-4xl text-center">
          <div className="w-20 h-20 bg-blue-600/20 rounded-2xl rotate-12 flex items-center justify-center mx-auto mb-8 shadow-lg shadow-blue-500/20 border border-blue-500/30">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-800 rounded-2xl -rotate-12 flex items-center justify-center border-2 border-white/20">
              <ArrowRight className="w-10 h-10 text-white" />
            </div>
          </div>
          <h2 className="heading-2 text-white mb-6">Have A Project In Mind?</h2>
          <p className="text-slate-400 text-xl mb-10">Let&apos;s discuss your idea and turn it into a successful digital solution.</p>
          <Link href="/contact" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full text-lg font-bold transition-all shadow-lg shadow-blue-500/25 active:scale-95 inline-flex items-center">
            Get In Touch <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>

    </div>
  );
}
