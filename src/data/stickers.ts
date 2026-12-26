import {StickerCategoryId, StickerDef} from '../types';

export const STICKER_CATEGORIES: Array<{
  id: StickerCategoryId;
  label: string;
  color: string;
}> = [
  {id: 'animals', label: 'Animals', color: '#2BB673'},
  {id: 'nature', label: 'Nature', color: '#FF8A34'},
  {id: 'fun', label: 'Fun', color: '#F45BA0'},
  {id: 'silly', label: 'Silly', color: '#8B5CF6'},
];

// All stickers share a cohesive storybook craft palette & bold #3C352E ink outlines.
// When rendered onto the canvas or picker they get a crisp white die-cut sticker border.
export const STICKERS: StickerDef[] = [
  // ---------- ANIMALS ----------
  {
    id: 'dino',
    label: 'Dino',
    category: 'animals',
    svg: `
      <ellipse cx="48" cy="64" rx="26" ry="20" fill="#5DC978" stroke="#3C352E" stroke-width="4"/>
      <path d="M22 68 Q10 66 8 56 Q16 58 26 56" fill="#5DC978" stroke="#3C352E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M62 52 Q66 26 78 24 Q90 24 88 38 Q84 48 70 50" fill="#5DC978" stroke="#3C352E" stroke-width="4" stroke-linejoin="round"/>
      <rect x="30" y="76" width="12" height="14" rx="5" fill="#46AD62" stroke="#3C352E" stroke-width="4"/>
      <rect x="52" y="76" width="12" height="14" rx="5" fill="#46AD62" stroke="#3C352E" stroke-width="4"/>
      <circle cx="42" cy="58" r="4" fill="#A5E89B"/>
      <circle cx="54" cy="64" r="3" fill="#A5E89B"/>
      <path d="M40 44 L44 36 L48 44 M50 45 L55 37 L59 46" fill="#FFCC2E" stroke="#3C352E" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="79" cy="31" r="3.5" fill="#3C352E"/>
      <circle cx="80" cy="30" r="1.2" fill="#FFFFFF"/>
      <path d="M78 39 Q82 42 86 38" fill="none" stroke="#3C352E" stroke-width="3" stroke-linecap="round"/>
      <circle cx="74" cy="36" r="3" fill="#FF9AA2" opacity="0.7"/>
    `,
  },
  {
    id: 'bear',
    label: 'Bear',
    category: 'animals',
    svg: `
      <circle cx="28" cy="28" r="12" fill="#B57B50" stroke="#3C352E" stroke-width="4"/>
      <circle cx="72" cy="28" r="12" fill="#B57B50" stroke="#3C352E" stroke-width="4"/>
      <circle cx="28" cy="28" r="6" fill="#E6B896"/>
      <circle cx="72" cy="28" r="6" fill="#E6B896"/>
      <circle cx="50" cy="54" r="32" fill="#B57B50" stroke="#3C352E" stroke-width="4"/>
      <ellipse cx="50" cy="64" rx="14" ry="11" fill="#F2D7BF" stroke="#3C352E" stroke-width="3"/>
      <ellipse cx="50" cy="60" rx="5.5" ry="4" fill="#3C352E"/>
      <path d="M50 64 Q45 70 42 66 M50 64 Q55 70 58 66" fill="none" stroke="#3C352E" stroke-width="3" stroke-linecap="round"/>
      <circle cx="38" cy="48" r="4" fill="#3C352E"/>
      <circle cx="62" cy="48" r="4" fill="#3C352E"/>
      <circle cx="39" cy="46.5" r="1.4" fill="#FFFFFF"/>
      <circle cx="63" cy="46.5" r="1.4" fill="#FFFFFF"/>
      <circle cx="31" cy="58" r="4.5" fill="#F48FB1" opacity="0.65"/>
      <circle cx="69" cy="58" r="4.5" fill="#F48FB1" opacity="0.65"/>
    `,
  },
  {
    id: 'kitty',
    label: 'Kitty',
    category: 'animals',
    svg: `
      <path d="M24 44 L22 18 L44 32 Z" fill="#FFB26B" stroke="#3C352E" stroke-width="4" stroke-linejoin="round"/>
      <path d="M76 44 L78 18 L56 32 Z" fill="#FFB26B" stroke="#3C352E" stroke-width="4" stroke-linejoin="round"/>
      <path d="M28 38 L27 25 L38 33 Z" fill="#FFD1DC"/>
      <path d="M72 38 L73 25 L62 33 Z" fill="#FFD1DC"/>
      <ellipse cx="50" cy="58" rx="32" ry="28" fill="#FFB26B" stroke="#3C352E" stroke-width="4"/>
      <circle cx="38" cy="54" r="4" fill="#3C352E"/>
      <circle cx="62" cy="54" r="4" fill="#3C352E"/>
      <circle cx="39" cy="52.5" r="1.4" fill="#FFFFFF"/>
      <circle cx="63" cy="52.5" r="1.4" fill="#FFFFFF"/>
      <path d="M46 61 L54 61 L50 66 Z" fill="#F45BA0"/>
      <path d="M50 66 Q45 72 41 68 M50 66 Q55 72 59 68" fill="none" stroke="#3C352E" stroke-width="3" stroke-linecap="round"/>
      <path d="M12 58 L28 60 M12 67 L28 65 M88 58 L72 60 M88 67 L72 65" stroke="#3C352E" stroke-width="3" stroke-linecap="round"/>
    `,
  },
  {
    id: 'bunny',
    label: 'Bunny',
    category: 'animals',
    svg: `
      <ellipse cx="36" cy="28" rx="10" ry="22" transform="rotate(-10 36 28)" fill="#FFF5F7" stroke="#3C352E" stroke-width="4"/>
      <ellipse cx="64" cy="28" rx="10" ry="22" transform="rotate(10 64 28)" fill="#FFF5F7" stroke="#3C352E" stroke-width="4"/>
      <ellipse cx="36" cy="30" rx="5" ry="14" transform="rotate(-10 36 30)" fill="#FFC1D3"/>
      <ellipse cx="64" cy="30" rx="5" ry="14" transform="rotate(10 64 30)" fill="#FFC1D3"/>
      <ellipse cx="50" cy="62" rx="30" ry="26" fill="#FFF5F7" stroke="#3C352E" stroke-width="4"/>
      <circle cx="38" cy="58" r="4" fill="#3C352E"/>
      <circle cx="62" cy="58" r="4" fill="#3C352E"/>
      <ellipse cx="50" cy="66" rx="4.5" ry="3.5" fill="#F45BA0"/>
      <path d="M50 69.5 Q45 75 41 72 M50 69.5 Q55 75 59 72" fill="none" stroke="#3C352E" stroke-width="3" stroke-linecap="round"/>
      <circle cx="30" cy="67" r="5" fill="#FFB3C6" opacity="0.7"/>
      <circle cx="70" cy="67" r="5" fill="#FFB3C6" opacity="0.7"/>
    `,
  },
  {
    id: 'butterfly',
    label: 'Butterfly',
    category: 'animals',
    svg: `
      <ellipse cx="32" cy="38" rx="22" ry="18" transform="rotate(-22 32 38)" fill="#F45BA0" stroke="#3C352E" stroke-width="4"/>
      <ellipse cx="68" cy="38" rx="22" ry="18" transform="rotate(22 68 38)" fill="#F45BA0" stroke="#3C352E" stroke-width="4"/>
      <ellipse cx="34" cy="66" rx="16" ry="14" transform="rotate(18 34 66)" fill="#FFCC2E" stroke="#3C352E" stroke-width="4"/>
      <ellipse cx="66" cy="66" rx="16" ry="14" transform="rotate(-18 66 66)" fill="#FFCC2E" stroke="#3C352E" stroke-width="4"/>
      <circle cx="28" cy="36" r="6" fill="#FFD6E8"/>
      <circle cx="72" cy="36" r="6" fill="#FFD6E8"/>
      <path d="M44 22 Q40 12 34 10 M56 22 Q60 12 66 10" fill="none" stroke="#3C352E" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="44" y="24" width="12" height="54" rx="6" fill="#5D4A66" stroke="#3C352E" stroke-width="4"/>
    `,
  },
  {
    id: 'whale',
    label: 'Whale',
    category: 'animals',
    svg: `
      <path d="M44 26 Q40 14 34 14 M48 25 Q54 12 60 14" fill="none" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
      <path d="M16 58 Q16 32 48 32 Q74 32 76 58 L88 46 Q92 56 84 68 L74 64 Q64 78 44 78 Q16 78 16 58 Z" fill="#3B82F6" stroke="#3C352E" stroke-width="4" stroke-linejoin="round"/>
      <path d="M20 66 Q44 74 66 66 Q58 78 40 78 Q26 78 20 66 Z" fill="#DCEEFF"/>
      <circle cx="32" cy="54" r="4" fill="#3C352E"/>
      <circle cx="33" cy="52.5" r="1.4" fill="#FFFFFF"/>
      <path d="M28 65 Q36 70 44 65" fill="none" stroke="#3C352E" stroke-width="3" stroke-linecap="round"/>
    `,
  },
  {
    id: 'frog',
    label: 'Frog',
    category: 'animals',
    svg: `
      <circle cx="32" cy="30" r="13" fill="#63D458" stroke="#3C352E" stroke-width="4"/>
      <circle cx="68" cy="30" r="13" fill="#63D458" stroke="#3C352E" stroke-width="4"/>
      <ellipse cx="50" cy="58" rx="34" ry="26" fill="#63D458" stroke="#3C352E" stroke-width="4"/>
      <circle cx="32" cy="30" r="7" fill="#FFFFFF" stroke="#3C352E" stroke-width="2.5"/>
      <circle cx="68" cy="30" r="7" fill="#FFFFFF" stroke="#3C352E" stroke-width="2.5"/>
      <circle cx="33" cy="30" r="3.5" fill="#3C352E"/>
      <circle cx="67" cy="30" r="3.5" fill="#3C352E"/>
      <ellipse cx="50" cy="68" rx="22" ry="12" fill="#C9F4B4"/>
      <path d="M32 58 Q50 72 68 58" fill="none" stroke="#3C352E" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="24" cy="55" r="4.5" fill="#FF8FA3" opacity="0.7"/>
      <circle cx="76" cy="55" r="4.5" fill="#FF8FA3" opacity="0.7"/>
    `,
  },
  {
    id: 'ladybug',
    label: 'Ladybug',
    category: 'animals',
    svg: `
      <path d="M40 24 Q34 12 28 14 M60 24 Q66 12 72 14" fill="none" stroke="#3C352E" stroke-width="4" stroke-linecap="round"/>
      <circle cx="50" cy="30" r="15" fill="#3C352E"/>
      <ellipse cx="50" cy="58" rx="30" ry="30" fill="#F04E4E" stroke="#3C352E" stroke-width="4"/>
      <line x1="50" y1="28" x2="50" y2="88" stroke="#3C352E" stroke-width="4"/>
      <circle cx="34" cy="48" r="6" fill="#3C352E"/>
      <circle cx="66" cy="48" r="6" fill="#3C352E"/>
      <circle cx="36" cy="68" r="5" fill="#3C352E"/>
      <circle cx="64" cy="68" r="5" fill="#3C352E"/>
      <circle cx="44" cy="26" r="2.5" fill="#FFFFFF"/>
      <circle cx="56" cy="26" r="2.5" fill="#FFFFFF"/>
    `,
  },
  {
    id: 'bee',
    label: 'Bee',
    category: 'animals',
    svg: `
      <ellipse cx="42" cy="28" rx="14" ry="18" transform="rotate(-24 42 28)" fill="#E0F2FE" stroke="#3C352E" stroke-width="3.5"/>
      <ellipse cx="60" cy="28" rx="14" ry="18" transform="rotate(24 60 28)" fill="#E0F2FE" stroke="#3C352E" stroke-width="3.5"/>
      <ellipse cx="50" cy="58" rx="30" ry="22" fill="#FFCC2E" stroke="#3C352E" stroke-width="4"/>
      <path d="M44 37 L44 79 M58 37 L58 79" stroke="#3C352E" stroke-width="8"/>
      <circle cx="30" cy="54" r="4" fill="#3C352E"/>
      <circle cx="31" cy="52.5" r="1.4" fill="#FFFFFF"/>
      <path d="M24 64 Q30 68 35 64" fill="none" stroke="#3C352E" stroke-width="3" stroke-linecap="round"/>
      <path d="M80 58 L92 58" stroke="#3C352E" stroke-width="4" stroke-linecap="round"/>
    `,
  },

  // ---------- NATURE & SKY ----------
  {
    id: 'sun',
    label: 'Sun',
    category: 'nature',
    svg: `
      <g stroke="#FF9B24" stroke-width="7" stroke-linecap="round">
        <line x1="50" y1="8" x2="50" y2="20"/>
        <line x1="50" y1="80" x2="50" y2="92"/>
        <line x1="8" y1="50" x2="20" y2="50"/>
        <line x1="80" y1="50" x2="92" y2="50"/>
        <line x1="20" y1="20" x2="29" y2="29"/>
        <line x1="71" y1="71" x2="80" y2="80"/>
        <line x1="80" y1="20" x2="71" y2="29"/>
        <line x1="29" y1="71" x2="20" y2="80"/>
      </g>
      <circle cx="50" cy="50" r="26" fill="#FFD13B" stroke="#3C352E" stroke-width="4"/>
      <circle cx="41" cy="46" r="3.5" fill="#3C352E"/>
      <circle cx="59" cy="46" r="3.5" fill="#3C352E"/>
      <path d="M40 56 Q50 65 60 56" fill="none" stroke="#3C352E" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="34" cy="54" r="4" fill="#FF8FA3" opacity="0.6"/>
      <circle cx="66" cy="54" r="4" fill="#FF8FA3" opacity="0.6"/>
    `,
  },
  {
    id: 'rainbow',
    label: 'Rainbow',
    category: 'nature',
    svg: `
      <path d="M12 72 A38 38 0 0 1 88 72" fill="none" stroke="#F04E4E" stroke-width="11" stroke-linecap="round"/>
      <path d="M22 72 A28 28 0 0 1 78 72" fill="none" stroke="#FFCC2E" stroke-width="11" stroke-linecap="round"/>
      <path d="M32 72 A18 18 0 0 1 68 72" fill="none" stroke="#2BB673" stroke-width="11" stroke-linecap="round"/>
      <path d="M42 72 A8 8 0 0 1 58 72" fill="none" stroke="#3B82F6" stroke-width="10" stroke-linecap="round"/>
      <circle cx="18" cy="72" r="11" fill="#FFFFFF" stroke="#3C352E" stroke-width="3.5"/>
      <circle cx="28" cy="76" r="9" fill="#FFFFFF" stroke="#3C352E" stroke-width="3.5"/>
      <circle cx="82" cy="72" r="11" fill="#FFFFFF" stroke="#3C352E" stroke-width="3.5"/>
      <circle cx="72" cy="76" r="9" fill="#FFFFFF" stroke="#3C352E" stroke-width="3.5"/>
    `,
  },
  {
    id: 'cloud',
    label: 'Cloud',
    category: 'nature',
    svg: `
      <path d="M24 72 H76 A16 16 0 0 0 74 40 A20 20 0 0 0 36 36 A16 16 0 0 0 24 72 Z" fill="#FFFFFF" stroke="#3C352E" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="42" cy="54" r="3.5" fill="#3C352E"/>
      <circle cx="58" cy="54" r="3.5" fill="#3C352E"/>
      <path d="M44 61 Q50 66 56 61" fill="none" stroke="#3C352E" stroke-width="3" stroke-linecap="round"/>
      <circle cx="34" cy="58" r="3.5" fill="#FFC1D3" opacity="0.7"/>
      <circle cx="66" cy="58" r="3.5" fill="#FFC1D3" opacity="0.7"/>
    `,
  },
  {
    id: 'flower',
    label: 'Flower',
    category: 'nature',
    svg: `
      <line x1="50" y1="54" x2="50" y2="90" stroke="#2BB673" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="38" cy="76" rx="10" ry="5" transform="rotate(-24 38 76)" fill="#5DC978" stroke="#3C352E" stroke-width="3"/>
      <circle cx="50" cy="24" r="13" fill="#FF75B5" stroke="#3C352E" stroke-width="3.5"/>
      <circle cx="71" cy="36" r="13" fill="#FF75B5" stroke="#3C352E" stroke-width="3.5"/>
      <circle cx="63" cy="58" r="13" fill="#FF75B5" stroke="#3C352E" stroke-width="3.5"/>
      <circle cx="37" cy="58" r="13" fill="#FF75B5" stroke="#3C352E" stroke-width="3.5"/>
      <circle cx="29" cy="36" r="13" fill="#FF75B5" stroke="#3C352E" stroke-width="3.5"/>
      <circle cx="50" cy="43" r="13" fill="#FFCC2E" stroke="#3C352E" stroke-width="3.5"/>
    `,
  },
  {
    id: 'star',
    label: 'Star',
    category: 'nature',
    svg: `
      <path d="M50 10 L61 36 L89 39 L68 58 L74 86 L50 71 L26 86 L32 58 L11 39 L39 36 Z" fill="#FFD13B" stroke="#3C352E" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="42" cy="49" r="3" fill="#3C352E"/>
      <circle cx="58" cy="49" r="3" fill="#3C352E"/>
      <path d="M44 57 Q50 63 56 57" fill="none" stroke="#3C352E" stroke-width="3" stroke-linecap="round"/>
    `,
  },
  {
    id: 'moon',
    label: 'Moon',
    category: 'nature',
    svg: `
      <path d="M62 14 A36 36 0 1 0 84 68 A28 28 0 1 1 62 14 Z" fill="#FFE066" stroke="#3C352E" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="44" cy="48" r="3.5" fill="#3C352E"/>
      <path d="M40 58 Q46 62 52 57" fill="none" stroke="#3C352E" stroke-width="3" stroke-linecap="round"/>
      <circle cx="72" cy="24" r="4" fill="#FFF4B3"/>
    `,
  },
  {
    id: 'tree',
    label: 'Tree',
    category: 'nature',
    svg: `
      <rect x="42" y="58" width="16" height="32" rx="4" fill="#9C6644" stroke="#3C352E" stroke-width="4"/>
      <circle cx="32" cy="52" r="18" fill="#46AD62" stroke="#3C352E" stroke-width="4"/>
      <circle cx="68" cy="52" r="18" fill="#46AD62" stroke="#3C352E" stroke-width="4"/>
      <circle cx="50" cy="34" r="22" fill="#5DC978" stroke="#3C352E" stroke-width="4"/>
      <circle cx="40" cy="38" r="5" fill="#F04E4E" stroke="#3C352E" stroke-width="2.5"/>
      <circle cx="62" cy="44" r="5" fill="#F04E4E" stroke="#3C352E" stroke-width="2.5"/>
      <circle cx="48" cy="54" r="4.5" fill="#F04E4E" stroke="#3C352E" stroke-width="2.5"/>
    `,
  },
  {
    id: 'mushroom',
    label: 'Mushroom',
    category: 'nature',
    svg: `
      <rect x="34" y="52" width="32" height="36" rx="12" fill="#FFF3E0" stroke="#3C352E" stroke-width="4"/>
      <path d="M12 56 A38 34 0 0 1 88 56 Z" fill="#F04E4E" stroke="#3C352E" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="36" cy="40" r="6" fill="#FFFFFF"/>
      <circle cx="56" cy="34" r="7" fill="#FFFFFF"/>
      <circle cx="70" cy="46" r="5" fill="#FFFFFF"/>
      <circle cx="43" cy="68" r="3" fill="#3C352E"/>
      <circle cx="57" cy="68" r="3" fill="#3C352E"/>
    `,
  },

  // ---------- FUN & FOOD ----------
  {
    id: 'rocket',
    label: 'Rocket',
    category: 'fun',
    svg: `
      <path d="M40 76 L50 92 L60 76 Z" fill="#FFCC2E" stroke="#3C352E" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M32 58 L16 74 L32 72 Z" fill="#F04E4E" stroke="#3C352E" stroke-width="4" stroke-linejoin="round"/>
      <path d="M68 58 L84 74 L68 72 Z" fill="#F04E4E" stroke="#3C352E" stroke-width="4" stroke-linejoin="round"/>
      <path d="M50 10 Q72 28 70 72 H30 Q28 28 50 10 Z" fill="#FFFFFF" stroke="#3C352E" stroke-width="4" stroke-linejoin="round"/>
      <path d="M38 26 Q50 18 62 26 L50 10 Z" fill="#F04E4E" stroke="#3C352E" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="50" cy="46" r="11" fill="#38BDF8" stroke="#3C352E" stroke-width="4"/>
      <circle cx="46" cy="42" r="3" fill="#E0F2FE"/>
    `,
  },
  {
    id: 'heart',
    label: 'Heart',
    category: 'fun',
    svg: `
      <path d="M50 84 C16 60 12 36 28 22 C38 14 48 22 50 28 C52 22 62 14 72 22 C88 36 84 60 50 84 Z" fill="#F45BA0" stroke="#3C352E" stroke-width="4" stroke-linejoin="round"/>
      <path d="M30 34 Q32 26 40 26" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
    `,
  },
  {
    id: 'crown',
    label: 'Crown',
    category: 'fun',
    svg: `
      <path d="M16 74 L12 32 L34 50 L50 20 L66 50 L88 32 L84 74 Z" fill="#FFCC2E" stroke="#3C352E" stroke-width="4" stroke-linejoin="round"/>
      <rect x="16" y="66" width="68" height="12" rx="4" fill="#FFAE24" stroke="#3C352E" stroke-width="4"/>
      <circle cx="50" cy="52" r="5" fill="#F04E4E" stroke="#3C352E" stroke-width="2.5"/>
      <circle cx="30" cy="56" r="4" fill="#3B82F6" stroke="#3C352E" stroke-width="2.5"/>
      <circle cx="70" cy="56" r="4" fill="#2BB673" stroke="#3C352E" stroke-width="2.5"/>
    `,
  },
  {
    id: 'balloon',
    label: 'Balloon',
    category: 'fun',
    svg: `
      <path d="M50 66 Q44 78 52 86 Q56 90 50 94" fill="none" stroke="#3C352E" stroke-width="3.5" stroke-linecap="round"/>
      <polygon points="45,66 55,66 50,58" fill="#3B82F6" stroke="#3C352E" stroke-width="3"/>
      <ellipse cx="50" cy="38" rx="26" ry="28" fill="#3B82F6" stroke="#3C352E" stroke-width="4"/>
      <path d="M34 30 Q36 20 44 18" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" opacity="0.8"/>
    `,
  },
  {
    id: 'cupcake',
    label: 'Cupcake',
    category: 'fun',
    svg: `
      <path d="M24 54 L30 84 H70 L76 54 Z" fill="#F4A261" stroke="#3C352E" stroke-width="4" stroke-linejoin="round"/>
      <path d="M40 56 L42 82 M50 56 V82 M60 56 L58 82" stroke="#D97A34" stroke-width="3"/>
      <path d="M20 56 Q20 34 36 34 Q40 20 50 20 Q60 20 64 34 Q80 34 80 56 Z" fill="#FF85B8" stroke="#3C352E" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="50" cy="18" r="8" fill="#F04E4E" stroke="#3C352E" stroke-width="3.5"/>
      <rect x="34" y="42" width="6" height="3" rx="1.5" fill="#FFCC2E" transform="rotate(-20 34 42)"/>
      <rect x="60" y="44" width="6" height="3" rx="1.5" fill="#38BDF8" transform="rotate(25 60 44)"/>
      <rect x="48" y="36" width="6" height="3" rx="1.5" fill="#FFFFFF" transform="rotate(10 48 36)"/>
    `,
  },
  {
    id: 'icecream',
    label: 'Ice Cream',
    category: 'fun',
    svg: `
      <polygon points="32,48 68,48 50,92" fill="#E9B872" stroke="#3C352E" stroke-width="4" stroke-linejoin="round"/>
      <path d="M38 60 L58 72 M62 60 L42 74" stroke="#B6803A" stroke-width="2.5"/>
      <circle cx="50" cy="36" r="21" fill="#A3F0D1" stroke="#3C352E" stroke-width="4"/>
      <circle cx="44" cy="24" r="14" fill="#FF99C8" stroke="#3C352E" stroke-width="4"/>
      <circle cx="44" cy="12" r="6" fill="#F04E4E" stroke="#3C352E" stroke-width="3"/>
    `,
  },
  {
    id: 'car',
    label: 'Car',
    category: 'fun',
    svg: `
      <path d="M18 54 L28 32 H64 L76 54 Z" fill="#F04E4E" stroke="#3C352E" stroke-width="4" stroke-linejoin="round"/>
      <path d="M32 36 H60 L66 52 H26 Z" fill="#BAE6FD" stroke="#3C352E" stroke-width="3"/>
      <rect x="10" y="50" width="80" height="24" rx="10" fill="#F04E4E" stroke="#3C352E" stroke-width="4"/>
      <circle cx="28" cy="74" r="12" fill="#3C352E"/>
      <circle cx="28" cy="74" r="5" fill="#E5E7EB"/>
      <circle cx="72" cy="74" r="12" fill="#3C352E"/>
      <circle cx="72" cy="74" r="5" fill="#E5E7EB"/>
      <circle cx="84" cy="60" r="4" fill="#FFCC2E"/>
    `,
  },
  {
    id: 'music',
    label: 'Music',
    category: 'fun',
    svg: `
      <path d="M36 68 V24 L76 16 V60" fill="none" stroke="#3C352E" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M36 24 L76 16" stroke="#8B5CF6" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="26" cy="72" rx="14" ry="11" transform="rotate(-18 26 72)" fill="#8B5CF6" stroke="#3C352E" stroke-width="4"/>
      <ellipse cx="66" cy="64" rx="14" ry="11" transform="rotate(-18 66 64)" fill="#F45BA0" stroke="#3C352E" stroke-width="4"/>
    `,
  },

  // ---------- SILLY & FACES ----------
  {
    id: 'googly',
    label: 'Eyes',
    category: 'silly',
    svg: `
      <circle cx="30" cy="50" r="22" fill="#FFFFFF" stroke="#3C352E" stroke-width="4"/>
      <circle cx="70" cy="50" r="22" fill="#FFFFFF" stroke="#3C352E" stroke-width="4"/>
      <circle cx="36" cy="54" r="10" fill="#2F2A26"/>
      <circle cx="64" cy="44" r="10" fill="#2F2A26"/>
      <circle cx="39" cy="50" r="3" fill="#FFFFFF"/>
      <circle cx="67" cy="40" r="3" fill="#FFFFFF"/>
    `,
  },
  {
    id: 'shades',
    label: 'Shades',
    category: 'silly',
    svg: `
      <rect x="8" y="34" width="38" height="30" rx="12" fill="#2F2A26" stroke="#3C352E" stroke-width="4"/>
      <rect x="54" y="34" width="38" height="30" rx="12" fill="#2F2A26" stroke="#3C352E" stroke-width="4"/>
      <path d="M46 44 H54" stroke="#3C352E" stroke-width="5"/>
      <path d="M16 42 L28 54 M62 42 L74 54" stroke="#38BDF8" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
    `,
  },
  {
    id: 'partyhat',
    label: 'Party Hat',
    category: 'silly',
    svg: `
      <polygon points="50,14 20,82 80,82" fill="#8B5CF6" stroke="#3C352E" stroke-width="4" stroke-linejoin="round"/>
      <path d="M36 46 L68 58 M28 66 L76 78" stroke="#FFCC2E" stroke-width="7" stroke-linecap="round"/>
      <circle cx="50" cy="14" r="10" fill="#F45BA0" stroke="#3C352E" stroke-width="3.5"/>
    `,
  },
  {
    id: 'mustache',
    label: 'Mustache',
    category: 'silly',
    svg: `
      <path d="M50 48 C40 30 22 30 16 48 C12 58 6 58 6 50 C8 70 30 74 50 56 C70 74 92 70 94 50 C94 58 88 58 84 48 C78 30 60 30 50 48 Z" fill="#5B3A29" stroke="#3C352E" stroke-width="4" stroke-linejoin="round"/>
    `,
  },
  {
    id: 'bow',
    label: 'Bow',
    category: 'silly',
    svg: `
      <path d="M50 50 L16 26 Q8 50 16 74 Z" fill="#F45BA0" stroke="#3C352E" stroke-width="4" stroke-linejoin="round"/>
      <path d="M50 50 L84 26 Q92 50 84 74 Z" fill="#F45BA0" stroke="#3C352E" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="50" cy="50" r="13" fill="#FF85B8" stroke="#3C352E" stroke-width="4"/>
    `,
  },
  {
    id: 'smile',
    label: 'Big Smile',
    category: 'silly',
    svg: `
      <circle cx="50" cy="50" r="38" fill="#FFCC2E" stroke="#3C352E" stroke-width="4"/>
      <circle cx="36" cy="40" r="5" fill="#3C352E"/>
      <circle cx="64" cy="40" r="5" fill="#3C352E"/>
      <path d="M28 54 Q50 80 72 54 Z" fill="#FFFFFF" stroke="#3C352E" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="24" cy="52" r="5" fill="#F45BA0" opacity="0.5"/>
      <circle cx="76" cy="52" r="5" fill="#F45BA0" opacity="0.5"/>
    `,
  },
  {
    id: 'paw',
    label: 'Paw',
    category: 'silly',
    svg: `
      <ellipse cx="50" cy="64" rx="22" ry="18" fill="#FF8A34" stroke="#3C352E" stroke-width="4"/>
      <circle cx="24" cy="44" r="10" fill="#FF8A34" stroke="#3C352E" stroke-width="4"/>
      <circle cx="40" cy="26" r="10" fill="#FF8A34" stroke="#3C352E" stroke-width="4"/>
      <circle cx="60" cy="26" r="10" fill="#FF8A34" stroke="#3C352E" stroke-width="4"/>
      <circle cx="76" cy="44" r="10" fill="#FF8A34" stroke="#3C352E" stroke-width="4"/>
    `,
  },
  {
    id: 'sparkles',
    label: 'Sparkles',
    category: 'silly',
    svg: `
      <path d="M40 12 L47 36 L72 44 L47 52 L40 76 L33 52 L8 44 L33 36 Z" fill="#FFCC2E" stroke="#3C352E" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M74 52 L78 66 L92 70 L78 74 L74 88 L70 74 L56 70 L70 66 Z" fill="#28C2D1" stroke="#3C352E" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="78" cy="24" r="8" fill="#F45BA0" stroke="#3C352E" stroke-width="3"/>
    `,
  },
];

export function getStickerById(id: string): StickerDef | undefined {
  return STICKERS.find((s) => s.id === id);
}

// Build a self-contained SVG data URI with a white die-cut sticker border
export function getStickerSvgString(def: StickerDef, withDieCutBorder = true): string {
  if (!withDieCutBorder) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${def.svg}</svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 120 120">
    <defs>
      <filter id="diecut" x="-20%" y="-20%" width="140%" height="140%">
        <feMorphology in="SourceAlpha" operator="dilate" radius="4.5" result="dilated"/>
        <feFlood flood-color="#FFFFFF" result="white"/>
        <feComposite in="white" in2="dilated" operator="in" result="outline"/>
        <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#3C352E" flood-opacity="0.22" in="outline" result="shadow"/>
        <feMerge>
          <feMergeNode in="shadow"/>
          <feMergeNode in="outline"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <g filter="url(#diecut)">${def.svg}</g>
  </svg>`;
}

export function getStickerDataUrl(def: StickerDef): string {
  const svg = getStickerSvgString(def, true);
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
