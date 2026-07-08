"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, Layout } from 'lucide-react';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All Projects');

  const categories = ['All Projects', 'Website Development', 'Mobile Apps', 'E-commerce', 'UI/UX Design', 'Software Solutions'];

  const projects = [
    {
      title: "DreamHome Real Estate",
      category: "Website Development",
      description: "Modern real estate website with advanced property search and filters.",
      image: "https://picsum.photos/seed/port1/800/600",
      link: "/portfolio/dreamhome"
    },
    {
      title: "FoodieX Delivery App",
      category: "Mobile Apps",
      description: "Food delivery app with real-time tracking, secure payments and offers.",
      image: "https://picsum.photos/seed/port2/800/600",
      link: "/portfolio/foodiex"
    },
    {
      title: "NovaCloud SaaS Platform",
      category: "Software Solutions",
      description: "SaaS landing page and dashboard for cloud management solution.",
      image: "https://picsum.photos/seed/port3/800/600",
      link: "/portfolio/novacloud"
    },
    {
      title: "FitLife Tracker App",
      category: "Mobile Apps",
      description: "Fitness tracking app with analytics, workout plans and progress reports.",
      image: "https://picsum.photos/seed/port4/800/600",
      link: "/portfolio/fitlife"
    },
    {
      title: "EduLearn Platform",
      category: "UI/UX Design",
      description: "E-learning platform UI/UX with interactive courses and student dashboard.",
      image: "https://picsum.photos/seed/port5/800/600",
      link: "/portfolio/edulearn"
    },
    {
      title: "Shopverse Store",
      category: "E-commerce",
      description: "Full-featured e-commerce store with modern UI/UX and seamless checkout.",
      image: "https://picsum.photos/seed/port6/800/600",
      link: "/portfolio/shopverse"
    }
  ];

  const filteredProjects = activeCategory === 'All Projects' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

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
            <span className="text-blue-500">Portfolio</span>
          </div>
          <h1 className="heading-1 text-white mb-6">Digital Solutions <br/><span className="text-blue-500">We're Proud Of</span></h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Explore our successful projects that showcase our expertise, creativity and commitment to delivering exceptional digital experiences.
          </p>
        </div>
      </section>

      <section className="py-24 bg-slate-900/50 min-h-screen">
        <div className="container px-4 mx-auto max-w-7xl">
          {/* Filters */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === cat ? 'bg-blue-600 text-white shadow-md' : 'bg-white/5 text-slate-400 hover:bg-gray-100 border border-white/10'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div key={index} className="group bg-white/5 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-white/10 flex flex-col h-full animate-[fadeInUp_0.5s_ease-out]">
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  <Image 
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-transparent/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Link href={project.link} className="bg-white/5 text-white font-medium px-6 py-2 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-lg">
                      View Case Study
                    </Link>
                  </div>
                </div>
                <div className="p-8 flex flex-col grow">
                  <span className="text-sm text-blue-500 font-medium mb-2 block">{project.category}</span>
                  <h3 className="heading-3 text-white mb-3 text-xl">{project.title}</h3>
                  <p className="text-slate-500 text-sm mb-6 grow">{project.description}</p>
                  <Link href={project.link} className="inline-flex items-center text-white font-medium hover:text-blue-400 transition-colors mt-auto">
                    View Case Study <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20 text-slate-500">
              No projects found in this category.
            </div>
          )}

          <div className="mt-16 text-center">
            <button className="btn-outline">Load More Projects</button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-transparent">
        <div className="container px-4 mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="heading-3 text-white mb-2">Have A Project In Mind?</h2>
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
