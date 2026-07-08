import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Search, Calendar, User } from 'lucide-react';

export default function Blog() {
  const posts = [
    {
      title: "Top 10 Web Development Trends to Watch in 2024",
      category: "Web Development",
      date: "May 20, 2024",
      author: "Amit Patel",
      image: "https://picsum.photos/seed/blog1/800/500",
      slug: "top-10-web-development-trends-2024"
    },
    {
      title: "How Mobile Apps Can Transform Your Business",
      category: "Mobile Development",
      date: "May 15, 2024",
      author: "Priya Verma",
      image: "https://picsum.photos/seed/blog2/800/500",
      slug: "how-mobile-apps-transform-business"
    },
    {
      title: "UI/UX Design Principles That Improve User Experience",
      category: "UI/UX Design",
      date: "May 10, 2024",
      author: "Sneha Kapoor",
      image: "https://picsum.photos/seed/blog3/800/500",
      slug: "ui-ux-design-principles"
    },
    {
      title: "The Role of AI in Shaping the Future of Businesses",
      category: "AI & Technology",
      date: "May 05, 2024",
      author: "Vikas Singh",
      image: "https://picsum.photos/seed/blog4/800/500",
      slug: "role-of-ai-in-business"
    },
    {
      title: "SEO Strategies That Drive Organic Traffic in 2024",
      category: "Digital Marketing",
      date: "Apr 30, 2024",
      author: "Neha Tiwari",
      image: "https://picsum.photos/seed/blog5/800/500",
      slug: "seo-strategies-2024"
    }
  ];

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
            <span className="text-blue-500">Blog</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <h1 className="heading-1 text-white mb-6">Insights, Trends & <br/><span className="text-blue-500">Ideas for Digital Growth</span></h1>
              <p className="text-xl text-gray-300 leading-relaxed">
                Explore our latest articles on technology, development, design, marketing and business growth to stay ahead in the digital world.
              </p>
            </div>
            <div className="w-full md:w-auto relative max-w-sm">
              <input type="text" placeholder="Search articles..." className="w-full bg-white/10 border border-white/20 rounded-full py-3 pl-5 pr-12 text-white placeholder-gray-400 focus:outline-none focus:border-secondary transition-colors" />
              <Search className="w-5 h-5 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-900/50">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-12">
            
            <div className="w-full lg:w-2/3 flex flex-col gap-10">
              <h2 className="heading-3 text-white mb-2">Latest Articles</h2>
              
              {posts.map((post, i) => (
                <div key={i} className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col sm:flex-row group">
                  <div className="w-full sm:w-2/5 relative h-64 sm:h-auto overflow-hidden">
                    <Image src={post.image} alt={post.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                    <div className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">{post.category}</div>
                  </div>
                  <div className="w-full sm:w-3/5 p-8 flex flex-col">
                    <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                      <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {post.date}</span>
                      <span className="flex items-center gap-1"><User className="w-4 h-4" /> {post.author}</span>
                    </div>
                    <h3 className="heading-3 text-white text-xl mb-4 group-hover:text-blue-400 transition-colors"><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                    <p className="text-slate-400 mb-6 line-clamp-2">Discover the latest insights and best practices in {post.category.toLowerCase()} to help your business stay competitive.</p>
                    <Link href={`/blog/${post.slug}`} className="mt-auto inline-flex items-center text-blue-500 font-medium hover:text-white transition-colors">
                      Read More <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </div>
                </div>
              ))}
              
              {/* Pagination Placeholder */}
              <div className="flex justify-center mt-8">
                <div className="flex gap-2">
                  <button className="w-10 h-10 rounded-lg bg-blue-600 text-white font-medium flex items-center justify-center">1</button>
                  <button className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:bg-gray-50 font-medium flex items-center justify-center">2</button>
                  <button className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:bg-gray-50 font-medium flex items-center justify-center">3</button>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-1/3 flex flex-col gap-10">
              {/* Categories */}
              <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
                <h3 className="heading-3 text-xl text-white mb-6">Categories</h3>
                <ul className="flex flex-col gap-3">
                  {['Web Development', 'Mobile Development', 'UI/UX Design', 'AI & Technology', 'Digital Marketing', 'Business Growth'].map((cat, i) => (
                    <li key={i}>
                      <Link href="#" className="flex items-center justify-between py-2 text-slate-400 hover:text-blue-400 border-b border-gray-50 transition-colors">
                        <span>{cat}</span>
                        <span className="bg-blue-50 text-blue-500 text-xs font-bold px-2 py-1 rounded-md">{i * 3 + 5}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Newsletter */}
              <div className="bg-transparent p-8 rounded-2xl border border-white/5 text-white relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                <div className="relative z-10">
                  <h3 className="heading-3 text-xl mb-4">Subscribe to Our Newsletter</h3>
                  <p className="text-gray-400 text-sm mb-6">Get the latest insights, trends and updates straight to your inbox.</p>
                  <div className="flex flex-col gap-3">
                    <input type="email" placeholder="Enter your email" className="w-full bg-white/10 border border-white/20 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:border-secondary transition-colors text-sm" />
                    <button className="btn-primary w-full py-3">Subscribe Now</button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
