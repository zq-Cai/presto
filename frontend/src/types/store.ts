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

export interface VideoElement extends BaseElement {
  type: 'video';
  url: string;
  autoPlay: boolean;
}

export interface CodeElement extends BaseElement {
  type: 'code';
  content: string;
  fontSize: number;
  language: 'c' | 'python' | 'javascript';
}

export type SlideElement = TextElement | ImageElement | VideoElement | CodeElement;

export interface Slide {
  id: string;
  background: BackgroundDef | null;
  elements: SlideElement[];
}

export interface Presentation {
  id: string;
  name: string;
  description: string;
  thumbnail: string | null;
  defaultBackground: BackgroundDef;
  slides: Slide[];
  createdAt: number;
}

export interface PrestoStore {
  presentations: Record<string, Presentation>;
}
