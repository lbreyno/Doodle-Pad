export type ToolId =
  | 'crayon'
  | 'marker'
  | 'paint'
  | 'rainbow'
  | 'glitter'
  | 'spray'
  | 'bucket'
  | 'eraser';

export type BrushSizeId = 'small' | 'medium' | 'large';

export type SymmetryMode = 'off' | 'mirror' | 'quad';

export type PaperId =
  | 'cream'
  | 'white'
  | 'sky'
  | 'meadow'
  | 'chalkboard'
  | 'sunset';

export type ColoringPageId =
  | 'none'
  | 'dino'
  | 'rocket'
  | 'garden'
  | 'rainbow'
  | 'ocean'
  | 'bear';

export type StickerCategoryId = 'animals' | 'nature' | 'fun' | 'silly';

export interface ColorOption {
  id: string;
  label: string;
  hex: string;
  ring?: string;
}

export interface PaperOption {
  id: PaperId;
  label: string;
  bg: string;
  gradient?: [string, string];
  isDark?: boolean;
  lineColor: string;
}

export interface StickerDef {
  id: string;
  label: string;
  category: StickerCategoryId;
  svg: string; // Inner SVG content for 100x100 viewBox
}

export interface ActiveSticker {
  uid: string;
  stickerId: string;
  x: number; // Normalized 0..1 relative to canvas CSS width
  y: number; // Normalized 0..1 relative to canvas CSS height
  size: number; // Base display size in canvas logical pixels
  rotation: number; // Degrees
  flipX: boolean;
  popKey: number;
}

export interface SavedArtwork {
  id: string;
  createdAt: number;
  dataUrl: string; // Full composited PNG data URL
  thumbUrl: string; // Lightweight preview data URL
  title: string;
}

export const PALETTE_COLORS: ColorOption[] = [
  {id: 'red', label: 'Red', hex: '#F04E4E'},
  {id: 'orange', label: 'Orange', hex: '#FF8A34'},
  {id: 'yellow', label: 'Yellow', hex: '#FFCC2E'},
  {id: 'lime', label: 'Lime', hex: '#7DD645'},
  {id: 'green', label: 'Green', hex: '#2BB673'},
  {id: 'aqua', label: 'Aqua', hex: '#28C2D1'},
  {id: 'blue', label: 'Blue', hex: '#3B82F6'},
  {id: 'purple', label: 'Purple', hex: '#8B5CF6'},
  {id: 'pink', label: 'Pink', hex: '#F45BA0'},
  {id: 'peach', label: 'Peach', hex: '#FFB396'},
  {id: 'brown', label: 'Brown', hex: '#8D5A3B'},
  {id: 'black', label: 'Black', hex: '#2F2A26'},
  {id: 'white', label: 'White', hex: '#FFFFFF', ring: '#D6CFC2'},
];

export const PAPER_OPTIONS: PaperOption[] = [
  {
    id: 'cream',
    label: 'Warm Paper',
    bg: '#FFFDF7',
    lineColor: '#3C352E',
  },
  {
    id: 'white',
    label: 'Bright White',
    bg: '#FFFFFF',
    lineColor: '#2F2A26',
  },
  {
    id: 'sky',
    label: 'Sky Wash',
    bg: '#E8F4FF',
    gradient: ['#D6ECFF', '#F5FAFF'],
    lineColor: '#2D4159',
  },
  {
    id: 'meadow',
    label: 'Meadow',
    bg: '#ECFAEB',
    gradient: ['#E5F6E3', '#FBFDF7'],
    lineColor: '#2C4A33',
  },
  {
    id: 'sunset',
    label: 'Peach Sky',
    bg: '#FFF0E6',
    gradient: ['#FFE2D1', '#FFF8E8'],
    lineColor: '#54352A',
  },
  {
    id: 'chalkboard',
    label: 'Chalkboard',
    bg: '#2A3530',
    gradient: ['#2D3A34', '#222B27'],
    isDark: true,
    lineColor: '#F3EFE6',
  },
];

export const BRUSH_SIZES: Record<BrushSizeId, {label: string; px: number; dot: number}> = {
  small: {label: 'Small', px: 8, dot: 12},
  medium: {label: 'Medium', px: 20, dot: 20},
  large: {label: 'Giant', px: 38, dot: 30},
};
