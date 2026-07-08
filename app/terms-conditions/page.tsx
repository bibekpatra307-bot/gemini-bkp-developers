import Link from 'next/link';

export default function TermsConditions() {
  const currentDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="flex flex-col w-full">
      <section className="relative py-24 bg-transparent overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>
        </div>
        <div className="container relative z-10 px-4 mx-auto max-w-4xl text-center">
          <div className="flex items-center justify-center gap-2 mb-4 text-sm font-medium text-gray-400">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>&gt;</span>
            <span className="text-blue-500">Terms & Conditions</span>
          </div>
          <h1 className="heading-1 text-white mb-6">Terms & Conditions</h1>
          <p className="text-gray-400">Last Updated: {currentDate}</p>
        </div>
      </section>

      <section className="py-20 bg-slate-900/50">
        <div className="container px-4 mx-auto max-w-4xl">
          <div className="bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 shadow-sm prose prose-lg max-w-none text-slate-400">
            
            <h2 className="text-white font-heading font-bold text-2xl mt-0">1. Agreement to Terms</h2>
            <p>
              These Terms of Use constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and BKP Developers ("we," "us," or "our"), concerning your access to and use of our website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto.
            </p>

            <h2 className="text-white font-heading font-bold text-2xl mt-8">2. Intellectual Property Rights</h2>
            <p>
              Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the "Content") and the trademarks, service marks, and logos contained therein (the "Marks") are owned or controlled by us or licensed to us, and are protected by copyright and trademark laws and various other intellectual property rights and unfair competition laws.
            </p>

            <h2 className="text-white font-heading font-bold text-2xl mt-8">3. User Representations</h2>
            <p>
              By using the Site, you represent and warrant that:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>All registration information you submit will be true, accurate, current, and complete.</li>
              <li>You will maintain the accuracy of such information and promptly update such registration information as necessary.</li>
              <li>You have the legal capacity and you agree to comply with these Terms of Use.</li>
              <li>You will not access the Site through automated or non-human means, whether through a bot, script, or otherwise.</li>
              <li>You will not use the Site for any illegal or unauthorized purpose.</li>
            </ul>

            <h2 className="text-white font-heading font-bold text-2xl mt-8">4. Prohibited Activities</h2>
            <p>
              You may not access or use the Site for any purpose other than that for which we make the Site available. The Site may not be used in connection with any commercial endeavors except those that are specifically endorsed or approved by us.
            </p>

            <h2 className="text-white font-heading font-bold text-2xl mt-8">5. Modifications and Interruptions</h2>
            <p>
              We reserve the right to change, modify, or remove the contents of the Site at any time or for any reason at our sole discretion without notice. However, we have no obligation to update any information on our Site. We also reserve the right to modify or discontinue all or part of the Site without notice at any time.
            </p>

            <h2 className="text-white font-heading font-bold text-2xl mt-8">6. Governing Law</h2>
            <p>
              These Terms shall be governed by and defined following the laws of India. BKP Developers and yourself irrevocably consent that the courts of India shall have exclusive jurisdiction to resolve any dispute which may arise in connection with these terms.
            </p>

            <h2 className="text-white font-heading font-bold text-2xl mt-8">7. Contact Us</h2>
            <p>
              In order to resolve a complaint regarding the Site or to receive further information regarding use of the Site, please contact us at:
            </p>
            <div className="bg-slate-900/50 p-6 rounded-xl mt-4">
              <p className="font-medium text-white mb-1">BKP Developers</p>
              <p>Email: <a href="mailto:legal@bkpdevelopers.com" className="text-blue-500 hover:underline">legal@bkpdevelopers.com</a></p>
              <p>Phone: +91 12345 67890</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
