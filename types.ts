
export enum BackgroundType {
  MINIMALIST = 'MINIMALIST',
  WATERCOLOR = 'WATERCOLOR',
  ABSTRACT = 'ABSTRACT',
  BOTANICAL = 'BOTANICAL',
  MEMORIAL = 'MEMORIAL',
  CUSTOM = 'CUSTOM'
}

export interface BackgroundOption {
  id: string;
  name: string;
  description: string;
  colorCode: string; // Hex or CSS gradient
  type: BackgroundType;
}

export enum FontType {
  SERIF = 'Classic Serif',
  SCRIPT = 'Playful Script',
  HANDWRITTEN = "Artist's Handwritten"
}

export enum AngelicTouch {
  NONE = 'None',
  HALO = 'Subtle Halo',
  WINGS = 'Angel Wings'
}

export interface CustomizationState {
  petName: string;
  dedication: string;
  font: FontType;
  background: BackgroundOption;
  angelicTouch: AngelicTouch;
  includeToy: boolean;
  petImage: string | null;
  toyImage: string | null;
}
