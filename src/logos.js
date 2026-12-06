// Tool logos for the hero orbit. These are the official app icons (public/assets/logos).
// `bg` is the icon's own background colour: it fills the tile behind the icon's rounded
// corners and tints the tile's sides, so each 3D tile looks like one solid piece.
export const orbitTools = [
  { name: 'Claude', img: 'assets/logos/claude.webp', bg: '#d77655' },
  { name: 'ChatGPT', img: 'assets/logos/chatgpt.webp', bg: '#ffffff' },
  { name: 'Higgsfield', img: 'assets/logos/higgsfield.webp', bg: '#d1fe17' },
  { name: 'Photoshop', img: 'assets/logos/photoshop.webp', bg: '#001e36' },
  { name: 'Premiere Pro', img: 'assets/logos/premiere.webp', bg: '#00005b' },
  { name: 'After Effects', img: 'assets/logos/aftereffects.webp', bg: '#00005b' },
  { name: 'Illustrator', img: 'assets/logos/illustrator.webp', bg: '#330000' },
];

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

// Paints one tile face: the brand colour first, then the icon on top.
export async function makeLogoCanvas(tool, size = 512) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  ctx.fillStyle = tool.bg;
  ctx.fillRect(0, 0, size, size);
  try {
    const img = await loadImage(import.meta.env.BASE_URL + tool.img);
    ctx.drawImage(img, 0, 0, size, size);
  } catch (e) {
    // image failed to load: show the tool name so the tile is never blank
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 ${size * 0.14}px Syne, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tool.name, size / 2, size / 2);
  }
  return c;
}
