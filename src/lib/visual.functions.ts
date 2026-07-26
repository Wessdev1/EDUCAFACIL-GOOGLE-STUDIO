/**
 * Gera um apoio visual local (PNG data URL via canvas) baseado no emoji e dica.
 * Não usa IA nem consome créditos — funciona off-line e é compatível com
 * <img>, @react-pdf/renderer <Image> e docx ImageRun.
 * Design amigável para TEA: alto contraste, forma simples, sem poluição.
 */
export type VisualInput = { hint: string; emoji?: string };

const PALETTES: Array<{ bg: string; ring: string; ink: string }> = [
  { bg: "#FEF3C7", ring: "#F59E0B", ink: "#78350F" },
  { bg: "#DBEAFE", ring: "#3B82F6", ink: "#1E3A8A" },
  { bg: "#DCFCE7", ring: "#22C55E", ink: "#14532D" },
  { bg: "#FCE7F3", ring: "#EC4899", ink: "#831843" },
  { bg: "#EDE9FE", ring: "#8B5CF6", ink: "#4C1D95" },
];

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/**
 * Constrói um PNG data URL 400x300 com fundo pastel, círculo branco, emoji
 * grande e a dica textual embaixo.
 */
export function buildVisual({ hint, emoji }: VisualInput): string {
  const palette = PALETTES[hash(hint || "x") % PALETTES.length];
  const safeHint = (hint || "").slice(0, 60);
  const safeEmoji = emoji || "✨";

  if (typeof document === "undefined") {
    // Fallback SSR: SVG data URL (não usado em prod pois só chamamos no cliente)
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='${palette.bg}'/></svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }

  const W = 400,
    H = 300;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  // Fundo com gradiente vertical
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, palette.bg);
  grad.addColorStop(1, "#ffffff");
  ctx.fillStyle = grad;
  roundRect(ctx, 0, 0, W, H, 20);
  ctx.fill();

  // Borda
  ctx.strokeStyle = palette.ring;
  ctx.lineWidth = 4;
  roundRect(ctx, 2, 2, W - 4, H - 4, 18);
  ctx.stroke();

  // Círculo branco
  ctx.beginPath();
  ctx.arc(W / 2, 130, 70, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.strokeStyle = palette.ring;
  ctx.lineWidth = 3;
  ctx.stroke();

  // Emoji grande
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "72px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif";
  ctx.fillText(safeEmoji, W / 2, 132);

  // Texto da dica
  ctx.fillStyle = palette.ink;
  ctx.font = "bold 18px Arial, sans-serif";
  wrapText(ctx, safeHint, W / 2, 235, W - 40, 22);

  return canvas.toDataURL("image/png");
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
) {
  const words = text.split(" ");
  let line = "";
  const lines: string[] = [];
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  const startY = y - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((ln, i) => ctx.fillText(ln, x, startY + i * lineHeight));
}
