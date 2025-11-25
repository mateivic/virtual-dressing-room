'use client';

import { AspectRatio } from '@/types';
import { ASPECT_RATIOS } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface AspectRatioSelectorProps {
  selected: AspectRatio;
  onChange: (ratio: AspectRatio) => void;
}

export default function AspectRatioSelector({ selected, onChange }: AspectRatioSelectorProps) {
  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-neutral-700 mb-2">
        Aspect Ratio
      </label>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
        {ASPECT_RATIOS.map((ratio) => (
          <button
            key={ratio.value}
            onClick={() => onChange(ratio.value)}
            className={cn(
              'px-4 py-2 text-sm font-medium rounded-md transition-all duration-200',
              selected === ratio.value
                ? 'bg-neutral-900 text-white'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            )}
          >
            {ratio.label}
          </button>
        ))}
      </div>
    </div>
  );
}
