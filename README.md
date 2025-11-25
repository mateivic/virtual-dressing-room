# Virtual Dressing Room

An AI-powered virtual try-on application that allows customers to see how clothing items look on them using advanced image generation.

## Features

- **Drag & Drop Image Upload**: Easy upload for both model and clothing images
- **Multiple Output Formats**: Choose between PNG, JPEG, and WEBP
- **Flexible Aspect Ratios**: Select from 1:1, 4:3, 3:4, 16:9, or 9:16
- **Designer Quotes**: Elegant loading animation with rotating fashion designer quotes
- **Instant Download**: Download generated images directly
- **Clean, Modern UI**: Minimalistic design with elegant neutral color scheme

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: Google Gemini API with NanoBanana
- **Image Processing**: Client-side and server-side handling

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Google Gemini API key

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root directory:
   ```env
   GOOGLE_GEMINI_API_KEY=your_api_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. Upload a photo of a model (or yourself)
2. Upload an image of a clothing item
3. Select your preferred output format (PNG/JPEG/WEBP)
4. Choose the aspect ratio for the generated image
5. Click "Generate Virtual Try-On"
6. Wait for the AI to process (10-30 seconds)
7. Download or try another combination

## Project Structure

```
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.ts          # API endpoint for image generation
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page
├── components/
│   ├── AspectRatioSelector.tsx   # Aspect ratio selection UI
│   ├── FormatSelector.tsx        # Format selection UI
│   ├── ImageUpload.tsx           # Drag & drop upload component
│   ├── LoadingAnimation.tsx      # Loading screen with quotes
│   └── ResultDisplay.tsx         # Result display & download
├── lib/
│   ├── constants.ts              # App constants & designer quotes
│   └── utils.ts                  # Utility functions
├── types/
│   └── index.ts                  # TypeScript type definitions
└── public/                       # Static assets
```

## API Integration

### NanoBanana Setup

The application uses Google's Gemini API for image generation. The current implementation includes:

- Automatic clothing type detection
- Photorealistic virtual try-on generation
- Optimized for future bulk generation feature

**Note**: The API route (`app/api/generate/route.ts`) contains the structure for NanoBanana integration. You may need to update the image generation logic based on the specific NanoBanana API documentation.

## Future Enhancements

The codebase is structured to easily support:

- **Authentication**: User accounts and login (types already defined)
- **Bulk Generation**: Process multiple images at once (API structure ready)
- **Pricing Tiers**: Subscription plans and usage limits (types included)
- **Image History**: Save and manage previous generations
- **Advanced Editing**: Fine-tune generated results

## Configuration

### Image Limits

- Maximum file size: 10MB
- Accepted formats: JPEG, PNG, WEBP

### Output Options

- Formats: PNG, JPEG, WEBP
- Aspect Ratios: 1:1, 4:3, 3:4, 16:9, 9:16

## Development

### Build for Production

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## License

Private - All rights reserved

## Support

For issues or questions, please contact the development team.
