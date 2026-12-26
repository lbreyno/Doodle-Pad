import {PaperOption} from '../types';

export function drawPaperBackground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  paper: PaperOption
) {
  ctx.save();
  if (paper.gradient) {
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, paper.gradient[0]);
    grad.addColorStop(1, paper.gradient[1]);
    ctx.fillStyle = grad;
  } else {
    ctx.fillStyle = paper.bg;
  }
  ctx.fillRect(0, 0, width, height);

  // Subtle organic paper grain specks (deterministic so undo/export matches!)
  const seedCount = Math.min(2600, Math.floor((width * height) / 650));
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  ctx.fillStyle = paper.isDark
    ? 'rgba(255, 252, 240, 0.045)'
    : 'rgba(110, 90, 62, 0.032)';
  for (let i = 0; i < seedCount; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const s = 1 + rand() * 1.8;
    ctx.fillRect(x, y, s, s);
  }
  ctx.restore();
}
