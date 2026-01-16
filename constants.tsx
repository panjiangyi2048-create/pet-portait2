
import { BackgroundOption, BackgroundType } from './types';

export const BACKGROUNDS: BackgroundOption[] = [
  // 1. The Minimalist (极简纯色系列)
  { id: 'm1', name: 'Morning Walk', description: 'Perfect for the adventurer.', colorCode: '#d1d8bd', type: BackgroundType.MINIMALIST }, // Sage Green
  { id: 'm2', name: 'Warm Embrace', description: 'Its fur against your skin.', colorCode: '#f5e6d3', type: BackgroundType.MINIMALIST }, // Warm Beige
  { id: 'm3', name: 'Peaceful Nap', description: 'Stilled moments of rest.', colorCode: '#e5e5e5', type: BackgroundType.MINIMALIST }, // Soft Grey
  { id: 'm4', name: 'Unconditional Love', description: 'For the little princess.', colorCode: '#f7d1d1', type: BackgroundType.MINIMALIST }, // Dusty Pink
  
  // 2. The Watercolor Dream (水彩晕染系列)
  { id: 'w1', name: 'Dreamy Blue', description: 'Like a soft morning fog.', colorCode: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)', type: BackgroundType.WATERCOLOR },
  { id: 'w2', name: 'Ethereal Mist', description: 'A timeless, hazy memory.', colorCode: 'radial-gradient(circle, #f3f4f6 0%, #d1d5db 100%)', type: BackgroundType.WATERCOLOR },
  
  // 3. The Abstract Shapes (抽象几何系列)
  { id: 'a1', name: 'The Goofball', description: 'For the energetic spirit.', colorCode: 'repeating-conic-gradient(#fef3c7 0% 25%, #fffbeb 0% 50%)', type: BackgroundType.ABSTRACT },
  { id: 'a2', name: 'Modern Soul', description: 'Contemporary & chic.', colorCode: 'linear-gradient(45deg, #f3f4f6 25%, #e5e7eb 25%, #e5e7eb 50%, #f3f4f6 50%, #f3f4f6 75%, #e5e7eb 75%, #e5e7eb 100%)', type: BackgroundType.ABSTRACT },

  // 4. The Botanical (植物花卉系列)
  { id: 'b1', name: 'Garden Guardian', description: 'For lovers of the backyard.', colorCode: '#ecfdf5', type: BackgroundType.BOTANICAL },
  { id: 'b2', name: 'Wild Flower', description: 'A free spirit in nature.', colorCode: '#fdf2f8', type: BackgroundType.BOTANICAL },

  // 5. Memorial Backgrounds (天堂系列)
  { id: 'mem1', name: 'Golden Hour', description: 'The warmest light in your life.', colorCode: 'linear-gradient(to top, #ffedd5 0%, #fdba74 100%)', type: BackgroundType.MEMORIAL },
  { id: 'mem2', name: 'Starry Night', description: 'Every star is a memory.', colorCode: 'linear-gradient(to bottom, #1e3a8a 0%, #0f172a 100%)', type: BackgroundType.MEMORIAL },
  { id: 'mem3', name: 'Cloud Nine', description: 'Playing free in the clouds.', colorCode: 'linear-gradient(to bottom, #ffffff 0%, #e0f2fe 100%)', type: BackgroundType.MEMORIAL },

  // 6. Ultimate Custom
  { id: 'custom_bg', name: 'Original memory', description: 'Keep the memory of that day.', colorCode: 'url("https://www.transparenttextures.com/patterns/p6.png")', type: BackgroundType.CUSTOM },
];

export const DEDICATION_PRESETS = [
  "Always on my mind, forever in my heart.",
  "You were my favorite hello and my hardest goodbye.",
  "Run free across the rainbow bridge.",
  "Not just a pet, but a piece of my soul.",
  "Thank you for teaching me how to love.",
  "Until we meet again.",
  "Always by our side.",
  "Est. 2010 - 2024"
];
