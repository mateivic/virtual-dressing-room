'use client';

import { useEffect, useState } from 'react';
import { DESIGNER_QUOTES } from '@/lib/constants';
import { getRandomQuote } from '@/lib/utils';
import { DesignerQuote } from '@/types';

export default function LoadingAnimation() {
  const [quote, setQuote] = useState<DesignerQuote>(getRandomQuote(DESIGNER_QUOTES));

  useEffect(() => {
    // Change quote every 5 seconds
    const interval = setInterval(() => {
      setQuote(getRandomQuote(DESIGNER_QUOTES));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-white bg-opacity-95 flex items-center justify-center z-50">
      <div className="max-w-2xl mx-auto px-6 text-center">
        {/* Elegant loading spinner */}
        <div className="relative w-24 h-24 mx-auto mb-8">
          <div className="absolute inset-0 border-4 border-neutral-200 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-neutral-900 rounded-full border-t-transparent animate-spin"></div>
        </div>

        {/* Loading text */}
        <h2 className="text-2xl font-light text-neutral-900 mb-8">
          Creating Your Look
        </h2>

        {/* Designer quote with fade animation */}
        <div className="animate-pulse">
          <blockquote className="text-lg font-light text-neutral-700 italic mb-3">
            "{quote.quote}"
          </blockquote>
          <cite className="text-sm text-neutral-500 not-italic">
            — {quote.author}
          </cite>
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 mt-8">
          <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>
    </div>
  );
}
