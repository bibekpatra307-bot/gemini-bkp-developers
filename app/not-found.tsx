"use client";

import Link from 'next/link';
import { ArrowLeft, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] bg-slate-900/50 px-4 text-center">
      <div className="relative mb-8">
        <h1 className="text-9xl font-heading font-bold text-white opacity-10 select-none">404</h1>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl font-heading font-bold text-white">Page Not Found</span>
        </div>
      </div>
      
      <p className="text-xl text-slate-400 max-w-lg mb-10">
        Oops! The page you are looking for doesn't exist. It might have been moved or deleted.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <Link href="/" className="btn-outline flex items-center justify-center bg-white/5">
          <ArrowLeft className="w-5 h-5 mr-2" /> Go Back
        </Link>
        <Link href="/" className="btn-primary flex items-center justify-center">
          <Home className="w-5 h-5 mr-2" /> Back to Home
        </Link>
      </div>
    </div>
  );
}
