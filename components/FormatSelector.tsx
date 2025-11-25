'use client';

import { ImageFormat } from '@/types';
import { IMAGE_FORMATS } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface FormatSelectorProps {
  selected: ImageFormat;
  onChange: (format: ImageFormat) => void;
}

export default function FormatSelector({ selected, onChange }: FormatSelectorProps) {
  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-neutral-700 mb-2">
        Output Format
      </label>
      <div className="flex gap-2">
        {IMAGE_FORMATS.map((format) => (
          <button
            key={format.value}
            onClick={() => onChange(format.value)}
            className={cn(
              'flex-1 px-4 py-2 text-sm font-medium rounded-md transition-all duration-200',
              selected === format.value
                ? 'bg-neutral-900 text-white'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            )}
          >
            {format.label}
          </button>
        ))}
      </div>
    </div>
  );
}
