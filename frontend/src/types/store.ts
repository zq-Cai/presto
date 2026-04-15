export type BackgroundType = 'solid' | 'gradient' | 'image';

export interface SolidBackground {
  type: 'solid';
  colour: string;
}

export interface GradientBackground {
  type: 'gradient';
  colours: [string, string];
  direction: 'to right' | 'to bottom' | 'to bottom right';
}

export interface ImageBackground {
  type: 'image';
  src: string;
}

export type BackgroundDef = SolidBackground | GradientBackground | ImageBackground;

export type ElementType = 'text' | 'image' | 'video' | 'code';

export interface BaseElement {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
}

export interface TextElement extends BaseElement {
  type: 'text';
  content: string;
  fontSize: number;
  colour: string;
  fontFamily: string;
}

export interface ImageElement extends BaseElement {
  type: 'image';
  src: string;
  alt: string;
}
