import { GoogleGenAI } from '@google/genai';
import fs from 'fs';
import path from 'path';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generate() {
  console.log('Generating image...');
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: 'A clean, minimalist vector logo icon on a solid white background. The icon features a tree whose canopy is shaped like a human brain. The left half of the brain is green, and the right half is soft pink. At the base of the tree trunk, two hands are cupped together forming a heart shape. Professional, medical, therapy clinic logo, flat design, high quality, no text.',
          },
        ],
      },
    });

    const parts = response.candidates?.[0]?.content?.parts || [];
    for (const part of parts) {
      if (part.inlineData) {
        const base64Data = part.inlineData.data;
        const publicDir = path.join(process.cwd(), 'public');
        if (!fs.existsSync(publicDir)) {
          fs.mkdirSync(publicDir, { recursive: true });
        }
        fs.writeFileSync(path.join(publicDir, 'logo.png'), Buffer.from(base64Data, 'base64'));
        console.log('Successfully saved logo.png');
        return;
      }
    }
    console.log('No image data found in response.');
  } catch (error) {
    console.error('Error generating image:', error);
  }
}

generate();
