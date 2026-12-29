import * as THREE from 'three';

function createCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function configureTexture(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  repeatX = 1,
  repeatY = 1,
  maxAnisotropy = 4
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = Math.min(8, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

export interface StoneTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Generates procedural carved monochrome obsidian-basalt stone albedo, bump, and roughness maps.
 */
export function createBasaltStoneTextures(
  maxAnisotropy = 4,
  size = 512
): StoneTextureSet {
  const [albedoC, aCtx] = createCanvas(size, size);
  const [bumpC, bCtx] = createCanvas(size, size);
  const [roughC, rCtx] = createCanvas(size, size);

  // Neutral dark basalt black-grey
  aCtx.fillStyle = '#1f1f1f';
  aCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#c8c8c8';
  rCtx.fillRect(0, 0, size, size);

  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Subtle neutral monochrome mineral mottling (scaled to texture resolution)
  const grainCount = size <= 256 ? 1200 : 4200;
  for (let i = 0; i < grainCount; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = (size / 512) * (1 + rand() * 5.5);
    const tone = 18 + Math.floor(rand() * 28);
    const alpha = 0.08 + rand() * 0.14;
    aCtx.fillStyle = `rgba(${tone}, ${tone}, ${tone}, ${alpha})`;
    aCtx.beginPath();
    aCtx.arc(x, y, r, 0, Math.PI * 2);
    aCtx.fill();

    const bt = 100 + Math.floor(rand() * 55);
    bCtx.fillStyle = `rgba(${bt}, ${bt}, ${bt}, 0.18)`;
    bCtx.fillRect(x, y, r * 1.4, r * 1.1);

    const rt = 175 + Math.floor(rand() * 65);
    rCtx.fillStyle = `rgba(${rt}, ${rt}, ${rt}, 0.2)`;
    rCtx.fillRect(x, y, r * 1.6, r * 1.6);
  }

  // Carved ashlar stone block joints
  const rows = 4;
  const rowH = size / rows;
  for (let r = 0; r < rows; r++) {
    const y = r * rowH;
    aCtx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    aCtx.fillRect(0, y, size, 3);
    aCtx.fillStyle = 'rgba(84, 84, 84, 0.3)';
    aCtx.fillRect(0, y + 3, size, 2);

    bCtx.fillStyle = '#222222';
    bCtx.fillRect(0, y, size, 4);
    bCtx.fillStyle = '#aaaaaa';
    bCtx.fillRect(0, y + 4, size, 2);

    rCtx.fillStyle = '#f0f0f0';
    rCtx.fillRect(0, y, size, 4);

    // Vertical staggered seam
    const offset = r % 2 === 0 ? size * 0.5 : size * 0.25;
    for (let k = 0; k < 2; k++) {
      const vx = (offset + k * size * 0.5) % size;
      aCtx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      aCtx.fillRect(vx, y, 3, rowH);
      bCtx.fillStyle = '#2a2a2a';
      bCtx.fillRect(vx, y, 3, rowH);
    }

    // Subtle crisp white geometric chisel band across alternating rows
    if (r % 2 === 1) {
      aCtx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      aCtx.lineWidth = 1.5;
      aCtx.strokeRect(10, y + 14, size - 20, rowH - 28);
      bCtx.strokeStyle = '#555555';
      bCtx.lineWidth = 2;
      bCtx.strokeRect(10, y + 14, size - 20, rowH - 28);
    }
  }

  const map = configureTexture(albedoC, true, 2, 2, maxAnisotropy);
  const bumpMap = configureTexture(bumpC, false, 2, 2, maxAnisotropy);
  const roughnessMap = configureTexture(roughC, false, 2, 2, maxAnisotropy);

  return {
    map,
    bumpMap,
    roughnessMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
      roughnessMap.dispose();
    },
  };
}

/**
 * Generates an illuminated monochrome folio manuscript texture with crisp white
 * glowing script lines and sacred geometric diagram rings.
 */
export function createManuscriptTextures(maxAnisotropy = 4): {
  map: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
  dispose: () => void;
} {
  const w = 512;
  const h = 384;
  const [albedoC, aCtx] = createCanvas(w, h);
  const [emissiveC, eCtx] = createCanvas(w, h);

  // Cool silver-white illuminated parchment gradient
  const grad = aCtx.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, w * 0.6);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.65, '#d2d2d2');
  grad.addColorStop(1, '#585858');
  aCtx.fillStyle = grad;
  aCtx.fillRect(0, 0, w, h);

  // Crisp pure white emissive base
  const eGrad = eCtx.createRadialGradient(w * 0.5, h * 0.5, 16, w * 0.5, h * 0.5, w * 0.56);
  eGrad.addColorStop(0, '#ffffff');
  eGrad.addColorStop(0.55, '#bdbdbd');
  eGrad.addColorStop(1, '#262626');
  eCtx.fillStyle = eGrad;
  eCtx.fillRect(0, 0, w, h);

  // Double border frame
  [aCtx, eCtx].forEach((ctx, idx) => {
    ctx.strokeStyle = idx === 0 ? 'rgba(20, 20, 20, 0.55)' : 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 3;
    ctx.strokeRect(22, 22, w - 44, h - 44);
    ctx.lineWidth = 1.2;
    ctx.strokeRect(32, 32, w - 64, h - 64);
  });

  // Central geometric seal on page
  const cx = w * 0.5;
  const cy = h * 0.42;
  eCtx.strokeStyle = '#ffffff';
  eCtx.lineWidth = 2;
  eCtx.beginPath();
  eCtx.arc(cx, cy, 46, 0, Math.PI * 2);
  eCtx.stroke();
  eCtx.beginPath();
  eCtx.arc(cx, cy, 28, 0, Math.PI * 2);
  eCtx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    eCtx.beginPath();
    eCtx.moveTo(cx + Math.cos(a) * 16, cy + Math.sin(a) * 16);
    eCtx.lineTo(cx + Math.cos(a) * 46, cy + Math.sin(a) * 46);
    eCtx.stroke();
  }

  // Stylized illuminated horizontal strokes
  let seed = 773;
  const rand = () => {
    seed = (seed * 48271) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let row = 0; row < 11; row++) {
    const y = 62 + row * 25;
    if (y > 110 && y < 220) {
      drawScriptLine(aCtx, eCtx, 52, 185, y, rand);
      drawScriptLine(aCtx, eCtx, 327, w - 52, y, rand);
    } else {
      drawScriptLine(aCtx, eCtx, 52, w - 52, y, rand);
    }
  }

  const map = new THREE.CanvasTexture(albedoC);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = Math.min(8, maxAnisotropy);
  const emissiveMap = new THREE.CanvasTexture(emissiveC);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.anisotropy = Math.min(8, maxAnisotropy);

  return {
    map,
    emissiveMap,
    dispose: () => {
      map.dispose();
      emissiveMap.dispose();
    },
  };
}

