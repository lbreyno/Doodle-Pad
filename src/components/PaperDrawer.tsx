import React from 'react';
import {X, Check} from 'lucide-react';
import {ColoringPageId, PAPER_OPTIONS, PaperId} from '../types';
import {COLORING_PAGES, getColoringPageSvgUrl} from '../data/coloringPages';

interface PaperDrawerProps {
  open: boolean;
  onClose: () => void;
  paperId: PaperId;
  onSelectPaper: (id: PaperId) => void;
  coloringPageId: ColoringPageId;
  onSelectColoringPage: (id: ColoringPageId) => void;
}

export const PaperDrawer: React.FC<PaperDrawerProps> = ({
  open,
  onClose,
  paperId,
  onSelectPaper,
  coloringPageId,
  onSelectColoringPage,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed-bottom-sheet z-40 flex justify-center px-3 pb-3 pointer-events-none"
      role="dialog"
      aria-label="Papers and Coloring Pages"
    >
      <div
        className="pointer-events-auto w-full max-w-4xl rounded-3xl bg-[#FFFDF8] border border-[#E6DEC8] shadow-2xl p-4"
        style={{animation: 'drawerSlideUp 180ms cubic-bezier(0.16, 1, 0.3, 1)'}}
      >
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold text-xl text-[#3C352E]">
            Paper &amp; Coloring Pages
          </h2>
          <button
            onClick={onClose}
            aria-label="Close paper picker"
            className="tactile-btn min-w-[46px] min-h-[46px] rounded-2xl bg-[#F3EFE6] hover:bg-[#E6DFD1] flex items-center justify-center text-[#3C352E] cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Paper Color Row */}
        <div className="mb-4">
          <div className="text-xs font-bold text-[#7A6F62] mb-2">
            Choose paper
          </div>
          <div className="paper-grid">
            {PAPER_OPTIONS.map((p) => {
              const active = p.id === paperId;
              return (
                <button
                  key={p.id}
                  onClick={() => onSelectPaper(p.id)}
                  className={`tactile-btn relative h-14 rounded-2xl flex items-center justify-center font-display font-medium text-sm cursor-pointer border-2 transition-colors ${
                    active ? 'border-[#3B82F6] shadow-sm' : 'border-[#E2DAC8]'
                  }`}
                  style={{
                    background: p.gradient
                      ? `linear-gradient(180deg, ${p.gradient[0]}, ${p.gradient[1]})`
                      : p.bg,
                    color: p.isDark ? '#F5F0E6' : '#3C352E',
                  }}
                >
                  <span>{p.label}</span>
                  {active && (
                    <span
                      className="w-6 h-6 rounded-full bg-[#3B82F6] text-white flex items-center justify-center shadow"
                      style={{position: 'absolute', top: '-6px', right: '-6px'}}
                    >
                      <Check className="w-3.5 h-3.5" strokeWidth={3} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Coloring Page Row */}
        <div>
          <div className="text-xs font-bold text-[#7A6F62] mb-2">
            Coloring pages
          </div>
          <div className="coloring-grid">
            {COLORING_PAGES.map((page) => {
              const active = page.id === coloringPageId;
              return (
                <button
                  key={page.id}
                  onClick={() => onSelectColoringPage(page.id)}
                  className={`tactile-btn relative rounded-2xl flex flex-col items-center justify-center p-1.5 cursor-pointer border-2 ${
                    active
                      ? 'border-[#3B82F6] bg-[#EFF6FF]'
                      : 'border-[#E5DEC9] bg-[#FFFFFF] hover:bg-[#FAF6EC]'
                  }`}
                  style={{height: '82px'}}
                >
                  {page.id === 'none' ? (
                    <span className="font-display text-sm font-medium text-[#7A6F62]">
                      Blank
                    </span>
                  ) : (
                    <>
                      <img
                        src={getColoringPageSvgUrl(page, '#3C352E')}
                        alt={page.label}
                        className="w-full object-contain"
                        style={{height: '52px'}}
                        draggable={false}
                      />
                      <span className="text-[11px] font-bold text-[#574D42] leading-none mt-1">
                        {page.label}
                      </span>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
