import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle, Target, Eye, Lightbulb, Shield, Users, ArrowRight, TrendingUp } from 'lucide-react';

export default function About() {
  const team = [
    { name: 'Rohit Sharma', role: 'CEO & Founder', image: 'https://picsum.photos/seed/rohit/400/400' },
    { name: 'Priya Verma', role: 'Project Manager', image: 'https://picsum.photos/seed/priya/400/400' },
    { name: 'Amit Patel', role: 'Tech Lead', image: 'https://picsum.photos/seed/amit/400/400' },
    { name: 'Sneha Kapoor', role: 'UI/UX Designer', image: 'https://picsum.photos/seed/sneha/400/400' },
    { name: 'Vikas Singh', role: 'Backend Developer', image: 'https://picsum.photos/seed/vikas/400/400' },
    { name: 'Neha Tiwari', role: 'QA Engineer', image: 'https://picsum.photos/seed/neha/400/400' },
  ];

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
            <span className="text-blue-500">About Us</span>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full glass">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
            <span className="text-sm font-medium text-blue-100 uppercase tracking-wider">About BKP Developers</span>
          </div>
          <h1 className="heading-1 text-white mb-6">Building The Future <br/><span className="text-blue-500">With Technology</span></h1>
          <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
            BKP Developers is a leading software development company delivering innovative, reliable and high-quality digital solutions. We transform ideas into powerful digital products that drive growth and success.
          </p>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="py-20 bg-white/5">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              <span className="text-blue-500 font-bold tracking-wider uppercase text-sm mb-3 block">Who We Are</span>
              <h2 className="heading-2 text-white mb-6">Your Trusted Digital Transformation Partner</h2>
              <p className="text-slate-400 mb-6 text-lg leading-relaxed">
                We are a team of passionate developers, designers, and problem solvers who believe in the power of technology to transform businesses and create meaningful experiences. Our goal is to deliver solutions that are not only functional but also impactful, scalable, and future-ready.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mt-10">
                <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/10 flex flex-col items-center text-center">
                  <Users className="w-8 h-8 text-blue-500 mb-3" />
                  <h4 className="heading-3 text-white">100+</h4>
                  <p className="text-slate-500 font-medium text-sm">Happy Clients</p>
                </div>
                <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/10 flex flex-col items-center text-center">
                  <TrendingUp className="w-8 h-8 text-blue-500 mb-3" />
                  <h4 className="heading-3 text-white">250+</h4>
                  <p className="text-slate-500 font-medium text-sm">Projects Completed</p>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                <Image 
                  src="https://picsum.photos/seed/about-office/1000/800" 
                  alt="Our Office"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-20 bg-slate-900/50">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-blue-500 font-bold tracking-wider uppercase text-sm mb-3 block">Our Mission & Vision</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/5 p-10 rounded-3xl shadow-sm border border-white/10 flex flex-col lg:flex-row gap-8 items-start hover:shadow-lg transition-shadow duration-300">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-secondary/30">
                <Target className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="heading-3 text-white mb-4 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-blue-600 after:rounded-full">Our Mission</h3>
                <p className="text-slate-400 leading-relaxed mt-6">
                  Our mission is to empower businesses with innovative digital solutions that drive growth, enhance efficiency, and create exceptional user experiences.
                </p>
              </div>
            </div>
            
            <div className="bg-white/5 p-10 rounded-3xl shadow-sm border border-white/10 flex flex-col lg:flex-row gap-8 items-start hover:shadow-lg transition-shadow duration-300">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-secondary/30">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="heading-3 text-white mb-4 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-blue-600 after:rounded-full">Our Vision</h3>
                <p className="text-slate-400 leading-relaxed mt-6">
                  Our vision is to be a global leader in digital transformation, recognized for delivering excellence, fostering innovation, and building long-term partnerships.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-20 bg-white/5">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-blue-500 font-bold tracking-wider uppercase text-sm mb-3 block">Our Core Values</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Lightbulb className="w-8 h-8 text-blue-500" />, title: 'Innovation', desc: 'We embrace new ideas and technologies to deliver creative solutions.' },
              { icon: <Shield className="w-8 h-8 text-blue-500" />, title: 'Integrity', desc: 'We believe in transparency, honesty, and ethical practices.' },
              { icon: <Users className="w-8 h-8 text-blue-500" />, title: 'Collaboration', desc: 'We work closely with our clients and each other for shared success.' },
              { icon: <TrendingUp className="w-8 h-8 text-blue-500" />, title: 'Growth', desc: 'We are committed to continuous learning and growing together.' }
            ].map((value, i) => (
              <div key={i} className="flex flex-col items-center text-center p-8 rounded-2xl border border-white/10 hover:border-secondary/30 hover:bg-slate-900/50 transition-all duration-300 group">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h4 className="font-heading font-bold text-xl text-white mb-3">{value.title}</h4>
                <p className="text-slate-500">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-20 bg-slate-900/50">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-blue-500 font-bold tracking-wider uppercase text-sm mb-3 block">Meet Our Team</span>
            <h2 className="heading-2 text-white">Dedicated & Experienced Professionals</h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-6 gap-6">
            {team.map((member, i) => (
              <div key={i} className="flex flex-col items-center group">
                <div className="relative w-32 h-32 mb-4 rounded-full overflow-hidden border-4 border-white shadow-lg group-hover:border-secondary transition-colors duration-300">
                  <Image src={member.image} alt={member.name} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300" referrerPolicy="no-referrer" />
                </div>
                <h4 className="font-heading font-bold text-lg text-white text-center">{member.name}</h4>
                <p className="text-sm text-blue-500 font-medium mb-3 text-center">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-transparent">
        <div className="container px-4 mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl rotate-12 flex items-center justify-center shrink-0 hidden sm:flex">
              <ArrowRight className="w-8 h-8 text-white -rotate-12" />
            </div>
            <div>
              <h2 className="heading-3 text-white mb-2">Let's Build Something Amazing Together</h2>
              <p className="text-gray-400">Have a project in mind? Let's discuss how we can help you achieve your goals.</p>
            </div>
          </div>
          <Link href="/contact" className="btn-primary whitespace-nowrap">
            Get In Touch <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>

    </div>
  );
}
