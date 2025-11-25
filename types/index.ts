export type ImageFormat = 'PNG' | 'JPEG' | 'WEBP';

export type AspectRatio = '1:1' | '4:3' | '3:4' | '16:9' | '9:16';

export interface UploadedImage {
  file: File;
  preview: string;
  type: 'model' | 'clothing';
}

export interface GenerationOptions {
  format: ImageFormat;
  aspectRatio: AspectRatio;
}

export interface GenerateRequest {
  modelImage: string; // base64
  clothingImage: string; // base64
  options: GenerationOptions;
  clothingType?: string; // Optional: detected or specified clothing type
}

export interface GenerateResponse {
  success: boolean;
  imageUrl?: string;
  imageData?: string; // base64
  error?: string;
}

export interface DesignerQuote {
  quote: string;
  author: string;
}

// For future bulk generation feature
export interface BulkGenerateRequest {
  modelImages: string[];
  clothingImages: string[];
  options: GenerationOptions;
}

// For future auth feature
export interface User {
  id: string;
  email: string;
  createdAt: Date;
}

// For future pricing feature
export interface PricingTier {
  name: string;
  price: number;
  generationsPerMonth: number;
}
