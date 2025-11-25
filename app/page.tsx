'use client';

import { useState } from 'react';
import ImageUpload from '@/components/ImageUpload';
import FormatSelector from '@/components/FormatSelector';
import AspectRatioSelector from '@/components/AspectRatioSelector';
import LoadingAnimation from '@/components/LoadingAnimation';
import ResultDisplay from '@/components/ResultDisplay';
import { ImageFormat, AspectRatio, GenerateRequest, GenerateResponse } from '@/types';
import { fileToBase64 } from '@/lib/utils';

export default function Home() {
  const [modelFile, setModelFile] = useState<File | null>(null);
  const [clothingFile, setClothingFile] = useState<File | null>(null);
  const [modelPreview, setModelPreview] = useState<string>('');
  const [clothingPreview, setClothingPreview] = useState<string>('');
  const [selectedFormat, setSelectedFormat] = useState<ImageFormat>('PNG');
  const [selectedRatio, setSelectedRatio] = useState<AspectRatio>('1:1');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleModelChange = (file: File | null) => {
    setModelFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setModelPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setModelPreview('');
    }
    setError(null);
  };

  const handleClothingChange = (file: File | null) => {
    setClothingFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setClothingPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setClothingPreview('');
    }
    setError(null);
  };

  const handleGenerate = async () => {
    if (!modelFile || !clothingFile) {
      setError('Please upload both model and clothing images');
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      // Convert files to base64
      const modelBase64 = await fileToBase64(modelFile);
      const clothingBase64 = await fileToBase64(clothingFile);

      // Prepare request
      const request: GenerateRequest = {
        modelImage: modelBase64,
        clothingImage: clothingBase64,
        options: {
          format: selectedFormat,
          aspectRatio: selectedRatio,
        },
      };

      // Call API
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      const data: GenerateResponse = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Failed to generate image');
      }

      if (data.imageData) {
        setGeneratedImage(data.imageData);
      }
    } catch (err) {
      console.error('Error generating image:', err);
      setError(err instanceof Error ? err.message : 'An error occurred while generating the image');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setModelFile(null);
    setClothingFile(null);
    setModelPreview('');
    setClothingPreview('');
    setGeneratedImage(null);
    setError(null);
  };

  const canGenerate = modelFile && clothingFile && !isLoading;

  if (generatedImage) {
    return (
      <main className="min-h-screen bg-neutral-50 py-12 px-4">
        <ResultDisplay
          imageData={generatedImage}
          format={selectedFormat}
          onReset={handleReset}
        />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-neutral-50 py-12 px-4">
      {isLoading && <LoadingAnimation />}

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-light text-neutral-900 mb-4">
            Virtual Dressing Room
          </h1>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Upload your photo and a clothing item to see how it looks on you.
            Our AI creates a realistic preview instantly.
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-sm border border-neutral-200 p-8">
          {/* Image Uploads */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <ImageUpload
              label="Upload Your Photo"
              onChange={handleModelChange}
              preview={modelPreview}
            />
            <ImageUpload
              label="Upload Clothing Item"
              onChange={handleClothingChange}
              preview={clothingPreview}
            />
          </div>

          {/* Divider */}
          <div className="border-t border-neutral-200 my-8"></div>

          {/* Options */}
          <div className="space-y-6 mb-8">
            <h3 className="text-lg font-medium text-neutral-900">
              Output Settings
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              <FormatSelector
                selected={selectedFormat}
                onChange={setSelectedFormat}
              />
              <AspectRatioSelector
                selected={selectedRatio}
                onChange={setSelectedRatio}
              />
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          {/* Generate Button */}
          <div className="flex justify-center">
            <button
              onClick={handleGenerate}
              disabled={!canGenerate}
              className={`px-8 py-4 rounded-md font-medium text-lg transition-all duration-200 ${
                canGenerate
                  ? 'bg-neutral-900 text-white hover:bg-neutral-800 shadow-md hover:shadow-lg'
                  : 'bg-neutral-300 text-neutral-500 cursor-not-allowed'
              }`}
            >
              {isLoading ? 'Generating...' : 'Generate Virtual Try-On'}
            </button>
          </div>

          {/* Info Text */}
          <p className="text-center text-sm text-neutral-500 mt-6">
            The generation process may take 10-30 seconds depending on image complexity.
          </p>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-sm text-neutral-500">
          <p>
            Powered by AI • Your images are processed securely and not stored
          </p>
        </div>
      </div>
    </main>
  );
}
