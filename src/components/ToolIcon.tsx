import React from 'react';
import {ToolId} from '../types';

interface ToolIconProps {
  tool: ToolId;
  color: string;
  size?: number;
}

export const ToolIcon: React.FC<ToolIconProps> = ({tool, color, size = 38}) => {
  const safeColor = color === '#FFFFFF' ? '#E5E0D5' : color;

  switch (tool) {
    case 'crayon':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <g transform="rotate(-38 24 24)">
            <rect
              x="16"
              y="14"
              width="16"
              height="28"
              rx="4"
              fill={safeColor}
              stroke="#3C352E"
              strokeWidth="2.8"
            />
            <path
              d="M16 15 L24 4 L32 15 Z"
              fill={safeColor}
              stroke="#3C352E"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <rect x="16" y="21" width="16" height="14" fill="#FFFDF7" opacity="0.72" />
            <ellipse cx="24" cy="28" rx="4.2" ry="6" fill={safeColor} />
            <line x1="16" y1="21" x2="32" y2="21" stroke="#3C352E" strokeWidth="2.2" />
            <line x1="16" y1="35" x2="32" y2="35" stroke="#3C352E" strokeWidth="2.2" />
          </g>
        </svg>
      );

    case 'marker':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <g transform="rotate(-38 24 24)">
            <rect
              x="16"
              y="18"
              width="16"
              height="24"
              rx="4"
              fill="#FAF7F0"
              stroke="#3C352E"
              strokeWidth="2.8"
            />
            <rect
              x="16"
              y="26"
              width="16"
              height="10"
              fill={safeColor}
              stroke="#3C352E"
              strokeWidth="2.2"
            />
            <path
              d="M19 18 V12 L29 12 V18 Z"
              fill="#3C352E"
              stroke="#3C352E"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M20 12 L22 5 H28 L27 12 Z"
              fill={safeColor}
              stroke="#3C352E"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    case 'paint':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <g transform="rotate(-35 24 24)">
            <rect
              x="20"
              y="20"
              width="8"
              height="22"
              rx="4"
              fill="#C88D55"
              stroke="#3C352E"
              strokeWidth="2.6"
            />
            <rect
              x="17"
              y="15"
              width="14"
              height="8"
              rx="2"
              fill="#D4D8DD"
              stroke="#3C352E"
              strokeWidth="2.5"
            />
            <path
              d="M16 15 C16 8 24 2 24 2 C24 2 32 8 32 15 Z"
              fill={safeColor}
              stroke="#3C352E"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    case 'rainbow':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <path d="M8 32 A16 16 0 0 1 40 32" stroke="#F04E4E" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M12.5 32 A11.5 11.5 0 0 1 35.5 32" stroke="#FFCC2E" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M17 32 A7 7 0 0 1 31 32" stroke="#2BB673" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M21 32 A3 3 0 0 1 27 32" stroke="#3B82F6" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="10" cy="33" r="4" fill="#FFFFFF" stroke="#3C352E" strokeWidth="2.4" />
          <circle cx="38" cy="33" r="4" fill="#FFFFFF" stroke="#3C352E" strokeWidth="2.4" />
        </svg>
      );

    case 'glitter':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <line x1="12" y1="36" x2="29" y2="19" stroke="#3C352E" strokeWidth="7" strokeLinecap="round" />
          <line x1="12" y1="36" x2="29" y2="19" stroke="#F45BA0" strokeWidth="3.5" strokeLinecap="round" />
          <path
            d="M31 7 L33.8 14.2 L41 17 L33.8 19.8 L31 27 L28.2 19.8 L21 17 L28.2 14.2 Z"
            fill="#FFCC2E"
            stroke="#3C352E"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="14" r="3" fill="#28C2D1" />
          <circle cx="38" cy="31" r="2.6" fill="#FFCC2E" />
        </svg>
      );

    case 'spray':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect
            x="16"
            y="18"
            width="16"
            height="23"
            rx="4"
            fill="#FAF7F0"
            stroke="#3C352E"
            strokeWidth="2.6"
          />
          <rect x="16" y="24" width="16" height="11" fill={safeColor} />
          <rect
            x="20"
            y="12"
            width="8"
            height="6"
            rx="2"
            fill="#D4D8DD"
            stroke="#3C352E"
            strokeWidth="2.4"
          />
          <circle cx="36" cy="10" r="2.2" fill={safeColor} />
          <circle cx="40" cy="14" r="2.8" fill={safeColor} />
          <circle cx="35" cy="18" r="2" fill={safeColor} />
          <circle cx="42" cy="8" r="1.6" fill={safeColor} />
        </svg>
      );

    case 'bucket':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <g transform="rotate(-18 24 26)">
            <path
              d="M14 18 H34 L31 38 H17 Z"
              fill="#FAF7F0"
              stroke="#3C352E"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <ellipse cx="24" cy="18" rx="10" ry="3.5" fill={safeColor} stroke="#3C352E" strokeWidth="2.4" />
            <path d="M16 14 C16 6 32 6 32 14" stroke="#3C352E" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          <path
            d="M36 22 C36 22 42 29 42 33 C42 36.3 39.3 39 36 39 C32.7 39 30 36.3 30 33 C30 29 36 22 36 22 Z"
            fill={safeColor}
            stroke="#3C352E"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'eraser':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <g transform="rotate(-32 24 24)">
            <rect
              x="12"
              y="14"
              width="24"
              height="20"
              rx="6"
              fill="#FF9EC2"
              stroke="#3C352E"
              strokeWidth="2.8"
            />
            <path
              d="M12 24 H36 V28 C36 31.3 33.3 34 30 34 H18 C14.7 34 12 31.3 12 28 V24 Z"
              fill="#60A5FA"
              stroke="#3C352E"
              strokeWidth="2.6"
            />
          </g>
        </svg>
      );
  }
};
