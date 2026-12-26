/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  Camera,
  FileImage,
  Images,
  Palette,
  Redo2,
  Sparkles,
  Sticker,
  Trash2,
  Undo2,
  Volume2,
  VolumeX,
  FlipHorizontal2,
  Grid2x2,
} from 'lucide-react';
import {
  ActiveSticker,
  BRUSH_SIZES,
  BrushSizeId,
  ColoringPageId,
  PALETTE_COLORS,
  PAPER_OPTIONS,
  PaperId,
  SavedArtwork,
  StickerDef,
  SymmetryMode,
  ToolId,
} from './types';
import {soundEngine} from './utils/soundEngine';
import {DrawPoint, drawBrushSegment, floodFillCanvas} from './utils/brushes';
import {drawPaperBackground} from './utils/paperTextures';
import {deleteArtwork, listArtworks, saveArtwork} from './utils/galleryStore';
import {getStickerById, getStickerSvgString} from './data/stickers';
import {COLORING_PAGES, getColoringPageSvgUrl} from './data/coloringPages';
import {ToolIcon} from './components/ToolIcon';
import {StickerDrawer} from './components/StickerDrawer';
import {PaperDrawer} from './components/PaperDrawer';
import {ActiveStickerOverlay} from './components/ActiveStickerOverlay';
import {SaveModal} from './components/SaveModal';
import {GalleryModal} from './components/GalleryModal';
import {ConfirmClearModal} from './components/ConfirmClearModal';
import {ConfettiBurst} from './components/ConfettiBurst';

const TOOL_LIST: Array<{id: ToolId; label: string}> = [
  {id: 'crayon', label: 'Crayon'},
  {id: 'marker', label: 'Marker'},
  {id: 'paint', label: 'Paint'},
  {id: 'rainbow', label: 'Rainbow'},
  {id: 'glitter', label: 'Glitter'},
  {id: 'spray', label: 'Spray'},
  {id: 'bucket', label: 'Fill'},
  {id: 'eraser', label: 'Eraser'},
];

