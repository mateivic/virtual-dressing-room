import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from "@google/genai";
import { GenerateRequest, GenerateResponse } from '@/types';

// Initialize Gemini AI
const genAI = new GoogleGenAI({apiKey: process.env.GOOGLE_GEMINI_API_KEY});

/**
 * Helper function to convert aspect ratio string to dimensions
 */
function getImageDimensions(aspectRatio: string): { width: number; height: number } {
  const ratioMap: Record<string, { width: number; height: number }> = {
    '1:1': { width: 1024, height: 1024 },
    '4:3': { width: 1024, height: 768 },
    '3:4': { width: 768, height: 1024 },
    '16:9': { width: 1024, height: 576 },
    '9:16': { width: 576, height: 1024 },
  };

  return ratioMap[aspectRatio] || { width: 1024, height: 1024 };
}

/**
 * Helper function to detect clothing type from image
 * This can be enhanced with actual AI detection in the future
 */
async function detectClothingType(clothingImageBase64: string): Promise<string> {
  try {
    const prompt = `Analyze this image and identify the type of clothing item shown.
    Respond with ONLY ONE of these categories: t-shirt, shirt, complete outfit, sunglasses,dress, skirt, pants, jacket, coat, sweater, bag, scarf, shoes, accessories, or other.
    Be specific and concise.`;

    const contents = [
      {
        inlineData: {
          mimeType: "image/jpeg",
          data: clothingImageBase64,
        },
      },
      { text: prompt },
    ];

    const result = await genAI.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents
    });

    const response = await result.text;
    console.log(response);
    const clothingType = response?.trim().toLowerCase() || '';
    if (!clothingType) {
      throw new Error('Failed to detect clothing type');
    }

    return clothingType;
  } catch (error) {
    console.error('Error detecting clothing type:', error);
    return 'clothing item';
  }
}

/**
 * Generate virtual try-on image using Gemini AI
 */
async function generateVirtualTryOn(
  modelImageBase64: string,
  clothingImageBase64: string,
  clothingType: string,
  dimensions: { width: number; height: number }
): Promise<string> {
  try {

    const prompt = `You are an expert fashion AI assistant. Create a photorealistic image of the person from the first image wearing the ${clothingType} from the second image.

Requirements:
- Maintain the person's pose, body shape, and facial features exactly as shown in the first image
- Accurately place and fit the ${clothingType} on the person's body
- Ensure the clothing follows natural body contours and physics
- Preserve the clothing's style, color, pattern, and texture from the second image
- Keep realistic lighting, shadows, and fabric wrinkles
- The result should look natural and professionally edited
- DO NOT change the environment around person if have any
- Output dimensions: ${dimensions.width}x${dimensions.height}
- When ratio is inapllicable to the picture, rather zoom in and cut the picture at the ratio than generating missed part of the picture
- Return only the image without any text

Generate a single, cohesive image showing the person wearing the clothing item.`;


    const result = await genAI.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: [
      {role: 'user',
        parts: [
        {text: prompt},
          {inlineData: {
            data: modelImageBase64,
            mimeType: 'image/jpeg',
          }},
          {inlineData: {
            data: clothingImageBase64,
            mimeType: 'image/jpeg',
          }},
        ]
      }
    ],
    });
    console.log(result.candidates?.[0].content?.parts);
    let generatedImage = result.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    generatedImage = generatedImage || result.candidates?.[0]?.content?.parts?.[1]?.inlineData?.data;
    if (!generatedImage) {
      throw new Error('Failed to find the virtual try-on');
    }
    return generatedImage; // Return base64 string

  } catch (error) {
    console.error('Error generating virtual try-on:', error);
    throw error;
  }
}

/**
 * POST endpoint for generating virtual try-on images
 * Optimized structure for future bulk generation feature
 */
export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json();

    const { modelImage, clothingImage, options, clothingType: providedClothingType } = body;

    // Validate input
    if (!modelImage || !clothingImage) {
      return NextResponse.json(
        { success: false, error: 'Both model image and clothing image are required' },
        { status: 400 }
      );
    }

    if (!options || !options.format || !options.aspectRatio) {
      return NextResponse.json(
        { success: false, error: 'Generation options (format and aspect ratio) are required' },
        { status: 400 }
      );
    }

    // Get image dimensions based on aspect ratio
    const dimensions = getImageDimensions(options.aspectRatio);

    // Detect or use provided clothing type
    const clothingType = providedClothingType || await detectClothingType(clothingImage);

    // Generate the virtual try-on image
    const generatedImageBase64 = await generateVirtualTryOn(
      modelImage,
      clothingImage,
      clothingType,
      dimensions
    );

    const response: GenerateResponse = {
      success: true,
      imageData: generatedImageBase64,
    };

    return NextResponse.json(response);

  } catch (error) {
    console.error('Error in generate API:', error);

    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';

    const response: GenerateResponse = {
      success: false,
      error: errorMessage,
    };

    return NextResponse.json(response, { status: 500 });
  }
}

/**
 * Future: POST endpoint for bulk generation
 * This structure allows easy extension for bulk operations
 */
export async function PUT(request: NextRequest) {
  return NextResponse.json(
    { success: false, error: 'Bulk generation feature coming soon' },
    { status: 501 }
  );
}
