import {SymmetryMode, ToolId} from '../types';

export interface DrawPoint {
  x: number;
  y: number;
  pressure: number;
}

export interface BrushContext {
  tool: ToolId;
  color: string;
  size: number;
  symmetry: SymmetryMode;
  rainbowHue: number;
}

function getMirroredSegments(
  p1: DrawPoint,
  p2: DrawPoint,
  width: number,
  height: number,
  symmetry: SymmetryMode
): Array<[DrawPoint, DrawPoint]> {
  const segs: Array<[DrawPoint, DrawPoint]> = [[p1, p2]];
  if (symmetry === 'mirror' || symmetry === 'quad') {
    segs.push([
      {x: width - p1.x, y: p1.y, pressure: p1.pressure},
      {x: width - p2.x, y: p2.y, pressure: p2.pressure},
    ]);
  }
  if (symmetry === 'quad') {
    segs.push([
      {x: p1.x, y: height - p1.y, pressure: p1.pressure},
      {x: p2.x, y: height - p2.y, pressure: p2.pressure},
    ]);
    segs.push([
      {x: width - p1.x, y: height - p1.y, pressure: p1.pressure},
      {x: width - p2.x, y: height - p2.y, pressure: p2.pressure},
    ]);
  }
  return segs;
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rOuter: number,
  rInner: number,
  rotation: number,
  fill: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const angle = (i * Math.PI) / 4;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
}

