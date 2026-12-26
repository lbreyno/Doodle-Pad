import React, {useState} from 'react';
import {Download, Plus, Trash2, X, Share} from 'lucide-react';
import {SavedArtwork} from '../types';
import {usePWAInstall} from '../hooks/usePWAInstall';

interface GalleryModalProps {
  open: boolean;
  onClose: () => void;
  artworks: SavedArtwork[];
  onLoadArtwork: (item: SavedArtwork) => void;
  onDeleteArtwork: (id: string) => void;
  onSaveArtwork: (item: SavedArtwork) => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({
  open,
  onClose,
  artworks,
  onLoadArtwork,
  onDeleteArtwork,
  onSaveArtwork,
}) => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (!open) return null;

  return (
    <div
      className="fixed-full z-50 flex items-center justify-center p-4"
      style={{backgroundColor: 'rgba(44, 37, 31, 0.55)'}}
      role="dialog"
      aria-label="My Art Gallery"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl rounded-3xl bg-[#FFFDF8] border border-[#E6DEC8] shadow-2xl p-5 sm:p-6 flex flex-col"
        style={{
          maxHeight: '88vh',
          animation: 'drawerSlideUp 200ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="mr-3">
            <h2 className="font-display font-bold text-2xl text-[#3C352E]">
              My Art Gallery
            </h2>
            <p className="text-xs font-semibold text-[#7A6F62]">
              {artworks.length === 0
                ? 'Save a picture to hang it on your wall!'
                : `${artworks.length} saved ${artworks.length === 1 ? 'picture' : 'pictures'}`}
            </p>
          </div>

          <div className="flex items-center h-space-2">
            {!isInstalled && isInstallable && (
              <button
                onClick={install}
                className="tactile-btn min-h-[44px] px-4 rounded-2xl bg-[#3B82F6] hover:bg-[#2563EB] text-white font-display font-semibold text-sm flex items-center h-space-2 cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>Add to iPad</span>
              </button>
            )}
            {!isInstalled && !isInstallable && isIOS && (
              <button
                onClick={() => setShowIOSGuide((v) => !v)}
                className="tactile-btn min-h-[44px] px-4 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] font-display font-semibold text-sm flex items-center h-space-2 cursor-pointer whitespace-nowrap"
              >
                <Share className="w-4 h-4" />
                <span>Add to Home</span>
              </button>
            )}
            <button
              onClick={onClose}
              aria-label="Close gallery"
              className="tactile-btn min-w-[46px] min-h-[46px] rounded-2xl bg-[#F3EFE6] hover:bg-[#E7DFCF] flex items-center justify-center text-[#3C352E] cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {showIOSGuide && (
          <div className="mb-4 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] px-4 py-3 text-sm font-semibold text-[#1E3A8A]">
            To use Doodle Pad offline and full-screen like an iPad app: tap Safari&apos;s{' '}
            <strong>Share</strong> button, then tap{' '}
            <strong>Add to Home Screen</strong>.
          </div>
        )}

        {artworks.length === 0 ? (
          <div className="flex-1 min-h-[240px] rounded-2xl bg-[#F6F1E6] border-2 border-dashed border-[#DDD3BF] flex flex-col items-center justify-center p-6 text-center">
            <img
              src="./icon.svg"
              alt=""
              className="w-20 h-20 mb-3 opacity-80"
              draggable={false}
            />
            <p className="font-display font-semibold text-xl text-[#574D42]">
              Your gallery is waiting!
            </p>
            <p className="text-sm font-semibold text-[#8A7E70] mt-1">
              Tap the camera button when you finish a drawing to keep it here.
            </p>
          </div>
        ) : (
          <div className="gallery-grid overflow-y-auto no-scrollbar pb-2">
            {artworks.map((item) => (
              <div
                key={item.id}
                className="group rounded-2xl bg-[#FFFFFF] border border-[#E6DEC8] p-2.5 shadow-sm flex flex-col"
              >
                <button
                  onClick={() => onLoadArtwork(item)}
                  className="w-full rounded-xl overflow-hidden bg-[#F5F1E8] cursor-pointer mb-2"
                  style={{height: '132px'}}
                  aria-label={`Open ${item.title}`}
                >
                  <img
                    src={item.thumbUrl || item.dataUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </button>
                <div className="flex items-center justify-between px-1">
                  <div className="min-w-0 mr-2">
                    <div className="font-display font-semibold text-sm text-[#3C352E] truncate">
                      {item.title}
                    </div>
                    <div className="text-[11px] font-semibold text-[#8A7E70]">
                      {new Date(item.createdAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </div>
                  </div>
                  <div className="flex items-center h-space-1 shrink-0">
                    <button
                      onClick={() => onSaveArtwork(item)}
                      aria-label="Save to photos"
                      className="tactile-btn w-9 h-9 rounded-xl bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#1F8A56] flex items-center justify-center cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDeleteArtwork(item.id)}
                      aria-label="Delete artwork"
                      className="tactile-btn w-9 h-9 rounded-xl bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
