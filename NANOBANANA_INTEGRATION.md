# NanoBanana Integration Guide

## Current Implementation

The application is built with a complete structure for virtual try-on generation using Google's Gemini API. However, **NanoBanana's specific image generation capabilities** need to be integrated based on the actual API documentation.

## What's Already Built

✅ Complete API route structure (`app/api/generate/route.ts`)
✅ Clothing type detection using Gemini Vision
✅ Base64 image handling
✅ Request/response type definitions
✅ Error handling
✅ Optimized structure for bulk operations

## What Needs Integration

The current implementation in `app/api/generate/route.ts` includes a placeholder for the actual image generation. Here's what you need to do:

### Step 1: Verify NanoBanana API Access

Ensure you have access to Google's NanoBanana (or Imagen) API. This may require:
- Specific API endpoints
- Additional authentication
- Model-specific parameters

### Step 2: Update the Generation Function

Locate the `generateVirtualTryOn` function in `app/api/generate/route.ts` (around line 68) and replace the placeholder with the actual NanoBanana API call.

**Current placeholder:**
```typescript
throw new Error('Image generation API integration pending. Please use actual NanoBanana/Imagen API endpoint.');
```

**Expected implementation:**
```typescript
// Example structure (update based on actual NanoBanana API)
const result = await nanoBananaAPI.generateVirtualTryOn({
  modelImage: modelImageBase64,
  clothingImage: clothingImageBase64,
  clothingType: clothingType,
  width: dimensions.width,
  height: dimensions.height,
  // Add any NanoBanana-specific parameters
});

return result.imageData; // Return base64 string
```

### Step 3: Update API Configuration

If NanoBanana requires:
- Different API endpoints
- Additional headers
- Special authentication

Update the initialization at the top of the API route file.

### Step 4: Handle NanoBanana-Specific Options

If NanoBanana supports additional options (style transfer, quality settings, etc.), you can:

1. Add new properties to the `GenerationOptions` interface in `types/index.ts`
2. Add UI controls in the main page
3. Pass these options to the API

## Alternative: Use Gemini + Image Editing APIs

If NanoBanana is not available, you can combine:

1. **Gemini** for analysis and understanding
2. **Stable Diffusion** or **DALL-E** for image generation
3. **Inpainting APIs** for precise clothing placement

## Testing the Integration

Once you've integrated the actual API:

1. Upload a test model image
2. Upload a test clothing item
3. Check the browser console and server logs for errors
4. Verify the generated image quality
5. Test different aspect ratios and formats

## Optimization for Bulk Generation

The current structure supports bulk operations. To enable:

1. Implement the `PUT` endpoint in `app/api/generate/route.ts`
2. Process multiple images in parallel
3. Add progress tracking
4. Consider rate limiting and queue management

## Environment Variables

Make sure your `.env.local` includes:

```env
GOOGLE_GEMINI_API_KEY=your_actual_key_here
# Add any NanoBanana-specific keys if needed
NANOBANANA_API_KEY=your_key_here (if separate)
```

## Resources

- Google Cloud AI Documentation
- Gemini API Reference
- NanoBanana/Imagen API Documentation

## Need Help?

The codebase is structured to make integration straightforward:
- All types are defined in `types/index.ts`
- Utility functions in `lib/utils.ts`
- Clear separation of concerns
- Comprehensive error handling

If you encounter issues:
1. Check the browser console for frontend errors
2. Check server logs for API errors
3. Verify API key permissions
4. Ensure image formats are compatible
