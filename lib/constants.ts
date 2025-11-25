import { DesignerQuote, ImageFormat, AspectRatio } from '@/types';

export const DESIGNER_QUOTES: DesignerQuote[] = [
  {
    quote: "Fashion is architecture: it is a matter of proportions.",
    author: "Coco Chanel"
  },
  {
    quote: "Elegance is not standing out, but being remembered.",
    author: "Giorgio Armani"
  },
  {
    quote: "Fashion is about dreaming and making other people dream.",
    author: "Donatella Versace"
  },
  {
    quote: "Style is a way to say who you are without having to speak.",
    author: "Rachel Zoe"
  },
  {
    quote: "Fashion is the armor to survive the reality of everyday life.",
    author: "Bill Cunningham"
  },
  {
    quote: "Dress shabbily and they remember the dress; dress impeccably and they remember the woman.",
    author: "Coco Chanel"
  },
  {
    quote: "Fashion is about something that comes from within you.",
    author: "Ralph Lauren"
  },
  {
    quote: "The difference between style and fashion is quality.",
    author: "Giorgio Armani"
  },
  {
    quote: "More is more, and less is a bore.",
    author: "Iris Apfel"
  },
  {
    quote: "Creativity comes from a conflict of ideas.",
    author: "Donatella Versace"
  }
];

export const IMAGE_FORMATS: { value: ImageFormat; label: string }[] = [
  { value: 'PNG', label: 'PNG' },
  { value: 'JPEG', label: 'JPEG' },
  { value: 'WEBP', label: 'WEBP' }
];

export const ASPECT_RATIOS: { value: AspectRatio; label: string }[] = [
  { value: '1:1', label: '1:1 (Square)' },
  { value: '4:3', label: '4:3 (Landscape)' },
  { value: '3:4', label: '3:4 (Portrait)' },
  { value: '16:9', label: '16:9 (Wide)' },
  { value: '9:16', label: '9:16 (Story)' }
];

export const MAX_FILE_SIZE = 15 * 1024 * 1024; // 10MB in bytes

export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
