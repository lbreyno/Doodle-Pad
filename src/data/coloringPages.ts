import {ColoringPageId} from '../types';

export interface ColoringPageDef {
  id: ColoringPageId;
  label: string;
  viewBox: string;
  svg: string; // Bold rounded outlines drawn in currentColor
}

export const COLORING_PAGES: ColoringPageDef[] = [
  {
    id: 'none',
    label: 'Blank',
    viewBox: '0 0 800 600',
    svg: '',
  },
  {
    id: 'dino',
    label: 'Dino',
    viewBox: '0 0 800 600',
    svg: `
      <g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
        <!-- Hills & ground -->
        <path d="M20 490 Q200 440 400 480 T780 465"/>
        <!-- Sun -->
        <circle cx="670" cy="110" r="46"/>
        <path d="M670 38 V52 M670 168 V182 M598 110 H612 M728 110 H742 M620 60 L630 70 M710 150 L720 160 M720 60 L710 70 M630 150 L620 160"/>
        <!-- Clouds -->
        <path d="M120 140 H250 A26 26 0 0 0 245 92 A34 34 0 0 0 185 84 A26 26 0 0 0 120 140 Z"/>
        <!-- Cute friendly dinosaur -->
        <path d="M240 405 C170 405 115 380 85 320 C130 338 175 330 205 310"/>
        <ellipse cx="365" cy="365" rx="135" ry="92"/>
        <path d="M465 305 C490 220 510 165 565 160 C625 155 645 205 620 245 C595 278 555 275 530 265 C518 300 505 340 490 365"/>
        <!-- Legs -->
        <rect x="275" y="425" width="58" height="72" rx="22"/>
        <rect x="395" y="425" width="58" height="72" rx="22"/>
        <!-- Spikes -->
        <path d="M275 280 L292 246 L315 274 M335 274 L360 238 L385 274 M405 280 L432 248 L452 288"/>
        <!-- Face -->
        <circle cx="575" cy="198" r="9" fill="currentColor"/>
        <path d="M565 232 Q595 248 618 228"/>
        <!-- Spots -->
        <circle cx="310" cy="340" r="18"/>
        <circle cx="378" cy="322" r="14"/>
        <circle cx="415" cy="378" r="20"/>
        <!-- Cute volcano/flowers -->
        <circle cx="150" cy="485" r="14"/>
        <circle cx="645" cy="495" r="16"/>
      </g>
    `,
  },
  {
    id: 'rocket',
    label: 'Rocket',
    viewBox: '0 0 800 600',
    svg: `
      <g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
        <!-- Big smiling planet -->
        <circle cx="635" cy="155" r="68"/>
        <ellipse cx="635" cy="155" rx="115" ry="26" transform="rotate(-18 635 155)"/>
        <!-- Crescent moon -->
        <path d="M165 90 A56 56 0 1 0 198 184 A44 44 0 1 1 165 90 Z"/>
        <!-- Stars -->
        <path d="M135 330 L146 356 L174 358 L152 376 L160 404 L135 388 L110 404 L118 376 L96 358 L124 356 Z"/>
        <path d="M675 350 L683 370 L705 372 L688 386 L694 408 L675 396 L656 408 L662 386 L645 372 L667 370 Z"/>
        <!-- Rocket body -->
        <g transform="translate(400 305) rotate(-14)">
          <path d="M0 -185 C85 -115 95 25 82 125 H-82 C-95 25 -85 -115 0 -185 Z"/>
          <!-- Nose stripe -->
          <path d="M-54 -105 Q0 -80 54 -105"/>
          <!-- Fins -->
          <path d="M-84 35 L-150 132 L-82 125 Z"/>
          <path d="M84 35 L150 132 L82 125 Z"/>
          <!-- Window -->
          <circle cx="0" cy="-15" r="40"/>
          <circle cx="0" cy="-15" r="24"/>
          <!-- Booster flames -->
          <path d="M-50 125 L-35 205 L0 165 L35 205 L50 125"/>
        </g>
        <!-- Puffy clouds at bottom -->
        <path d="M60 545 Q130 470 220 515 Q290 465 370 520 Q450 475 540 520 Q630 470 740 545"/>
      </g>
    `,
  },
  {
    id: 'garden',
    label: 'Garden',
    viewBox: '0 0 800 600',
    svg: `
      <g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
        <!-- Sun -->
        <circle cx="115" cy="108" r="52"/>
        <path d="M115 30 V44 M115 172 V186 M36 108 H50 M180 108 H194 M60 52 L70 62 M160 154 L170 164 M170 52 L160 62 M70 154 L60 164"/>
        <!-- Ground hills -->
        <path d="M10 470 Q240 420 450 470 T790 450"/>
        <!-- Big center flower -->
        <path d="M400 315 V520"/>
        <ellipse cx="355" cy="430" rx="40" ry="20" transform="rotate(-24 355 430)"/>
        <ellipse cx="445" cy="405" rx="40" ry="20" transform="rotate(24 445 405)"/>
        <circle cx="400" cy="180" r="42"/>
        <circle cx="468" cy="222" r="42"/>
        <circle cx="442" cy="296" r="42"/>
        <circle cx="358" cy="296" r="42"/>
        <circle cx="332" cy="222" r="42"/>
        <circle cx="400" cy="242" r="44"/>
        <!-- Left tulip -->
        <path d="M195 360 V515"/>
        <path d="M150 315 C150 375 240 375 240 315 L222 335 L195 295 L168 335 Z"/>
        <!-- Right butterfly -->
        <ellipse cx="595" cy="205" rx="52" ry="38" transform="rotate(-25 595 205)"/>
        <ellipse cx="685" cy="205" rx="52" ry="38" transform="rotate(25 685 205)"/>
        <ellipse cx="605" cy="272" rx="38" ry="28" transform="rotate(20 605 272)"/>
        <ellipse cx="675" cy="272" rx="38" ry="28" transform="rotate(-20 675 272)"/>
        <rect x="628" y="182" width="24" height="106" rx="12"/>
        <path d="M634 182 Q620 155 604 150 M646 182 Q660 155 676 150"/>
        <!-- Right daisy -->
        <path d="M615 415 V520"/>
        <circle cx="615" cy="390" r="22"/>
        <circle cx="615" cy="350" r="18"/>
        <circle cx="655" cy="390" r="18"/>
        <circle cx="615" cy="430" r="18"/>
        <circle cx="575" cy="390" r="18"/>
      </g>
    `,
  },
  {
    id: 'rainbow',
    label: 'Rainbow',
    viewBox: '0 0 800 600',
    svg: `
      <g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
        <!-- Giant rainbow arcs -->
        <path d="M100 450 A300 300 0 0 1 700 450"/>
        <path d="M148 450 A252 252 0 0 1 652 450"/>
        <path d="M196 450 A204 204 0 0 1 604 450"/>
        <path d="M244 450 A156 156 0 0 1 556 450"/>
        <path d="M292 450 A108 108 0 0 1 508 450"/>
        <!-- Smiling clouds at both ends -->
        <path d="M55 480 H195 A38 38 0 0 0 185 408 A46 46 0 0 0 105 402 A36 36 0 0 0 55 480 Z"/>
        <path d="M605 480 H745 A38 38 0 0 0 735 408 A46 46 0 0 0 655 402 A36 36 0 0 0 605 480 Z"/>
        <circle cx="110" cy="442" r="5" fill="currentColor"/>
        <circle cx="148" cy="442" r="5" fill="currentColor"/>
        <path d="M116 458 Q129 470 142 458"/>
        <circle cx="660" cy="442" r="5" fill="currentColor"/>
        <circle cx="698" cy="442" r="5" fill="currentColor"/>
        <path d="M666 458 Q679 470 692 458"/>
        <!-- Floating hearts & stars -->
        <path d="M400 430 C360 398 355 366 376 352 C388 344 398 354 400 362 C402 354 412 344 424 352 C445 366 440 398 400 430 Z"/>
        <circle cx="170" cy="130" r="36"/>
        <path d="M615 110 L624 134 L650 136 L630 152 L636 178 L615 164 L594 178 L600 152 L580 136 L606 134 Z"/>
      </g>
    `,
  },
  {
    id: 'ocean',
    label: 'Ocean',
    viewBox: '0 0 800 600',
    svg: `
      <g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
        <!-- Big happy whale -->
        <path d="M140 340 C140 205 265 180 395 185 C505 190 545 255 560 320 L655 245 C675 280 660 335 615 365 L685 385 C645 425 585 415 545 380 C475 435 350 445 250 420 C175 402 140 385 140 340 Z"/>
        <path d="M155 368 Q305 408 485 365"/>
        <circle cx="235" cy="312" r="10" fill="currentColor"/>
        <path d="M210 356 Q255 382 295 352"/>
        <!-- Water spout & bubbles -->
        <path d="M315 185 Q300 120 250 105 M325 185 Q350 115 398 110"/>
        <circle cx="205" cy="180" r="18"/>
        <circle cx="165" cy="135" r="12"/>
        <circle cx="465" cy="145" r="15"/>
        <!-- Little smiling fish -->
        <ellipse cx="620" cy="485" rx="52" ry="30"/>
        <path d="M672 485 L716 458 V512 Z"/>
        <circle cx="595" cy="480" r="5" fill="currentColor"/>
        <!-- Seaweed & starfish -->
        <path d="M90 555 Q120 495 90 445 T100 375"/>
        <path d="M140 555 Q165 510 140 465"/>
        <path d="M295 495 L308 525 L340 528 L316 548 L324 578 L295 560 L266 578 L274 548 L250 528 L282 525 Z"/>
      </g>
    `,
  },
  {
    id: 'bear',
    label: 'Bear',
    viewBox: '0 0 800 600',
    svg: `
      <g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
        <!-- Ears -->
        <circle cx="290" cy="150" r="56"/>
        <circle cx="290" cy="150" r="28"/>
        <circle cx="510" cy="150" r="56"/>
        <circle cx="510" cy="150" r="28"/>
        <!-- Head -->
        <circle cx="400" cy="255" r="130"/>
        <ellipse cx="400" cy="298" rx="54" ry="42"/>
        <ellipse cx="400" cy="282" rx="18" ry="12" fill="currentColor"/>
        <path d="M400 294 Q382 322 366 308 M400 294 Q418 322 434 308"/>
        <circle cx="348" cy="236" r="11" fill="currentColor"/>
        <circle cx="452" cy="236" r="11" fill="currentColor"/>
        <!-- Body & belly -->
        <path d="M275 535 C275 410 315 368 400 368 C485 368 525 410 525 535"/>
        <ellipse cx="400" cy="485" rx="76" ry="68"/>
        <!-- Waving arms -->
        <path d="M292 405 C220 390 190 340 225 315 C255 295 288 335 305 368"/>
        <path d="M508 405 C580 390 610 340 575 315 C545 295 512 335 495 368"/>
        <!-- Cute balloons -->
        <ellipse cx="145" cy="175" rx="52" ry="62"/>
        <path d="M145 237 Q170 295 225 322"/>
        <ellipse cx="660" cy="195" rx="48" ry="56"/>
        <path d="M660 251 Q635 295 578 322"/>
      </g>
    `,
  },
];

export function getColoringPageSvgUrl(
  page: ColoringPageDef,
  color: string
): string {
  const raw = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${page.viewBox}" style="color:${color}">${page.svg}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(raw)}`;
}
