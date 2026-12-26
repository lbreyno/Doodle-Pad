import React, {useEffect, useRef} from 'react';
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
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const stickerRef = useRef(sticker);
  stickerRef.current = sticker;
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    rectW: number;
    rectH: number;
  } | null>(null);

  // Universal non-passive touch + mouse dragging (works on iPadOS 12.5.8 AND modern iPads!)
  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;

    const beginDrag = (clientX: number, clientY: number) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      dragRef.current = {
        startX: clientX,
        startY: clientY,
        origX: stickerRef.current.x,
        origY: stickerRef.current.y,
        rectW: rect.width || 1,
        rectH: rect.height || 1,
      };
    };

    const moveDrag = (clientX: number, clientY: number) => {
      if (!dragRef.current) return;
      const {startX, startY, origX, origY, rectW, rectH} = dragRef.current;
      const dx = (clientX - startX) / rectW;
      const dy = (clientY - startY) / rectH;
      onChangeRef.current({
        ...stickerRef.current,
        x: Math.max(0.05, Math.min(0.95, origX + dx)),
        y: Math.max(0.05, Math.min(0.95, origY + dy)),
      });
    };

    const endDrag = () => {
      dragRef.current = null;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      e.stopPropagation();
      e.preventDefault();
      beginDrag(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!dragRef.current || e.touches.length === 0) return;
      e.stopPropagation();
      e.preventDefault();
      moveDrag(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onTouchEnd = (e: TouchEvent) => {
      e.stopPropagation();
      endDrag();
    };

    const onMouseDown = (e: MouseEvent) => {
      e.stopPropagation();
      beginDrag(e.clientX, e.clientY);
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!dragRef.current) return;
      e.stopPropagation();
      moveDrag(e.clientX, e.clientY);
    };
    const onMouseUp = () => {
      endDrag();
    };

    el.addEventListener('touchstart', onTouchStart, {passive: false});
    el.addEventListener('touchmove', onTouchMove, {passive: false});
    el.addEventListener('touchend', onTouchEnd);
    el.addEventListener('touchcancel', onTouchEnd);
    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
      el.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [containerRef]);

  if (!def) return null;

  const toolbarBelow = sticker.y < 0.28;

  return (
    <div
      key={sticker.uid}
      className="absolute z-20 touch-locked"
      style={{
        left: `${sticker.x * 100}%`,
        top: `${sticker.y * 100}%`,
        width: `${sticker.size}px`,
        height: `${sticker.size}px`,
        WebkitTransform: 'translate(-50%, -50%)',
        transform: 'translate(-50%, -50%)',
        animation: 'stickerPop 240ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Draggable sticker body */}
      <div
        ref={bodyRef}
        className="w-full h-full rounded-2xl border-2 border-dashed border-[#3B82F6] cursor-grab flex items-center justify-center p-1"
        style={{backgroundColor: 'rgba(255, 255, 255, 0.2)'}}
      >
        <img
          src={getStickerDataUrl(def)}
          alt={def.label}
          draggable={false}
          className="sticker-shadow w-full h-full object-contain pointer-events-none select-none"
          style={{
            WebkitTransform: `rotate(${sticker.rotation}deg) scaleX(${sticker.flipX ? -1 : 1})`,
            transform: `rotate(${sticker.rotation}deg) scaleX(${sticker.flipX ? -1 : 1})`,
          }}
        />
      </div>

      {/* Kid-friendly oversized floating sticker controls */}
      <div
        className="flex items-center h-space-1-5 bg-[#FFFDF8] border border-[#E2DAC8] rounded-2xl p-1.5 shadow-xl"
        style={{
          position: 'absolute',
          left: '50%',
          WebkitTransform: 'translateX(-50%)',
          transform: 'translateX(-50%)',
          top: toolbarBelow ? 'calc(100% + 10px)' : undefined,
          bottom: toolbarBelow ? undefined : 'calc(100% + 10px)',
        }}
        onTouchStart={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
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
          className="tactile-btn min-w-[50px] min-h-[44px] px-3 rounded-xl bg-[#2BB673] hover:bg-[#239F63] text-white font-display font-semibold flex items-center justify-center h-space-1 cursor-pointer shadow-sm"
        >
          <Check className="w-5 h-5" strokeWidth={3} />
          <span className="text-sm whitespace-nowrap">Stick</span>
        </button>
      </div>
    </div>
  );
};
