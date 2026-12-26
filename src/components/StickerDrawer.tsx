import React, {useState} from 'react';
import {X, Cat, Sun, Rocket, Smile} from 'lucide-react';
import {StickerCategoryId, StickerDef} from '../types';
import {STICKERS, STICKER_CATEGORIES, getStickerDataUrl} from '../data/stickers';

interface StickerDrawerProps {
  open: boolean;
  onClose: () => void;
  onSelectSticker: (sticker: StickerDef) => void;
}

const CAT_ICONS: Record<StickerCategoryId, React.ReactNode> = {
  animals: <Cat className="w-5 h-5" />,
  nature: <Sun className="w-5 h-5" />,
  fun: <Rocket className="w-5 h-5" />,
  silly: <Smile className="w-5 h-5" />,
};

export const StickerDrawer: React.FC<StickerDrawerProps> = ({
  open,
  onClose,
  onSelectSticker,
}) => {
  const [category, setCategory] = useState<StickerCategoryId>('animals');

  if (!open) return null;

  const filtered = STICKERS.filter((s) => s.category === category);

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-3 pointer-events-none"
      role="dialog"
      aria-label="Sticker Gallery"
    >
      <div
        className="pointer-events-auto w-full max-w-4xl rounded-3xl bg-[#FFFDF8] border border-[#E6DEC8] shadow-2xl p-4"
        style={{animation: 'drawerSlideUp 180ms cubic-bezier(0.16, 1, 0.3, 1)'}}
      >
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
            {STICKER_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`tactile-btn flex items-center gap-2 min-h-[46px] px-4 rounded-2xl font-display font-semibold text-base whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-white shadow-sm'
                      : 'bg-[#F3EFE6] text-[#574D42] hover:bg-[#E9E2D4]'
                  }`}
                  style={active ? {backgroundColor: cat.color} : undefined}
                >
                  {CAT_ICONS[cat.id]}
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={onClose}
            aria-label="Close stickers"
            className="tactile-btn min-w-[46px] min-h-[46px] rounded-2xl bg-[#F3EFE6] hover:bg-[#E6DFD1] flex items-center justify-center text-[#3C352E] shrink-0 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2.5 max-h-[34dvh] overflow-y-auto no-scrollbar pb-1">
          {filtered.map((sticker) => (
            <button
              key={sticker.id}
              onClick={() => onSelectSticker(sticker)}
              aria-label={`Add ${sticker.label} sticker`}
              className="tactile-btn group aspect-square rounded-2xl bg-[#F8F4EB] hover:bg-[#FFF3DC] active:scale-90 flex flex-col items-center justify-center p-2 cursor-pointer border border-transparent hover:border-[#F0D7A6]"
            >
              <img
                src={getStickerDataUrl(sticker)}
                alt={sticker.label}
                draggable={false}
                className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-150"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