export function drawBrushSegment(
  ctx: CanvasRenderingContext2D,
  p1: DrawPoint,
  p2: DrawPoint,
  width: number,
  height: number,
  opts: BrushContext
): number {
  const {tool, color, size, symmetry} = opts;
  let nextHue = opts.rainbowHue;
  const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
  const segs = getMirroredSegments(p1, p2, width, height, symmetry);

  const pressureFactor = Math.max(0.55, Math.min(1.45, p2.pressure > 0 ? p2.pressure * 1.3 : 1));
  const scaledSize = size * pressureFactor;

  if (tool === 'rainbow') {
    nextHue = (opts.rainbowHue + Math.max(1.8, dist * 0.48)) % 360;
  }

  for (const [a, b] of segs) {
    ctx.save();

    if (tool === 'marker') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = color;
      ctx.lineWidth = scaledSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    } else if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
      ctx.lineWidth = scaledSize * 1.6;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    } else if (tool === 'crayon') {
      // Textured waxy crayon: slightly broken overlapping stippled dabs
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = color;
      const steps = Math.max(1, Math.ceil(dist / 2.2));
      const r = scaledSize * 0.56;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const cx = a.x + (b.x - a.x) * t;
        const cy = a.y + (b.y - a.y) * t;
        // Core wax stroke with jitter
        ctx.globalAlpha = 0.24;
        ctx.beginPath();
        ctx.arc(
          cx + (Math.random() - 0.5) * r * 0.35,
          cy + (Math.random() - 0.5) * r * 0.35,
          r * (0.78 + Math.random() * 0.25),
          0,
          Math.PI * 2
        );
        ctx.fill();

        // Speckles for real paper-tooth grain
        const speckles = Math.max(3, Math.floor(r * 0.45));
        for (let s = 0; s < speckles; s++) {
          const ang = Math.random() * Math.PI * 2;
          const rad = Math.sqrt(Math.random()) * r * 1.05;
          ctx.globalAlpha = 0.35 + Math.random() * 0.5;
          const dot = 1 + Math.random() * Math.max(1.6, r * 0.14);
          ctx.fillRect(
            cx + Math.cos(ang) * rad,
            cy + Math.sin(ang) * rad,
            dot,
            dot
          );
        }
      }
    } else if (tool === 'paint') {
      // Rich gouache brush with organic bristles
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const brushW = scaledSize * 1.25;
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.85;
      ctx.lineWidth = brushW;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      // Subtle glossy wet bristle streaks
      ctx.globalAlpha = 0.28;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = Math.max(1.5, brushW * 0.16);
      ctx.beginPath();
      ctx.moveTo(a.x - brushW * 0.16, a.y - brushW * 0.16);
      ctx.lineTo(b.x - brushW * 0.16, b.y - brushW * 0.16);
      ctx.stroke();
    } else if (tool === 'rainbow') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = `hsl(${nextHue}, 92%, 56%)`;
      ctx.lineWidth = scaledSize * 1.15;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      // Soft inner glow ribbon
      ctx.strokeStyle = `hsl(${(nextHue + 28) % 360}, 100%, 76%)`;
      ctx.lineWidth = Math.max(2, scaledSize * 0.36);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    } else if (tool === 'glitter') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(6, scaledSize * 0.88);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalAlpha = 0.82;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      // Stamp sparkling gold/white flecks & stars along stroke
      const sparkleCount = Math.max(1, Math.floor(dist / 8) + 1);
      for (let i = 0; i < sparkleCount; i++) {
        const t = Math.random();
        const spread = scaledSize * 1.1;
        const sx = a.x + (b.x - a.x) * t + (Math.random() - 0.5) * spread;
        const sy = a.y + (b.y - a.y) * t + (Math.random() - 0.5) * spread;
        const starColor =
          Math.random() > 0.45
            ? '#FFF9C4'
            : Math.random() > 0.5
              ? '#FFFFFF'
              : '#FFD54F';
        if (Math.random() > 0.38) {
          const outer = 3.5 + Math.random() * Math.max(4, scaledSize * 0.32);
          drawStar(ctx, sx, sy, outer, outer * 0.35, Math.random() * Math.PI, starColor);
        } else {
          ctx.fillStyle = starColor;
          ctx.beginPath();
          ctx.arc(sx, sy, 1.4 + Math.random() * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (tool === 'spray') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = color;
      const radius = scaledSize * 1.45;
      const density = Math.max(10, Math.floor(radius * 0.75));
      for (let i = 0; i < density; i++) {
        const ang = Math.random() * Math.PI * 2;
        const rad = Math.pow(Math.random(), 0.7) * radius;
        const dotR = 1 + Math.random() * (scaledSize * 0.14 + 1.4);
        ctx.globalAlpha = 0.25 + Math.random() * 0.55;
        ctx.beginPath();
        ctx.arc(
          b.x + Math.cos(ang) * rad,
          b.y + Math.sin(ang) * rad,
          dotR,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    }

    ctx.restore();
  }

  return nextHue;
}

function hexToRgba(hex: string): [number, number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255, 255];
}

// Fast iterative scanline flood-fill for paint bucket
export function floodFillCanvas(
  ctx: CanvasRenderingContext2D,
  startX: number,
  startY: number,
  fillHex: string,
  tolerance = 36,
  barrierData?: Uint8ClampedArray
): boolean {
  const width = ctx.canvas.width;
  const height = ctx.canvas.height;
  const sx = Math.floor(startX);
  const sy = Math.floor(startY);
  if (sx < 0 || sy < 0 || sx >= width || sy >= height) return false;

  const img = ctx.getImageData(0, 0, width, height);
  const data = img.data;
  const startIdx = (sy * width + sx) * 4;
  if (barrierData && barrierData[startIdx + 3] > 110) return false;
  const tr = data[startIdx];
  const tg = data[startIdx + 1];
  const tb = data[startIdx + 2];
  const ta = data[startIdx + 3];

  const [fr, fg, fb, fa] = hexToRgba(fillHex);

  // Skip if already nearly the same color & opaque
  if (
    ta > 235 &&
    Math.abs(tr - fr) <= 8 &&
    Math.abs(tg - fg) <= 8 &&
    Math.abs(tb - fb) <= 8
  ) {
    return false;
  }

  const visited = new Uint8Array(width * height);
  const stack: Array<[number, number]> = [[sx, sy]];

  const matches = (idx: number) => {
    if (barrierData && barrierData[idx + 3] > 110) return false;
    const a = data[idx + 3];
    // Treat transparent pixels as matching each other
    if (ta < 24) return a < 180;
    if (a < 24) return false;
    return (
      Math.abs(data[idx] - tr) <= tolerance &&
      Math.abs(data[idx + 1] - tg) <= tolerance &&
      Math.abs(data[idx + 2] - tb) <= tolerance
    );
  };

  while (stack.length > 0) {
    const popped = stack.pop();
    if (!popped) break;
    let [x, y] = popped;
    let pos = y * width + x;
    if (visited[pos]) continue;

    while (x >= 0 && !visited[y * width + x] && matches((y * width + x) * 4)) {
      x--;
    }
    x++;

    let spanAbove = false;
    let spanBelow = false;

    while (x < width && !visited[y * width + x] && matches((y * width + x) * 4)) {
      pos = y * width + x;
      visited[pos] = 1;
      const idx = pos * 4;
      data[idx] = fr;
      data[idx + 1] = fg;
      data[idx + 2] = fb;
      data[idx + 3] = fa;

      if (y > 0) {
        const upPos = pos - width;
        const upMatch = !visited[upPos] && matches(upPos * 4);
        if (!spanAbove && upMatch) {
          stack.push([x, y - 1]);
          spanAbove = true;
        } else if (spanAbove && !upMatch) {
          spanAbove = false;
        }
      }

      if (y < height - 1) {
        const dnPos = pos + width;
        const dnMatch = !visited[dnPos] && matches(dnPos * 4);
        if (!spanBelow && dnMatch) {
          stack.push([x, y + 1]);
          spanBelow = true;
        } else if (spanBelow && !dnMatch) {
          spanBelow = false;
        }
      }

      x++;
    }
  }

  ctx.putImageData(img, 0, 0);
  return true;
}
