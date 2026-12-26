import React from 'react';
import {Trash2, X} from 'lucide-react';

interface ConfirmClearModalProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ConfirmClearModal: React.FC<ConfirmClearModalProps> = ({
  open,
  onCancel,
  onConfirm,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed-full z-50 flex items-center justify-center p-4"
      style={{backgroundColor: 'rgba(44, 37, 31, 0.55)'}}
      role="dialog"
      aria-label="Start a new page?"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm rounded-3xl bg-[#FFFDF8] border border-[#E6DEC8] shadow-2xl p-6 text-center"
        onClick={(e) => e.stopPropagation()}
        style={{animation: 'drawerSlideUp 180ms cubic-bezier(0.16, 1, 0.3, 1)'}}
      >
        <div className="mx-auto w-16 h-16 rounded-2xl bg-[#FEE2E2] text-[#E11D48] flex items-center justify-center mb-3">
          <Trash2 className="w-8 h-8" />
        </div>
        <h2 className="font-display font-bold text-2xl text-[#3C352E] mb-1.5">
          Start a new picture?
        </h2>
        <p className="text-sm font-semibold text-[#7A6F62] mb-5">
          This will clear the page so you can draw something new!
        </p>

        <div className="flex flex-col v-space-2-5">
          <button
            onClick={onCancel}
            className="tactile-btn min-h-[54px] w-full rounded-2xl bg-[#2BB673] hover:bg-[#239F63] text-white font-display font-semibold text-lg flex items-center justify-center h-space-2 shadow-sm cursor-pointer"
          >
            <X className="w-5 h-5" />
            <span>Keep Drawing!</span>
          </button>
          <button
            onClick={onConfirm}
            className="tactile-btn min-h-[50px] w-full rounded-2xl bg-[#FEE2E2] hover:bg-[#FECACA] text-[#DC2626] font-display font-semibold text-base flex items-center justify-center h-space-2 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>Yes, New Page</span>
          </button>
        </div>
      </div>
    </div>
  );
};