function drawScriptLine(
  aCtx: CanvasRenderingContext2D,
  eCtx: CanvasRenderingContext2D,
  x0: number,
  x1: number,
  y: number,
  rand: () => number
) {
  let x = x0;
  while (x < x1 - 12) {
    const segW = 12 + rand() * 34;
    const endX = Math.min(x1, x + segW);
    aCtx.strokeStyle = 'rgba(24, 24, 24, 0.55)';
    aCtx.lineWidth = 2;
    aCtx.beginPath();
    aCtx.moveTo(x, y);
    aCtx.lineTo(endX, y);
    aCtx.stroke();

    eCtx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
    eCtx.lineWidth = 1.6;
    eCtx.beginPath();
    eCtx.moveTo(x, y);
    eCtx.lineTo(endX, y);
    eCtx.stroke();

    const ticks = Math.max(1, Math.floor((endX - x) / 9));
    for (let t = 0; t < ticks; t++) {
      const tx = x + 3 + t * 8;
      const th = 4 + rand() * 7;
      aCtx.beginPath();
      aCtx.moveTo(tx, y);
      aCtx.lineTo(tx, y + th);
      aCtx.stroke();
      eCtx.beginPath();
      eCtx.moveTo(tx, y);
      eCtx.lineTo(tx, y + th);
      eCtx.stroke();
    }

    x = endX + 6 + rand() * 10;
  }
}

/**
 * Generates a soft monochrome radial glow sprite texture for aura & floating dust motes.
 */
export function createRadialGlowTexture(
  innerColor = 'rgba(255, 255, 255, 1)',
  midColor = 'rgba(220, 220, 220, 0.3)',
  outerColor = 'rgba(0, 0, 0, 0)'
): THREE.CanvasTexture {
  const size = 128;
  const [canvas, ctx] = createCanvas(size, size);
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.32, midColor);
  grad.addColorStop(1, outerColor);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