const MAX_HISTORY = 20;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export default function App() {
  const [tool, setTool] = useState<ToolId>('crayon');
  const [color, setColor] = useState<string>(PALETTE_COLORS[0].hex);
  const [sizeId, setSizeId] = useState<BrushSizeId>('medium');
  const [symmetry, setSymmetry] = useState<SymmetryMode>('off');
  const [paperId, setPaperId] = useState<PaperId>('cream');
  const [coloringPageId, setColoringPageId] = useState<ColoringPageId>('none');
  const [soundOn, setSoundOn] = useState<boolean>(true);

  const [stickerDrawerOpen, setStickerDrawerOpen] = useState(false);
  const [paperDrawerOpen, setPaperDrawerOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [clearModalOpen, setClearModalOpen] = useState(false);
  const [saveModalOpen, setSaveModalOpen] = useState(false);

  const [activeSticker, setActiveSticker] = useState<ActiveSticker | null>(null);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [artworks, setArtworks] = useState<SavedArtwork[]>([]);
  const [savedCleanUrl, setSavedCleanUrl] = useState<string | null>(null);
  const [savedFramedUrl, setSavedFramedUrl] = useState<string | null>(null);
  const [artistName, setArtistName] = useState<string>(() => {
    try {
      return localStorage.getItem('doodle-table-artist') || '';
    } catch {
      return '';
    }
  });

  const [confettiKey, setConfettiKey] = useState(0);
  const [confettiIntensity, setConfettiIntensity] = useState<'small' | 'big'>('big');
  const [confettiOrigin, setConfettiOrigin] = useState<{x: number; y: number} | undefined>(
    undefined
  );
  const [flashing, setFlashing] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const paperCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const paintCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const customColorInputRef = useRef<HTMLInputElement | null>(null);

  // Live refs for smooth 60fps drawing across Touch, Mouse, and Pointer events
  const isDrawingRef = useRef(false);
  const activePointerIdRef = useRef<number | null>(null);
  const lastPointRef = useRef<DrawPoint | null>(null);
  const rainbowHueRef = useRef(0);
  const toolRef = useRef(tool);
  const colorRef = useRef(color);
  const sizeRef = useRef(BRUSH_SIZES[sizeId].px);
  const symmetryRef = useRef(symmetry);
  const stickerDrawerOpenRef = useRef(stickerDrawerOpen);
  const paperDrawerOpenRef = useRef(paperDrawerOpen);
  const activeStickerRef = useRef(activeSticker);
  const activeColoringPageRef = useRef(COLORING_PAGES[0]);

  const historyRef = useRef<string[]>([]);
  const redoRef = useRef<string[]>([]);

  useEffect(() => {
    toolRef.current = tool;
  }, [tool]);
  useEffect(() => {
    colorRef.current = color;
  }, [color]);
  useEffect(() => {
    sizeRef.current = BRUSH_SIZES[sizeId].px;
  }, [sizeId]);
  useEffect(() => {
    symmetryRef.current = symmetry;
  }, [symmetry]);
  useEffect(() => {
    stickerDrawerOpenRef.current = stickerDrawerOpen;
  }, [stickerDrawerOpen]);
  useEffect(() => {
    paperDrawerOpenRef.current = paperDrawerOpen;
  }, [paperDrawerOpen]);
  useEffect(() => {
    activeStickerRef.current = activeSticker;
  }, [activeSticker]);

  useEffect(() => {
    soundEngine.setEnabled(soundOn);
  }, [soundOn]);

  useEffect(() => {
    try {
      localStorage.setItem('doodle-table-artist', artistName);
    } catch {
      // ignore
    }
  }, [artistName]);

  const activePaper =
    PAPER_OPTIONS.find((p) => p.id === paperId) || PAPER_OPTIONS[0];
  const activeColoringPage =
    COLORING_PAGES.find((c) => c.id === coloringPageId) || COLORING_PAGES[0];
  activeColoringPageRef.current = activeColoringPage;

  // Set exact --app-height for Safari 12.1 (no 100dvh support)
  useEffect(() => {
    const updateAppHeight = () => {
      document.documentElement.style.setProperty(
        '--app-height',
        `${window.innerHeight}px`
      );
    };
    updateAppHeight();
    window.addEventListener('resize', updateAppHeight);
    window.addEventListener('orientationchange', updateAppHeight);
    return () => {
      window.removeEventListener('resize', updateAppHeight);
      window.removeEventListener('orientationchange', updateAppHeight);
    };
  }, []);

  // Load saved Art Gallery items once on mount
  useEffect(() => {
    listArtworks().then(setArtworks);
  }, []);

  const redrawPaper = useCallback(() => {
    const canvas = paperCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawPaperBackground(ctx, canvas.width, canvas.height, activePaper);
  }, [activePaper]);

  const pushHistorySnapshot = useCallback(() => {
    const paint = paintCanvasRef.current;
    if (!paint) return;
    try {
      const snap = paint.toDataURL('image/png');
      const stack = historyRef.current;
      if (stack.length > 0 && stack[stack.length - 1] === snap) return;
      stack.push(snap);
      if (stack.length > MAX_HISTORY) {
        stack.shift();
      }
      redoRef.current = [];
      setCanUndo(stack.length > 1);
      setCanRedo(false);
    } catch {
      // ignore snapshot errors
    }
  }, []);

  // Size both canvases crisply with Safari 12.1 safe ResizeObserver fallback
  useEffect(() => {
    const stage = stageRef.current;
    const paper = paperCanvasRef.current;
    const paint = paintCanvasRef.current;
    if (!stage || !paper || !paint) return;

    const resizeCanvases = () => {
      const rect = stage.getBoundingClientRect();
      if (rect.width < 40 || rect.height < 40) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = Math.round(rect.width * dpr);
      const nextH = Math.round(rect.height * dpr);

      if (paper.width === nextW && paper.height === nextH) return;

      let backup: HTMLCanvasElement | null = null;
      if (paint.width > 0 && paint.height > 0 && historyRef.current.length > 0) {
        backup = document.createElement('canvas');
        backup.width = paint.width;
        backup.height = paint.height;
        const bctx = backup.getContext('2d');
        if (bctx) bctx.drawImage(paint, 0, 0);
      }

      paper.width = nextW;
      paper.height = nextH;
      paint.width = nextW;
      paint.height = nextH;

      const paperCtx = paper.getContext('2d');
      if (paperCtx) {
        drawPaperBackground(paperCtx, nextW, nextH, activePaper);
      }

      if (backup) {
        const paintCtx = paint.getContext('2d');
        if (paintCtx) {
          paintCtx.drawImage(backup, 0, 0, nextW, nextH);
        }
      } else if (historyRef.current.length === 0) {
        pushHistorySnapshot();
      }
    };

    resizeCanvases();
    const timer = setTimeout(resizeCanvases, 120);

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resizeCanvases);
      ro.observe(stage);
    }

    const onWinResize = () => {
      setTimeout(resizeCanvases, 60);
    };
    window.addEventListener('resize', onWinResize);
    window.addEventListener('orientationchange', onWinResize);

    return () => {
      clearTimeout(timer);
      if (ro) ro.disconnect();
      window.removeEventListener('resize', onWinResize);
      window.removeEventListener('orientationchange', onWinResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    redrawPaper();
  }, [redrawPaper]);

  const fireConfetti = useCallback(
    (intensity: 'small' | 'big' = 'big', origin?: {x: number; y: number}) => {
      setConfettiIntensity(intensity);
      setConfettiOrigin(origin);
      setConfettiKey((k) => k + 1);
    },
    []
  );

  const restoreSnapshot = useCallback((dataUrl: string) => {
    const paint = paintCanvasRef.current;
    if (!paint) return;
    const ctx = paint.getContext('2d');
    if (!ctx) return;
    loadImage(dataUrl).then((img) => {
      ctx.clearRect(0, 0, paint.width, paint.height);
      ctx.drawImage(img, 0, 0, paint.width, paint.height);
    });
  }, []);

  // Stamp the active floating sticker permanently onto the paint canvas
  const stampActiveSticker = useCallback(
    async (withCelebration = true): Promise<void> => {
      const current = activeStickerRef.current;
      if (!current) return;
      const paint = paintCanvasRef.current;
      const stage = stageRef.current;
      const def = getStickerById(current.stickerId);
      if (!paint || !stage || !def) {
        setActiveSticker(null);
        return;
      }

      const ctx = paint.getContext('2d');
      if (!ctx) return;

      const stageRect = stage.getBoundingClientRect();
      const dprX = paint.width / Math.max(1, stageRect.width);
      const dprY = paint.height / Math.max(1, stageRect.height);

      const svgStr = getStickerSvgString(def, true);
      const url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgStr)}`;
      try {
        const img = await loadImage(url);
        const cx = current.x * paint.width;
        const cy = current.y * paint.height;
        const drawSize = current.size * ((dprX + dprY) / 2);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((current.rotation * Math.PI) / 180);
        if (current.flipX) ctx.scale(-1, 1);
        ctx.drawImage(img, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
        ctx.restore();

        pushHistorySnapshot();
        if (withCelebration) {
          soundEngine.playStamp();
          fireConfetti('small', {
            x: stageRect.left + current.x * stageRect.width,
            y: stageRect.top + current.y * stageRect.height,
          });
        }
      } catch {
        // ignore image decode errors
      }
      setActiveSticker(null);
    },
    [pushHistorySnapshot, fireConfetti]
  );

  // Unified low-level drawing pipeline used by BOTH PointerEvents (iOS 13+) and Touch/Mouse events (iPadOS 12.5.8!)
  const startDrawAt = useCallback(
    async (clientX: number, clientY: number, pressure = 0.78) => {
      soundEngine.unlock();
      if (stickerDrawerOpenRef.current) setStickerDrawerOpen(false);
      if (paperDrawerOpenRef.current) setPaperDrawerOpen(false);

      if (activeStickerRef.current) {
        await stampActiveSticker(true);
        return false;
      }

      const canvas = paintCanvasRef.current;
      if (!canvas) return false;
      const ctx = canvas.getContext('2d');
      if (!ctx) return false;

      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / Math.max(1, rect.width);
      const scaleY = canvas.height / Math.max(1, rect.height);
      const pt: DrawPoint = {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY,
        pressure,
      };

      const currentTool = toolRef.current;

      if (currentTool === 'bucket') {
        soundEngine.playSplash();
        let barrierData: Uint8ClampedArray | undefined;
        const page = activeColoringPageRef.current;
        if (page.id !== 'none') {
          try {
            const lineUrl = getColoringPageSvgUrl(page, '#000000');
            const lineImg = await loadImage(lineUrl);
            const maskCanvas = document.createElement('canvas');
            maskCanvas.width = canvas.width;
            maskCanvas.height = canvas.height;
            const mctx = maskCanvas.getContext('2d');
            if (mctx) {
              const availW = canvas.width * 0.94;
              const availH = canvas.height * 0.94;
              const scale = Math.min(availW / 800, availH / 600);
              const dw = 800 * scale;
              const dh = 600 * scale;
              mctx.drawImage(
                lineImg,
                (canvas.width - dw) / 2,
                (canvas.height - dh) / 2,
                dw,
                dh
              );
              barrierData = mctx.getImageData(
                0,
                0,
                canvas.width,
                canvas.height
              ).data;
            }
          } catch {
            // proceed without mask
          }
        }
        const fillDone = floodFillCanvas(
          ctx,
          pt.x,
          pt.y,
          colorRef.current,
          42,
          barrierData
        );
        if (fillDone) {
          pushHistorySnapshot();
        }
        return false;
      }

      isDrawingRef.current = true;
      lastPointRef.current = pt;
      soundEngine.startStroke(currentTool);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      rainbowHueRef.current = drawBrushSegment(
        ctx,
        pt,
        {x: pt.x + 0.1, y: pt.y + 0.1, pressure: pt.pressure},
        canvas.width,
        canvas.height,
        {
          tool: currentTool,
          color: colorRef.current,
          size: sizeRef.current * dpr,
          symmetry: symmetryRef.current,
          rainbowHue: rainbowHueRef.current,
        }
      );
      return true;
    },
    [stampActiveSticker, pushHistorySnapshot]
  );

  const moveDrawAt = useCallback(
    (clientX: number, clientY: number, pressure = 0.78) => {
      if (!isDrawingRef.current) return;
      const canvas = paintCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx || !lastPointRef.current) return;

      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / Math.max(1, rect.width);
      const scaleY = canvas.height / Math.max(1, rect.height);
      const pt: DrawPoint = {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY,
        pressure,
      };
      const prev = lastPointRef.current;
      const speed = Math.hypot(pt.x - prev.x, pt.y - prev.y);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      rainbowHueRef.current = drawBrushSegment(
        ctx,
        prev,
        pt,
        canvas.width,
        canvas.height,
        {
          tool: toolRef.current,
          color: colorRef.current,
          size: sizeRef.current * dpr,
          symmetry: symmetryRef.current,
          rainbowHue: rainbowHueRef.current,
        }
      );

      soundEngine.updateStroke(toolRef.current, speed);
      lastPointRef.current = pt;
    },
    []
  );

  const endDraw = useCallback(() => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    activePointerIdRef.current = null;
    lastPointRef.current = null;
    soundEngine.stopStroke();
    pushHistorySnapshot();
  }, [pushHistorySnapshot]);

  // Attach native non-passive Touch/Mouse listeners when PointerEvent isn't available (iPadOS 12.5.8!),
  // or PointerEvent listeners on iOS 13+ / modern desktops for Apple Pencil pressure support.
  useEffect(() => {
    const canvas = paintCanvasRef.current;
    if (!canvas) return;

    const hasPointer = typeof window !== 'undefined' && 'PointerEvent' in window;

    if (hasPointer) {
      const onPointerDown = (e: PointerEvent) => {
        if (isDrawingRef.current) return;
        e.preventDefault();
        activePointerIdRef.current = e.pointerId;
        if (typeof canvas.setPointerCapture === 'function') {
          try {
            canvas.setPointerCapture(e.pointerId);
          } catch {
            // ignore
          }
        }
        const p = e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : 0.78;
        startDrawAt(e.clientX, e.clientY, p);
      };
      const onPointerMove = (e: PointerEvent) => {
        if (!isDrawingRef.current || e.pointerId !== activePointerIdRef.current) {
          return;
        }
        e.preventDefault();
        const p = e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : 0.78;
        moveDrawAt(e.clientX, e.clientY, p);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (e.pointerId !== activePointerIdRef.current) return;
        endDraw();
      };

      canvas.addEventListener('pointerdown', onPointerDown, {passive: false});
      canvas.addEventListener('pointermove', onPointerMove, {passive: false});
      canvas.addEventListener('pointerup', onPointerUp);
      canvas.addEventListener('pointercancel', onPointerUp);
      canvas.addEventListener('pointerleave', onPointerUp);

      return () => {
        canvas.removeEventListener('pointerdown', onPointerDown);
        canvas.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerup', onPointerUp);
        canvas.removeEventListener('pointercancel', onPointerUp);
        canvas.removeEventListener('pointerleave', onPointerUp);
      };
    }

    // Legacy iPadOS 12.5.8 fallback (Safari 12.1 has NO PointerEvent!)
    let activeTouchId: number | null = null;
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 0 || isDrawingRef.current) return;
      e.preventDefault();
      const t = e.touches[0];
      activeTouchId = t.identifier;
      const force =
        typeof (t as Touch & {force?: number}).force === 'number' &&
        (t as Touch & {force?: number}).force! > 0
          ? (t as Touch & {force?: number}).force!
          : 0.78;
      startDrawAt(t.clientX, t.clientY, force);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!isDrawingRef.current || activeTouchId === null) return;
      e.preventDefault();
      for (let i = 0; i < e.touches.length; i++) {
        const t = e.touches[i];
        if (t.identifier === activeTouchId) {
          const force =
            typeof (t as Touch & {force?: number}).force === 'number' &&
            (t as Touch & {force?: number}).force! > 0
              ? (t as Touch & {force?: number}).force!
              : 0.78;
          moveDrawAt(t.clientX, t.clientY, force);
          break;
        }
      }
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (activeTouchId === null) return;
      let stillActive = false;
      for (let i = 0; i < e.touches.length; i++) {
        if (e.touches[i].identifier === activeTouchId) {
          stillActive = true;
          break;
        }
      }
      if (!stillActive) {
        activeTouchId = null;
        endDraw();
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      if (e.button !== 0 || isDrawingRef.current) return;
      startDrawAt(e.clientX, e.clientY, 0.78);
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!isDrawingRef.current) return;
      moveDrawAt(e.clientX, e.clientY, 0.78);
    };
    const onMouseUp = () => {
      endDraw();
    };

    canvas.addEventListener('touchstart', onTouchStart, {passive: false});
    canvas.addEventListener('touchmove', onTouchMove, {passive: false});
    canvas.addEventListener('touchend', onTouchEnd);
    canvas.addEventListener('touchcancel', onTouchEnd);
    canvas.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
      canvas.removeEventListener('touchcancel', onTouchEnd);
      canvas.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [startDrawAt, moveDrawAt, endDraw]);

  const handleUndo = () => {
    if (activeSticker) {
      setActiveSticker(null);
      soundEngine.playUndo();
      return;
    }
    const stack = historyRef.current;
    if (stack.length <= 1) return;
    soundEngine.playUndo();
    const current = stack.pop()!;
    redoRef.current.push(current);
    restoreSnapshot(stack[stack.length - 1]);
    setCanUndo(stack.length > 1);
    setCanRedo(redoRef.current.length > 0);
  };

  const handleRedo = () => {
    const stack = redoRef.current;
    if (stack.length === 0) return;
    soundEngine.playRedo();
    const next = stack.pop()!;
    historyRef.current.push(next);
    restoreSnapshot(next);
    setCanUndo(historyRef.current.length > 1);
    setCanRedo(stack.length > 0);
  };

  const handleClearConfirmed = () => {
    setClearModalOpen(false);
    setActiveSticker(null);
    const paint = paintCanvasRef.current;
    if (paint) {
      const ctx = paint.getContext('2d');
      if (ctx) ctx.clearRect(0, 0, paint.width, paint.height);
    }
    soundEngine.playClear();
    pushHistorySnapshot();
  };

  const handleSelectTool = (nextTool: ToolId) => {
    soundEngine.unlock();
    soundEngine.playTap();
    if (activeSticker) {
      stampActiveSticker(false);
    }
    setTool(nextTool);
    setStickerDrawerOpen(false);
    setPaperDrawerOpen(false);
  };

  const handleSelectColor = (hex: string, idx: number) => {
    soundEngine.unlock();
    soundEngine.playColorPick(idx);
    setColor(hex);
    if (tool === 'eraser') {
      setTool('crayon');
    }
  };

  const handleCycleSymmetry = () => {
    soundEngine.unlock();
    soundEngine.playTap();
    setSymmetry((prev) =>
      prev === 'off' ? 'mirror' : prev === 'mirror' ? 'quad' : 'off'
    );
  };

  const handleAddSticker = async (def: StickerDef) => {
    soundEngine.unlock();
    if (activeSticker) {
      await stampActiveSticker(false);
    }
    soundEngine.playStickerPop();
    const jitterX = 0.42 + Math.random() * 0.16;
    const jitterY = 0.38 + Math.random() * 0.16;
    setActiveSticker({
      uid: `${def.id}-${Date.now()}`,
      stickerId: def.id,
      x: jitterX,
      y: jitterY,
      size: 132,
      rotation: 0,
      flipX: false,
      popKey: Date.now(),
    });
    setStickerDrawerOpen(false);
  };

  const buildExportImages = useCallback(
    async (
      name: string
    ): Promise<{cleanUrl: string; framedUrl: string; thumbUrl: string}> => {
      const paper = paperCanvasRef.current!;
      const paint = paintCanvasRef.current!;
      const w = paper.width;
      const h = paper.height;

      const cleanCanvas = document.createElement('canvas');
      cleanCanvas.width = w;
      cleanCanvas.height = h;
      const cctx = cleanCanvas.getContext('2d')!;

      cctx.drawImage(paper, 0, 0);
      cctx.drawImage(paint, 0, 0);

      if (activeColoringPage.id !== 'none') {
        try {
          const lineUrl = getColoringPageSvgUrl(
            activeColoringPage,
            activePaper.lineColor
          );
          const lineImg = await loadImage(lineUrl);
          cctx.save();
          if (!activePaper.isDark) {
            cctx.globalCompositeOperation = 'multiply';
          }
          cctx.globalAlpha = activePaper.isDark ? 0.85 : 0.92;
          const scale = Math.min((w * 0.94) / 800, (h * 0.94) / 600);
          const dw = 800 * scale;
          const dh = 600 * scale;
          cctx.drawImage(lineImg, (w - dw) / 2, (h - dh) / 2, dw, dh);
          cctx.restore();
        } catch {
          // ignore
        }
      }

      const cleanUrl = cleanCanvas.toDataURL('image/png');

      // Polaroid Gallery Frame version
      const pad = Math.round(Math.min(w, h) * 0.055);
      const bottomPad = Math.round(Math.min(w, h) * 0.13);
      const framedCanvas = document.createElement('canvas');
      framedCanvas.width = w + pad * 2;
      framedCanvas.height = h + pad + bottomPad;
      const fctx = framedCanvas.getContext('2d')!;

      fctx.fillStyle = '#FFFDF7';
      fctx.fillRect(0, 0, framedCanvas.width, framedCanvas.height);

      fctx.strokeStyle = '#E5DCCB';
      fctx.lineWidth = Math.max(2, Math.round(w * 0.002));
      fctx.strokeRect(pad - 2, pad - 2, w + 4, h + 4);

      fctx.drawImage(cleanCanvas, pad, pad);

      const dateStr = new Date().toLocaleDateString(undefined, {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      });
      const caption = name.trim()
        ? `${name.trim()}'s Masterpiece`
        : 'Doodle Pad Masterpiece';
      const fontSize = Math.max(22, Math.round(bottomPad * 0.34));
      fctx.fillStyle = '#3C352E';
      fctx.font = `600 ${fontSize}px Fredoka, ui-rounded, sans-serif`;
      fctx.textBaseline = 'middle';
      fctx.textAlign = 'left';
      fctx.fillText(caption, pad, pad + h + bottomPad * 0.48);

      fctx.fillStyle = '#8A7E70';
      fctx.font = `600 ${Math.round(fontSize * 0.65)}px Nunito, ui-rounded, sans-serif`;
      fctx.textAlign = 'right';
      fctx.fillText(dateStr, pad + w, pad + h + bottomPad * 0.49);

      const framedUrl = framedCanvas.toDataURL('image/png');

      const thumbCanvas = document.createElement('canvas');
      const tw = 360;
      const th = Math.round((h / Math.max(1, w)) * tw);
      thumbCanvas.width = tw;
      thumbCanvas.height = th;
      const tctx = thumbCanvas.getContext('2d')!;
      tctx.drawImage(cleanCanvas, 0, 0, tw, th);
      const thumbUrl = thumbCanvas.toDataURL('image/jpeg', 0.8);

      return {cleanUrl, framedUrl, thumbUrl};
    },
    [activeColoringPage, activePaper]
  );

  useEffect(() => {
    if (!saveModalOpen) return;
    const t = setTimeout(() => {
      buildExportImages(artistName).then(({cleanUrl, framedUrl}) => {
        setSavedCleanUrl(cleanUrl);
        setSavedFramedUrl(framedUrl);
      });
    }, 120);
    return () => clearTimeout(t);
  }, [artistName, saveModalOpen, buildExportImages]);

  const handleOpenSave = async () => {
    soundEngine.unlock();
    setStickerDrawerOpen(false);
    setPaperDrawerOpen(false);
    if (activeSticker) {
      await stampActiveSticker(false);
    }

    setFlashing(true);
    setTimeout(() => setFlashing(false), 320);
    soundEngine.playCameraShutter();
    fireConfetti('big');

    const {cleanUrl, framedUrl, thumbUrl} = await buildExportImages(artistName);
    setSavedCleanUrl(cleanUrl);
    setSavedFramedUrl(framedUrl);
    setSaveModalOpen(true);

    const newItem: SavedArtwork = {
      id: `art-${Date.now()}`,
      createdAt: Date.now(),
      dataUrl: cleanUrl,
      thumbUrl,
      title: artistName.trim()
        ? `${artistName.trim()}'s Art`
        : activeColoringPage.id !== 'none'
          ? `${activeColoringPage.label} Coloring`
          : 'My Drawing',
    };
    await saveArtwork(newItem);
    const updated = await listArtworks();
    setArtworks(updated);
  };

  const handleLoadGalleryArtwork = async (item: SavedArtwork) => {
    const paint = paintCanvasRef.current;
    if (!paint) return;
    const ctx = paint.getContext('2d');
    if (!ctx) return;
    setActiveSticker(null);
    setColoringPageId('none');
    const img = await loadImage(item.dataUrl);
    ctx.clearRect(0, 0, paint.width, paint.height);
    ctx.drawImage(img, 0, 0, paint.width, paint.height);
    pushHistorySnapshot();
    soundEngine.playStickerPop();
    setGalleryOpen(false);
  };

  const handleDeleteGalleryArtwork = async (id: string) => {
    soundEngine.playTrashSticker();
    await deleteArtwork(id);
    const updated = await listArtworks();
    setArtworks(updated);
  };

  const handleSaveGalleryItem = (item: SavedArtwork) => {
    soundEngine.playTap();
    const link = document.createElement('a');
    link.href = item.dataUrl;
    link.download = `doodle-pad-${new Date(item.createdAt).toISOString().slice(0, 10)}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="app-root art-table-surface select-none">
      {/* Camera flash overlay on save */}
      {flashing && (
        <div
          className="fixed-full z-[95] bg-white pointer-events-none"
          style={{animation: 'cameraFlash 320ms ease-out forwards'}}
        />
      )}

      {/* Confetti celebration overlay */}
      <ConfettiBurst
        triggerKey={confettiKey}
        intensity={confettiIntensity}
        origin={confettiOrigin}
      />

      {/* TOP STUDIO BAR */}
      <header className="shrink-0 h-16 px-3 sm:px-4 flex items-center justify-between z-30">
        {/* Brand */}
        <div className="flex items-center h-space-2 shrink-0 mr-2">
          <img
            src="./icon.svg"
            alt=""
            className="w-9 h-9 rounded-xl shadow-sm"
            draggable={false}
          />
          <span className="hidden md:inline font-display font-bold text-xl tracking-tight text-[#3C352E] whitespace-nowrap">
            Doodle Pad
          </span>
        </div>

        {/* Center creative actions */}
        <div className="flex items-center h-space-1-5 bg-[#FFFDF8] border border-[#E5DEC9] rounded-2xl p-1 shadow-sm overflow-x-auto no-scrollbar mr-2">
          <button
            onClick={handleUndo}
            disabled={!canUndo && !activeSticker}
            aria-label="Undo"
            title="Undo"
            className="tactile-btn min-w-[44px] min-h-[44px] px-2 rounded-xl flex items-center justify-center text-[#3C352E] hover:bg-[#F3EFE6] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
          >
            <Undo2 className="w-5 h-5" strokeWidth={2.5} />
          </button>
          <button
            onClick={handleRedo}
            disabled={!canRedo}
            aria-label="Redo"
            title="Redo"
            className="tactile-btn min-w-[44px] min-h-[44px] px-2 rounded-xl flex items-center justify-center text-[#3C352E] hover:bg-[#F3EFE6] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
          >
            <Redo2 className="w-5 h-5" strokeWidth={2.5} />
          </button>

          <div className="w-px h-7 bg-[#E5DEC9] mx-0.5 shrink-0" />

          {/* Mirror / Kaleidoscope Symmetry Toggle */}
          <button
            onClick={handleCycleSymmetry}
            aria-label={`Mirror mode: ${symmetry}`}
            title="Mirror magic"
            className={`tactile-btn min-h-[44px] px-2.5 sm:px-3 rounded-xl flex items-center h-space-1-5 font-display font-semibold text-sm cursor-pointer whitespace-nowrap shrink-0 ${
              symmetry === 'off'
                ? 'text-[#574D42] hover:bg-[#F3EFE6]'
                : 'bg-[#8B5CF6] text-white shadow-sm'
            }`}
          >
            {symmetry === 'quad' ? (
              <Grid2x2 className="w-5 h-5" />
            ) : symmetry === 'mirror' ? (
              <FlipHorizontal2 className="w-5 h-5" />
            ) : (
              <Sparkles className="w-5 h-5" />
            )}
            <span className="hidden sm:inline">
              {symmetry === 'off'
                ? 'Mirror'
                : symmetry === 'mirror'
                  ? 'Mirror 2×'
                  : 'Magic 4×'}
            </span>
          </button>

          {/* Stickers Button */}
          <button
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playTap();
              setPaperDrawerOpen(false);
              setStickerDrawerOpen((v) => !v);
            }}
            aria-label="Open stickers"
            className={`tactile-btn min-h-[44px] px-2.5 sm:px-3.5 rounded-xl flex items-center h-space-1-5 font-display font-semibold text-sm cursor-pointer whitespace-nowrap shrink-0 ${
              stickerDrawerOpen
                ? 'bg-[#FF8A34] text-white shadow-sm'
                : 'bg-[#FFF3E3] text-[#C25A10] hover:bg-[#FFE6C7]'
            }`}
          >
            <Sticker className="w-5 h-5" />
            <span className="hidden sm:inline">Stickers</span>
          </button>

          {/* Papers & Coloring Pages Button */}
          <button
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playTap();
              setStickerDrawerOpen(false);
              setPaperDrawerOpen((v) => !v);
            }}
            aria-label="Papers and coloring pages"
            className={`tactile-btn min-h-[44px] px-2.5 sm:px-3.5 rounded-xl flex items-center h-space-1-5 font-display font-semibold text-sm cursor-pointer whitespace-nowrap shrink-0 ${
              paperDrawerOpen
                ? 'bg-[#3B82F6] text-white shadow-sm'
                : 'bg-[#EFF6FF] text-[#1D4ED8] hover:bg-[#DBEAFE]'
            }`}
          >
            <FileImage className="w-5 h-5" />
            <span className="hidden sm:inline">Pages</span>
          </button>

          <div className="w-px h-7 bg-[#E5DEC9] mx-0.5 shrink-0" />

          {/* Clear / New Page */}
          <button
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playTap();
              setClearModalOpen(true);
            }}
            aria-label="New page"
            title="New page"
            className="tactile-btn min-w-[44px] min-h-[44px] px-2 rounded-xl flex items-center justify-center text-[#DC2626] hover:bg-[#FEE2E2] cursor-pointer shrink-0"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>

        {/* Right actions: Sound, Gallery, Save to Camera Roll */}
        <div className="flex items-center h-space-2 shrink-0">
          <button
            onClick={() => {
              soundEngine.unlock();
              const next = !soundOn;
              setSoundOn(next);
              if (next) {
                setTimeout(() => soundEngine.playTap(), 30);
              }
            }}
            aria-label={soundOn ? 'Mute sounds' : 'Turn sounds on'}
            title={soundOn ? 'Sounds on' : 'Sounds off'}
            className={`tactile-btn min-w-[44px] min-h-[44px] rounded-2xl border flex items-center justify-center cursor-pointer ${
              soundOn
                ? 'bg-[#FFFDF8] border-[#E5DEC9] text-[#3C352E] hover:bg-[#F5EFE2]'
                : 'bg-[#EDE7DA] border-[#DCD3C0] text-[#8A7E70]'
            }`}
          >
            {soundOn ? (
              <Volume2 className="w-5 h-5" />
            ) : (
              <VolumeX className="w-5 h-5" />
            )}
          </button>

          <button
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playTap();
              setStickerDrawerOpen(false);
              setPaperDrawerOpen(false);
              setGalleryOpen(true);
            }}
            aria-label="My Art Gallery"
            title="My Art Gallery"
            className="tactile-btn min-w-[44px] min-h-[44px] px-2.5 rounded-2xl bg-[#FFFDF8] border border-[#E5DEC9] hover:bg-[#F5EFE2] text-[#3C352E] flex items-center justify-center h-space-1-5 cursor-pointer"
          >
            <Images className="w-5 h-5" />
            {artworks.length > 0 && (
              <span className="hidden lg:inline font-display font-semibold text-sm tabular-nums">
                {artworks.length}
              </span>
            )}
          </button>

          <button
            onClick={handleOpenSave}
            aria-label="Save to camera roll"
            className="tactile-btn min-h-[46px] px-3.5 sm:px-5 rounded-2xl bg-[#2BB673] hover:bg-[#239E62] text-white font-display font-semibold text-sm sm:text-base flex items-center h-space-2 shadow-sm cursor-pointer whitespace-nowrap shrink-0"
          >
            <Camera className="w-5 h-5" />
            <span className="hidden sm:inline">Save</span>
          </button>
        </div>
      </header>

      {/* MIDDLE WORKSPACE: Left Crayon Caddy + Large Drawing Sheet */}
      <main className="workspace-row flex-1 min-h-0 px-2.5 sm:px-4 pb-2">
        {/* LEFT TOOL CADDY */}
        <aside
          aria-label="Drawing tools"
          className="tool-caddy shrink-0 bg-[#FFFDF8] border border-[#E5DEC9] rounded-3xl p-1.5 sm:p-2 shadow-sm overflow-x-auto sm:overflow-y-auto no-scrollbar"
        >
          <div className="tool-caddy-tools">
            {TOOL_LIST.map((t) => {
              const active = tool === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => handleSelectTool(t.id)}
                  aria-label={t.label}
                  title={t.label}
                  className={`tactile-btn w-[56px] sm:w-[60px] h-[52px] sm:h-[56px] rounded-2xl flex flex-col items-center justify-center shrink-0 cursor-pointer ${
                    active ? 'tool-active' : 'hover:bg-[#F5F0E5]'
                  }`}
                >
                  <ToolIcon tool={t.id} color={color} size={32} />
                  <span
                    className={`text-[10px] font-bold leading-none mt-0.5 ${
                      active ? 'text-[#9A4A0B]' : 'text-[#7A6F62]'
                    }`}
                  >
                    {t.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 3 Big Visual Brush Size Dots */}
          <div className="tool-caddy-sizes shrink-0">
            {(['small', 'medium', 'large'] as BrushSizeId[]).map((sid) => {
              const cfg = BRUSH_SIZES[sid];
              const active = sizeId === sid;
              return (
                <button
                  key={sid}
                  onClick={() => {
                    soundEngine.unlock();
                    soundEngine.playTap();
                    setSizeId(sid);
                  }}
                  aria-label={`${cfg.label} brush size`}
                  title={`${cfg.label} size`}
                  className={`tactile-btn w-11 h-11 rounded-2xl flex items-center justify-center cursor-pointer ${
                    active ? 'size-active' : 'hover:bg-[#F3EFE6]'
                  }`}
                >
                  <span
                    className="rounded-full"
                    style={{
                      width: `${cfg.dot}px`,
                      height: `${cfg.dot}px`,
                      backgroundColor:
                        tool === 'eraser'
                          ? '#FF9EC2'
                          : color === '#FFFFFF'
                            ? '#D4CDC0'
                            : color,
                    }}
                  />
                </button>
              );
            })}
          </div>
        </aside>

        {/* CENTER DRAWING PAPER STAGE */}
        <section className="flex-1 min-w-0 min-h-0 flex items-center justify-center">
          <div
            ref={stageRef}
            className="paper-sheet-shadow relative w-full h-full overflow-hidden border border-[#E1D8C5] touch-locked"
            style={{backgroundColor: activePaper.bg, borderRadius: '26px'}}
          >
            {/* Layer 1: Tactile paper background */}
            <canvas
              ref={paperCanvasRef}
              className="fill-parent pointer-events-none"
            />

            {/* Layer 2: Interactive paint layer (uses universal Pointer / Touch+Mouse listeners) */}
            <canvas
              ref={paintCanvasRef}
              className="fill-parent touch-locked cursor-crosshair"
            />

            {/* Layer 3: Coloring page outline guide */}
            {activeColoringPage.id !== 'none' && (
              <img
                src={getColoringPageSvgUrl(
                  activeColoringPage,
                  activePaper.lineColor
                )}
                alt=""
                draggable={false}
                className="fill-parent object-contain pointer-events-none select-none"
                style={{
                  padding: '3%',
                  mixBlendMode: activePaper.isDark ? 'normal' : 'multiply',
                  opacity: activePaper.isDark ? 0.85 : 0.9,
                }}
              />
            )}

            {/* Subtle symmetry guide lines */}
            {symmetry !== 'off' && (
              <div className="fill-parent pointer-events-none" aria-hidden="true">
                <div
                  className="border-l-2 border-dashed"
                  style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    left: '50%',
                    marginLeft: '-1px',
                    opacity: 0.35,
                    borderColor: activePaper.isDark ? '#FFFFFF' : '#8B5CF6',
                  }}
                />
                {symmetry === 'quad' && (
                  <div
                    className="border-t-2 border-dashed"
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      top: '50%',
                      marginTop: '-1px',
                      opacity: 0.35,
                      borderColor: activePaper.isDark ? '#FFFFFF' : '#8B5CF6',
                    }}
                  />
                )}
              </div>
            )}

            {/* Layer 4: Active floating die-cut sticker */}
            {activeSticker && (
              <ActiveStickerOverlay
                sticker={activeSticker}
                containerRef={stageRef}
                onChange={setActiveSticker}
                onStamp={() => stampActiveSticker(true)}
                onDuplicate={() => {
                  soundEngine.playStickerPop();
                  stampActiveSticker(false).then(() => {
                    setActiveSticker({
                      ...activeSticker,
                      uid: `${activeSticker.stickerId}-${Date.now()}`,
                      x: Math.min(0.88, activeSticker.x + 0.08),
                      y: Math.min(0.88, activeSticker.y + 0.06),
                      popKey: Date.now(),
                    });
                  });
                }}
                onDelete={() => {
                  soundEngine.playTrashSticker();
                  setActiveSticker(null);
                }}
              />
            )}
          </div>
        </section>
      </main>

      {/* BOTTOM RAINBOW COLOR SWATCH TRAY */}
      <footer className="shrink-0 px-2.5 sm:px-4 pb-2.5 sm:pb-3 pt-0.5 flex items-center justify-center">
        <div className="bg-[#FFFDF8] border border-[#E5DEC9] rounded-3xl px-2.5 py-2 shadow-sm flex items-center h-space-2 overflow-x-auto no-scrollbar max-w-full">
          {PALETTE_COLORS.map((swatch, idx) => {
            const active =
              color.toLowerCase() === swatch.hex.toLowerCase() &&
              tool !== 'eraser';
            return (
              <button
                key={swatch.id}
                onClick={() => handleSelectColor(swatch.hex, idx)}
                aria-label={`${swatch.label} color`}
                title={swatch.label}
                className={`tactile-btn shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full cursor-pointer ${
                  active ? 'swatch-active' : ''
                }`}
                style={{
                  backgroundColor: swatch.hex,
                  border: swatch.ring ? `2px solid ${swatch.ring}` : undefined,
                }}
              />
            );
          })}

          {/* Custom Color Wheel Button */}
          <div className="relative shrink-0 pl-2 border-l border-[#E8E0CF]">
            <input
              ref={customColorInputRef}
              type="color"
              value={color}
              onChange={(e) => {
                setColor(e.target.value);
                if (tool === 'eraser') setTool('crayon');
              }}
              aria-label="Pick any color"
              className="sr-only"
            />
            <button
              onClick={() => {
                soundEngine.unlock();
                soundEngine.playTap();
                if (customColorInputRef.current) {
                  customColorInputRef.current.click();
                }
              }}
              aria-label="More colors"
              title="More colors"
              className="tactile-btn w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-[#3C352E] cursor-pointer shadow-sm"
              style={{
                background:
                  'conic-gradient(#F04E4E, #FFCC2E, #2BB673, #3B82F6, #8B5CF6, #F45BA0, #F04E4E)',
              }}
            >
              <span className="w-6 h-6 rounded-full bg-[#FFFDF8] flex items-center justify-center">
                <Palette className="w-3.5 h-3.5 text-[#3C352E]" />
              </span>
            </button>
          </div>
        </div>
      </footer>

      {/* DRAWERS & MODALS */}
      <StickerDrawer
        open={stickerDrawerOpen}
        onClose={() => setStickerDrawerOpen(false)}
        onSelectSticker={handleAddSticker}
      />

      <PaperDrawer
        open={paperDrawerOpen}
        onClose={() => setPaperDrawerOpen(false)}
        paperId={paperId}
        onSelectPaper={(id) => {
          soundEngine.playTap();
          setPaperId(id);
        }}
        coloringPageId={coloringPageId}
        onSelectColoringPage={(id) => {
          soundEngine.playStickerPop();
          setColoringPageId(id);
          setPaperDrawerOpen(false);
        }}
      />

      <SaveModal
        open={saveModalOpen}
        onClose={() => setSaveModalOpen(false)}
        artworkDataUrl={savedCleanUrl}
        framedDataUrl={savedFramedUrl}
        artistName={artistName}
        onArtistNameChange={setArtistName}
        onSavedFeedback={() => fireConfetti('small')}
      />

      <GalleryModal
        open={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        artworks={artworks}
        onLoadArtwork={handleLoadGalleryArtwork}
        onDeleteArtwork={handleDeleteGalleryArtwork}
        onSaveArtwork={handleSaveGalleryItem}
      />

      <ConfirmClearModal
        open={clearModalOpen}
        onCancel={() => {
          soundEngine.playTap();
          setClearModalOpen(false);
        }}
        onConfirm={handleClearConfirmed}
      />
    </div>
  );
}
