import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Calendar, User, Tag, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  // Placeholder data for single blog post
  const title = slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  return (
    <div className="flex flex-col w-full">
      <section className="relative py-24 bg-transparent overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>
        </div>
        <div className="container relative z-10 px-4 mx-auto max-w-4xl">
          <div className="flex items-center gap-2 mb-6 text-sm font-medium text-gray-400">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>&gt;</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
            <span>&gt;</span>
            <span className="text-blue-500">{title}</span>
          </div>
          
          <div className="mb-6 flex items-center gap-4">
            <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">Technology</span>
          </div>
          
          <h1 className="heading-1 text-white mb-8">{title}</h1>
          
          <div className="flex items-center gap-6 text-sm text-gray-400 border-t border-white/10 pt-6">
            <span className="flex items-center gap-2"><User className="w-4 h-4" /> Amit Patel</span>
            <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> May 20, 2024</span>
            <span className="flex items-center gap-2">5 min read</span>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white/5">
        <div className="container px-4 mx-auto max-w-4xl">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden mb-12 shadow-xl">
            <Image src="https://picsum.photos/seed/singleblog/1200/600" alt={title} fill className="object-cover" referrerPolicy="no-referrer" />
          </div>

          <div className="prose prose-lg max-w-none text-slate-300">
            <p className="lead text-xl text-slate-400 mb-8 font-medium">
              The digital landscape is evolving rapidly. To stay competitive, businesses must adapt to new technologies and trends. Here is a comprehensive guide to what you need to know.
            </p>
            
            <h2 className="heading-3 text-white mt-12 mb-4">1. The Rise of Artificial Intelligence</h2>
            <p className="mb-6">
              Artificial Intelligence (AI) is no longer a futuristic concept; it's a present reality transforming how businesses operate. From chatbots providing 20/7 customer support to complex algorithms predicting market trends, AI is integrated into almost every aspect of digital strategy.
            </p>

            <h2 className="heading-3 text-white mt-12 mb-4">2. Mobile-First Optimization</h2>
            <p className="mb-6">
              With the majority of internet traffic now coming from mobile devices, a mobile-first approach is essential. This means designing websites and applications primarily for mobile screens and then scaling up for desktops.
            </p>

            <blockquote className="border-l-4 border-secondary pl-6 my-8 italic text-xl text-slate-200 bg-slate-900/50 p-6 rounded-r-xl">
              "Innovation distinguishes between a leader and a follower. Adapting to new web technologies is crucial for business survival in the digital age."
            </blockquote>

            <h2 className="heading-3 text-white mt-12 mb-4">3. Enhanced Cybersecurity Measures</h2>
            <p className="mb-6">
              As digital footprints expand, so do security risks. Implementing robust cybersecurity protocols, such as end-to-end encryption and zero-trust architectures, is non-negotiable for protecting sensitive user data.
            </p>

            <h2 className="heading-3 text-white mt-12 mb-4">Conclusion</h2>
            <p className="mb-6">
              Staying ahead of the curve requires continuous learning and adaptation. By embracing these trends, businesses can ensure they remain relevant, secure, and capable of providing exceptional user experiences.
            </p>
          </div>

          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Tag className="w-5 h-5 text-gray-400" />
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-slate-100 text-slate-400 rounded-full text-sm">Web Dev</span>
                <span className="px-3 py-1 bg-slate-100 text-slate-400 rounded-full text-sm">Trends</span>
                <span className="px-3 py-1 bg-slate-100 text-slate-400 rounded-full text-sm">2024</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-slate-500 font-medium text-sm flex items-center gap-2"><Share2 className="w-4 h-4"/> Share:</span>
              <a href="#" className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-sky-50 text-sky-500 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center hover:bg-blue-700 hover:text-white transition-colors"><Linkedin className="w-4 h-4" /></a>
            </div>
          </div>

        </div>
      </section>

      <section className="py-16 bg-transparent">
        <div className="container px-4 mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="heading-3 text-white mb-2">Need Help Implementing These Trends?</h2>
            <p className="text-gray-400">Our team is ready to help you modernize your digital presence.</p>
          </div>
          <Link href="/contact" className="btn-primary whitespace-nowrap">
            Get In Touch <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
