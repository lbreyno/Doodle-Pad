import React, {useRef} from 'react';
import {
  Check,
  Copy,
  FlipHorizontal2,
  Minus,
  Plus,
  RotateCw,
  Trash2,
} from 'lucide-react';
import {ActiveSticker} from '../types';
import {getStickerById, getStickerDataUrl} from '../data/stickers';

interface ActiveStickerOverlayProps {
  sticker: ActiveSticker;
  containerRef: React.RefObject<HTMLDivElement | null>;
  onChange: (next: ActiveSticker) => void;
  onStamp: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}

export const ActiveStickerOverlay: React.FC<ActiveStickerOverlayProps> = ({
  sticker,
  containerRef,
  onChange,
  onStamp,
  onDuplicate,
  onDelete,
}) => {
  const def = getStickerById(sticker.stickerId);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    rectW: number;
    rectH: number;
  } | null>(null);

  if (!def) return null;

  const handlePointerDown = (e: React.PointerEvent) => {
    e.stopPropagation();
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: sticker.x,
      origY: sticker.y,
      rectW: rect.width,
      rectH: rect.height,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    e.stopPropagation();
    const {startX, startY, origX, origY, rectW, rectH} = dragRef.current;
    const dx = (e.clientX - startX) / rectW;
    const dy = (e.clientY - startY) / rectH;
    onChange({
      ...sticker,
      x: Math.max(0.05, Math.min(0.95, origX + dx)),
      y: Math.max(0.05, Math.min(0.95, origY + dy)),
    });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    e.stopPropagation();
    dragRef.current = null;
  };

  // Position toolbar neatly below or above sticker so it never clips off top/bottom
  const toolbarBelow = sticker.y < 0.28;

  return (
    <div
      key={sticker.uid}
      className="absolute z-20 touch-none"
      style={{
        left: `${sticker.x * 100}%`,
        top: `${sticker.y * 100}%`,
        width: `${sticker.size}px`,
        height: `${sticker.size}px`,
        transform: `translate(-50%, -50%)`,
        animation: 'stickerPop 240ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Draggable sticker body */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="w-full h-full rounded-2xl border-2 border-dashed border-[#3B82F6] bg-white/15 cursor-grab active:cursor-grabbing flex items-center justify-center p-1"
      >
        <img
          src={getStickerDataUrl(def)}
          alt={def.label}
          draggable={false}
          className="w-full h-full object-contain pointer-events-none select-none"
          style={{
            transform: `rotate(${sticker.rotation}deg) scaleX(${sticker.flipX ? -1 : 1})`,
          }}
        />
      </div>

      {/* Kid-friendly oversized floating sticker controls */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-[#FFFDF8] border border-[#E2DAC8] rounded-2xl p-1.5 shadow-xl ${
          toolbarBelow ? 'top-full mt-2.5' : 'bottom-full mb-2.5'
        }`}
        onPointerDown={(e) => e.stopPropagation()}
      >
        <button
          onClick={() =>
            onChange({...sticker, size: Math.max(68, sticker.size - 24)})
          }
          aria-label="Make smaller"
          className="tactile-btn min-w-[44px] min-h-[44px] rounded-xl bg-[#F3EFE6] hover:bg-[#E8E0D1] flex items-center justify-center text-[#3C352E] cursor-pointer"
        >
          <Minus className="w-5 h-5" />
        </button>
        <button
          onClick={() =>
            onChange({...sticker, size: Math.min(340, sticker.size + 24)})
          }
          aria-label="Make bigger"
          className="tactile-btn min-w-[44px] min-h-[44px] rounded-xl bg-[#F3EFE6] hover:bg-[#E8E0D1] flex items-center justify-center text-[#3C352E] cursor-pointer"
        >
          <Plus className="w-5 h-5" />
        </button>
        <button
          onClick={() =>
            onChange({...sticker, rotation: (sticker.rotation + 20) % 360})
          }
          aria-label="Rotate sticker"
          className="tactile-btn min-w-[44px] min-h-[44px] rounded-xl bg-[#F3EFE6] hover:bg-[#E8E0D1] flex items-center justify-center text-[#3C352E] cursor-pointer"
        >
          <RotateCw className="w-5 h-5" />
        </button>
        <button
          onClick={() => onChange({...sticker, flipX: !sticker.flipX})}
          aria-label="Flip sticker"
          className="tactile-btn min-w-[44px] min-h-[44px] rounded-xl bg-[#F3EFE6] hover:bg-[#E8E0D1] flex items-center justify-center text-[#3C352E] cursor-pointer"
        >
          <FlipHorizontal2 className="w-5 h-5" />
        </button>
        <button
          onClick={onDuplicate}
          aria-label="Copy sticker"
          className="tactile-btn min-w-[44px] min-h-[44px] rounded-xl bg-[#F3EFE6] hover:bg-[#E8E0D1] flex items-center justify-center text-[#3C352E] cursor-pointer"
        >
          <Copy className="w-5 h-5" />
        </button>
        <button
          onClick={onDelete}
          aria-label="Remove sticker"
          className="tactile-btn min-w-[44px] min-h-[44px] rounded-xl bg-[#FEE2E2] hover:bg-[#FECACA] flex items-center justify-center text-[#DC2626] cursor-pointer"
        >
          <Trash2 className="w-5 h-5" />
        </button>
        <button
          onClick={onStamp}
          aria-label="Stamp sticker down"
          className="tactile-btn min-w-[50px] min-h-[44px] px-3 rounded-xl bg-[#2BB673] hover:bg-[#239F63] text-white font-display font-semibold flex items-center justify-center gap-1 cursor-pointer shadow-sm"
        >
          <Check className="w-5 h-5" strokeWidth={3} />
          <span className="text-sm whitespace-nowrap">Stick</span>
        </button>
      </div>
    </div>
  );
};
