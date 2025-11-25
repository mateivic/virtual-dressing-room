'use client';

import { downloadImage } from '@/lib/utils';
import { ImageFormat } from '@/types';

interface ResultDisplayProps {
  imageData: string;
  format: ImageFormat;
  onReset: () => void;
}

export default function ResultDisplay({ imageData, format, onReset }: ResultDisplayProps) {
  const handleDownload = () => {
    const timestamp = new Date().getTime();
    const filename = `virtual-dressing-room-${timestamp}`;
    downloadImage(imageData, format, filename);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-neutral-200 p-6">
        <h2 className="text-2xl font-light text-neutral-900 mb-6 text-center">
          Your Virtual Try-On
        </h2>

        <div className="mb-6">
          <img
            src={`data:image/${format.toLowerCase()};base64,${imageData}`}
            alt="Generated result"
            className="w-full h-auto rounded-lg shadow-md"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={handleDownload}
            className="px-6 py-3 bg-neutral-900 text-white rounded-md font-medium hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            Download Image
          </button>

          <button
            onClick={onReset}
            className="px-6 py-3 bg-neutral-100 text-neutral-900 rounded-md font-medium hover:bg-neutral-200 transition-colors"
          >
            Try Another
          </button>
        </div>
      </div>
    </div>
  );
}
