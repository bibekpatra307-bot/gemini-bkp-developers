import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle, ShoppingCart, ShoppingBag, CreditCard, Shield, Truck, BarChart } from 'lucide-react';

export default function EcommerceSolutions() {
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
            <span className="text-blue-500">E-Commerce Solutions</span>
          </div>
          
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full glass">
                <ShoppingCart className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-blue-100 uppercase tracking-wider">E-Commerce Solutions</span>
              </div>
              <h1 className="heading-1 text-white mb-6">E-Commerce Solutions <br/><span className="text-blue-500">That Drive More Sales</span></h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                We build powerful, scalable and secure e-commerce stores that deliver seamless shopping experiences and grow your online business.
              </p>
              <ul className="flex flex-col gap-3 mb-10">
                {['High Performance', 'Secure & Reliable', 'Conversion Focused'].map((item, i) => (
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
                    src="https://picsum.photos/seed/ecommerce/1000/800" 
                    alt="E-commerce Solutions"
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
            <h2 className="heading-2 text-white">E-Commerce Solutions We Offer</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <ShoppingBag className="w-8 h-8 text-blue-500" />, title: 'Custom E-Commerce', desc: 'Tailor-made stores to match your business goals.' },
              { icon: <CreditCard className="w-8 h-8 text-blue-500" />, title: 'Payment Gateway', desc: 'Secure integration with multiple payment gateways.' },
              { icon: <Truck className="w-8 h-8 text-blue-500" />, title: 'Inventory Management', desc: 'Sync inventory across multiple sales channels.' },
              { icon: <Shield className="w-8 h-8 text-blue-500" />, title: 'Security & Compliance', desc: 'Data protection and PCI compliant solutions.' },
              { icon: <ShoppingCart className="w-8 h-8 text-blue-500" />, title: 'Marketplace Development', desc: 'Multi-vendor marketplace solutions like Amazon.' },
              { icon: <BarChart className="w-8 h-8 text-blue-500" />, title: 'Analytics & Reporting', desc: 'Track sales, traffic, and user behavior.' }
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
            <p className="text-gray-400">Let's build a high-performing e-commerce store that grows your business.</p>
          </div>
          <Link href="/contact" className="btn-primary whitespace-nowrap">
            Get In Touch <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
