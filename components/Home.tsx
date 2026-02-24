import React from 'react';
import { HeroSection } from './HeroSection';
import { NewsGrid } from './NewsGrid';

export const Home: React.FC = () => {
  return (
    <div className="space-y-16 animate-fade-in">
      <HeroSection />
      
      <section>
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-rose-200">
          <h2 className="text-3xl font-serif text-rose-900 italic">
            Laatste Nieuws
          </h2>
          <span className="text-sm font-medium text-rose-600 uppercase tracking-widest hidden sm:block">
            Verhalen uit het hart
          </span>
        </div>
        <NewsGrid />
      </section>
    </div>
  );
};