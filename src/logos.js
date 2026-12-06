// Tool logos: used by the hero's 3D orbit and the "toolstack" card deck.
// These are the official app icons (public/assets/logos). `bg` is the icon's own background colour:
// it fills the tile behind the icon's rounded corners and tints the 3D tile's sides.
// `role` is the short line under the tool's name on its card.
export const orbitTools = [
  { name: 'Higgsfield', role: 'AI video', img: 'assets/logos/higgsfield.webp', bg: '#d1fe17' },
  { name: 'Google Flow', role: 'AI filmmaking', img: 'assets/logos/flow.webp', bg: '#000000' },
  { name: 'Magnific', role: 'AI upscaling', img: 'assets/logos/magnific.webp', bg: '#000000' },
  { name: 'Claude', role: 'Scripts & ideas', img: 'assets/logos/claude.webp', bg: '#d77655' },
  { name: 'ChatGPT', role: 'Prompts & copy', img: 'assets/logos/chatgpt.webp', bg: '#ffffff' },
  { name: 'Premiere Pro', role: 'Video editing', img: 'assets/logos/premiere.webp', bg: '#00005b' },
  { name: 'After Effects', role: 'Motion graphics', img: 'assets/logos/aftereffects.webp', bg: '#00005b' },
  { name: 'Photoshop', role: 'Design & retouch', img: 'assets/logos/photoshop.webp', bg: '#001e36' },
  { name: 'Illustrator', role: 'Logos & vector', img: 'assets/logos/illustrator.webp', bg: '#330000' },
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
    ctx.font = `800 ${size * 0.14}px Manrope, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tool.name, size / 2, size / 2);
  }
  return c;
}
