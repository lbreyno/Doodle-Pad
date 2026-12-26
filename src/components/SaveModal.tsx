import React, {useEffect, useState} from 'react';
import {Check, Download, Share2, X, Frame} from 'lucide-react';

interface SaveModalProps {
  open: boolean;
  onClose: () => void;
  artworkDataUrl: string | null;
  framedDataUrl: string | null;
  artistName: string;
  onArtistNameChange: (name: string) => void;
  onSavedFeedback: () => void;
}

function dataUrlToFile(dataUrl: string, filename: string): File | null {
  try {
    const parts = dataUrl.split(',');
    const mimeMatch = parts[0].match(/:(.*?);/);
    const mime = mimeMatch ? mimeMatch[1] : 'image/png';
    const bstr = atob(parts[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, {type: mime});
  } catch {
    return null;
  }
}

export const SaveModal: React.FC<SaveModalProps> = ({
  open,
  onClose,
  artworkDataUrl,
  framedDataUrl,
  artistName,
  onArtistNameChange,
  onSavedFeedback,
}) => {
  const [useFrame, setUseFrame] = useState(true);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [canNativeShare, setCanNativeShare] = useState(false);

  const activeUrl = useFrame ? framedDataUrl || artworkDataUrl : artworkDataUrl;

  useEffect(() => {
    if (!open || !activeUrl) return;
    setStatusMessage(null);
    const file = dataUrlToFile(activeUrl, 'doodle-pad-art.png');
    if (
      file &&
      typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function' &&
      typeof navigator.canShare === 'function'
    ) {
      try {
        setCanNativeShare(navigator.canShare({files: [file]}));
      } catch {
        setCanNativeShare(false);
      }
    } else {
      setCanNativeShare(false);
    }
  }, [open, activeUrl]);

  if (!open || !activeUrl) return null;

  const filename = `doodle-pad-${new Date().toISOString().slice(0, 10)}.png`;

  const triggerDownload = () => {
    const link = document.createElement('a');
    link.href = activeUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setStatusMessage('Saved! Or press & hold the picture to save to Photos.');
    onSavedFeedback();
  };

  const handleSaveToPhotos = async () => {
    const file = dataUrlToFile(activeUrl, filename);
    if (canNativeShare && file) {
      try {
        await navigator.share({
          files: [file],
          title: artistName ? `${artistName}'s Drawing` : 'My Masterpiece',
        });
        setStatusMessage('Shared! Tap "Save Image" to keep in Photos.');
        onSavedFeedback();
        return;
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
      }
    }
    triggerDownload();
  };

  return (
    <div
      className="fixed-full z-50 flex items-center justify-center p-4"
      style={{backgroundColor: 'rgba(44, 37, 31, 0.55)'}}
      role="dialog"
      aria-label="Save your masterpiece"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl bg-[#FFFDF8] border border-[#E6DEC8] shadow-2xl p-5 sm:p-6 overflow-y-auto no-scrollbar"
        style={{
          maxHeight: '92vh',
          animation: 'drawerSlideUp 200ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-2xl text-[#3C352E]">
            My Masterpiece!
          </h2>
          <button
            onClick={onClose}
            aria-label="Close save dialog"
            className="tactile-btn min-w-[46px] min-h-[46px] rounded-2xl bg-[#F3EFE6] hover:bg-[#E7E0D2] flex items-center justify-center text-[#3C352E] cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Preview Image (press-and-hold directly on iPad Safari 12+ to Save to Photos!) */}
        <div className="rounded-2xl bg-[#EFE9DC] p-3 mb-4 flex items-center justify-center">
          <img
            src={activeUrl}
            alt="Your finished artwork"
            className="w-auto max-w-full rounded-xl shadow-md"
            style={{
              maxHeight: '42vh',
              WebkitTouchCallout: 'default',
              WebkitUserSelect: 'auto',
              userSelect: 'auto',
            }}
          />
        </div>

        {/* Frame toggle & optional kid's name */}
        <div className="flex flex-wrap items-center mb-4">
          <button
            onClick={() => setUseFrame((v) => !v)}
            className={`tactile-btn min-h-[46px] px-4 mr-2.5 mb-2 rounded-2xl font-display font-medium text-sm flex items-center h-space-2 border-2 cursor-pointer whitespace-nowrap ${
              useFrame
                ? 'bg-[#EFF6FF] border-[#3B82F6] text-[#1D4ED8]'
                : 'bg-[#F8F4EB] border-[#E5DEC9] text-[#574D42]'
            }`}
          >
            <Frame className="w-4 h-4" />
            <span>{useFrame ? 'Gallery Frame On' : 'Add Gallery Frame'}</span>
          </button>

          {useFrame && (
            <input
              type="text"
              value={artistName}
              onChange={(e) => onArtistNameChange(e.target.value.slice(0, 22))}
              placeholder="Artist name (optional)"
              aria-label="Artist name"
              className="flex-1 min-w-[160px] min-h-[46px] mb-2 px-4 rounded-2xl bg-[#F8F4EB] border-2 border-[#E5DEC9] focus:border-[#3B82F6] focus:outline-none text-base font-semibold text-[#3C352E] placeholder:text-[#9A8E80]"
            />
          )}
        </div>

        {/* Primary Actions */}
        <div className="flex flex-col sm:flex-row">
          <button
            onClick={handleSaveToPhotos}
            className="tactile-btn flex-1 min-h-[54px] px-5 mb-2 sm:mb-0 rounded-2xl bg-[#2BB673] hover:bg-[#239E62] text-white font-display font-semibold text-lg flex items-center justify-center h-space-2 shadow-md cursor-pointer"
          >
            {canNativeShare ? (
              <>
                <Share2 className="w-5 h-5" />
                <span>Save to Photos</span>
              </>
            ) : (
              <>
                <Download className="w-5 h-5" />
                <span>Save to Camera Roll</span>
              </>
            )}
          </button>

          {canNativeShare && (
            <button
              onClick={triggerDownload}
              className="tactile-btn sm:ml-2.5 min-h-[54px] px-5 rounded-2xl bg-[#F3EFE6] hover:bg-[#E7DFCF] text-[#3C352E] font-display font-semibold text-base flex items-center justify-center h-space-2 cursor-pointer whitespace-nowrap"
            >
              <Download className="w-5 h-5" />
              <span>Download</span>
            </button>
          )}
        </div>

        {statusMessage && (
          <div className="mt-3 flex items-center justify-center h-space-2 text-sm font-bold text-[#1F8A56]">
            <Check className="w-4 h-4" strokeWidth={3} />
            <span>{statusMessage}</span>
          </div>
        )}

        <p className="mt-3 text-center text-xs font-semibold text-[#7A6F62]">
          Also saved to your Art Gallery. On iPad, press and hold the picture above to tap &ldquo;Save Image&rdquo; straight into your Camera Roll!
        </p>
      </div>
    </div>
  );
};
