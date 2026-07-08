import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Check } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      desc: "Perfect for startups and small businesses.",
      price: "$299",
      period: "/ month",
      features: ["5 Page Website", "Mobile Responsive", "Basic SEO", "Contact Form", "1 Month Support"],
      button: "Get Started",
      highlight: false
    },
    {
      name: "Growth",
      desc: "Ideal for growing businesses and professional websites.",
      price: "$599",
      period: "/ month",
      features: ["Up to 15 Pages", "CMS Integration", "Advanced SEO", "Speed Optimization", "3 Months Support"],
      button: "Get Started",
      highlight: false
    },
    {
      name: "Business",
      desc: "Great for established businesses seeking more features.",
      price: "$999",
      period: "/ month",
      features: ["Up to 30 Pages", "Custom Design", "Advanced SEO & Analytics", "E-commerce Integration", "6 Months Support"],
      button: "Get Started",
      highlight: true
    },
    {
      name: "Enterprise",
      desc: "Custom solutions for large businesses and enterprises.",
      price: "Custom",
      period: "",
      features: ["Unlimited Pages", "Custom Functionality", "Priority Support", "Dedicated Team", "SLA & Maintenance"],
      button: "Contact Us",
      highlight: false
    }
  ];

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
            <span className="text-blue-500">Pricing</span>
          </div>
          <h1 className="heading-1 text-white mb-6">Transparent Pricing, <br/><span className="text-blue-500">Exceptional Value</span></h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            We offer flexible pricing plans designed to fit businesses of all sizes. Choose the perfect plan or request a custom quote.
          </p>
        </div>
      </section>

      <section className="py-24 bg-slate-900/50">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-blue-500 font-bold tracking-wider uppercase text-sm mb-3 block">Our Pricing</span>
            <h2 className="heading-2 text-white">Choose The Plan That's Right For You</h2>
            <p className="text-slate-400 mt-4">No hidden fees. No surprises. Just honest pricing.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, i) => (
              <div key={i} className={`relative flex flex-col p-8 rounded-3xl border transition-all duration-300 ${plan.highlight ? 'bg-transparent text-white border-primary shadow-2xl scale-105 z-10' : 'bg-white/5 text-white border-white/10 shadow-sm hover:shadow-xl'}`}>
                {plan.highlight && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                
                <h3 className={`font-heading font-bold text-2xl mb-2 ${plan.highlight ? 'text-white' : 'text-white'}`}>{plan.name}</h3>
                <p className={`text-sm mb-6 h-10 ${plan.highlight ? 'text-gray-300' : 'text-slate-500'}`}>{plan.desc}</p>
                
                <div className="mb-8 border-b pb-8 border-opacity-20 border-gray-300">
                  <span className="text-4xl font-bold font-heading">{plan.price}</span>
                  <span className={`text-sm ml-1 ${plan.highlight ? 'text-gray-300' : 'text-slate-500'}`}>{plan.period}</span>
                </div>

                <ul className="flex flex-col gap-4 mb-8 grow">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className={`w-5 h-5 shrink-0 ${plan.highlight ? 'text-blue-500' : 'text-blue-500'}`} />
                      <span className="text-sm">{feat}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-3 rounded-xl font-medium transition-colors ${plan.highlight ? 'bg-blue-600 text-white hover:bg-blue-600' : 'bg-blue-50 text-blue-500 hover:bg-blue-600 hover:text-white'}`}>
                  {plan.button}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-transparent">
        <div className="container px-4 mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="heading-3 text-white mb-2">Have a Custom Requirement?</h2>
            <p className="text-gray-400">Let's discuss your project and get a customized solution.</p>
          </div>
          <Link href="/contact" className="btn-primary whitespace-nowrap">
            Get a Free Quote <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
