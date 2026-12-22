import * as THREE from 'three';

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export interface ProceduralTextureSet {
  tyreBumpMap: THREE.CanvasTexture;
  tyreRoughnessMap: THREE.CanvasTexture;
  steelBumpMap: THREE.CanvasTexture;
  rubberGranuleBumpMap: THREE.CanvasTexture;
}

let cachedTextures: ProceduralTextureSet | null = null;

/**
 * Generates high-detail procedural PBR maps on offscreen canvases so the 3D tyre,
 * steel strands, and crumb rubber exhibit authentic micro-imperfections without
 * external asset latency or CORS issues.
 */
export function getProceduralTextures(): ProceduralTextureSet {
  if (cachedTextures) return cachedTextures;

  // 1. Tyre Tread & Micro-Imperfection Bump + Roughness Maps
  const tyreCanvas = document.createElement('canvas');
  tyreCanvas.width = 1024;
  tyreCanvas.height = 512;
  const tCtx = tyreCanvas.getContext('2d')!;

  tCtx.fillStyle = '#5a5a5a';
  tCtx.fillRect(0, 0, 1024, 512);

  // Circumferential grooves
  tCtx.fillStyle = '#181818';
  const grooveY = [155, 228, 284, 357];
  for (const y of grooveY) {
    tCtx.fillRect(0, y - 9, 1024, 18);
  }

  // Asymmetric directional tread lugs & sipes
  const blockCount = 32;
  const stepX = 1024 / blockCount;
  for (let i = 0; i < blockCount; i++) {
    const x = i * stepX;

    // Outer shoulder blocks
    tCtx.fillStyle = '#d4d4d4';
    tCtx.beginPath();
    tCtx.moveTo(x + 3, 64);
    tCtx.lineTo(x + stepX - 4, 64);
    tCtx.lineTo(x + stepX + 6, 142);
    tCtx.lineTo(x + 12, 142);
    tCtx.closePath();
    tCtx.fill();

    tCtx.beginPath();
    tCtx.moveTo(x + 12, 370);
    tCtx.lineTo(x + stepX + 6, 370);
    tCtx.lineTo(x + stepX - 4, 448);
    tCtx.lineTo(x + 3, 448);
    tCtx.closePath();
    tCtx.fill();

    // Intermediate angled blocks
    tCtx.fillStyle = '#cccccc';
    tCtx.fillRect(x + 5, 170, stepX - 9, 46);
    tCtx.fillRect(x + 11, 296, stepX - 9, 46);

    // Center rib
    tCtx.fillStyle = '#dedede';
    tCtx.fillRect(x + 2, 242, stepX - 5, 28);

    // Fine sipe cuts
    tCtx.strokeStyle = '#242424';
    tCtx.lineWidth = 2;
    tCtx.beginPath();
    tCtx.moveTo(x + 8, 178);
    tCtx.lineTo(x + stepX - 10, 208);
    tCtx.moveTo(x + 14, 304);
    tCtx.lineTo(x + stepX - 6, 334);
    tCtx.stroke();
  }

  // Sidewall ribs & scuff imperfections
  tCtx.strokeStyle = '#888888';
  tCtx.lineWidth = 2;
  for (let y = 12; y < 56; y += 9) {
    tCtx.beginPath();
    tCtx.moveTo(0, y);
    tCtx.lineTo(1024, y);
    tCtx.stroke();
  }
  for (let y = 458; y < 502; y += 9) {
    tCtx.beginPath();
    tCtx.moveTo(0, y);
    tCtx.lineTo(1024, y);
    tCtx.stroke();
  }

  // End-of-life surface wear, micro-pitting & rubber grain
  const imgData = tCtx.getImageData(0, 0, 1024, 512);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const px = i / 4;
    const grain = (pseudoRandom(px * 0.37) - 0.5) * 34;
    const wearPatch = Math.sin(px * 0.0008) * Math.cos(px * 0.0019) * 14;
    const val = Math.max(0, Math.min(255, data[i] + grain + wearPatch));
    data[i] = val;
    data[i + 1] = val;
    data[i + 2] = val;
  }
  tCtx.putImageData(imgData, 0, 0);

  const tyreBumpMap = new THREE.CanvasTexture(tyreCanvas);
  tyreBumpMap.wrapS = THREE.RepeatWrapping;
  tyreBumpMap.wrapT = THREE.ClampToEdgeWrapping;
  tyreBumpMap.repeat.set(2, 1);
  tyreBumpMap.anisotropy = 8;

  // Roughness variation map (worn tread slightly smoother in spots, grooves matte)
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = 512;
  roughCanvas.height = 256;
  const rCtx = roughCanvas.getContext('2d')!;
  rCtx.drawImage(tyreCanvas, 0, 0, 512, 256);
  const rImg = rCtx.getImageData(0, 0, 512, 256);
  for (let i = 0; i < rImg.data.length; i += 4) {
    // Invert gently so elevated tread blocks have slightly lower roughness (0.58-0.78)
    const v = 220 - rImg.data[i] * 0.38;
    rImg.data[i] = v;
    rImg.data[i + 1] = v;
    rImg.data[i + 2] = v;
  }
  rCtx.putImageData(rImg, 0, 0);
  const tyreRoughnessMap = new THREE.CanvasTexture(roughCanvas);
  tyreRoughnessMap.wrapS = THREE.RepeatWrapping;
  tyreRoughnessMap.wrapT = THREE.ClampToEdgeWrapping;
  tyreRoughnessMap.repeat.set(2, 1);

  // 2. Brushed Steel Bump Map
  const steelCanvas = document.createElement('canvas');
  steelCanvas.width = 512;
  steelCanvas.height = 512;
  const sCtx = steelCanvas.getContext('2d')!;
  sCtx.fillStyle = '#808080';
  sCtx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y++) {
    const streak = 95 + Math.floor(pseudoRandom(y * 1.91) * 70);
    sCtx.fillStyle = `rgb(${streak},${streak},${streak})`;
    sCtx.fillRect(0, y, 512, 1);
  }
  const steelBumpMap = new THREE.CanvasTexture(steelCanvas);
  steelBumpMap.wrapS = THREE.RepeatWrapping;
  steelBumpMap.wrapT = THREE.RepeatWrapping;
  steelBumpMap.repeat.set(6, 2);

  // 3. Crumb Rubber Granule Bump Map
  const crumbCanvas = document.createElement('canvas');
  crumbCanvas.width = 256;
  crumbCanvas.height = 256;
  const cCtx = crumbCanvas.getContext('2d')!;
  const cImg = cCtx.createImageData(256, 256);
  for (let i = 0; i < cImg.data.length; i += 4) {
    const n = 70 + Math.floor(pseudoRandom(i * 0.13) * 140);
    cImg.data[i] = n;
    cImg.data[i + 1] = n;
    cImg.data[i + 2] = n;
    cImg.data[i + 3] = 255;
  }
  cCtx.putImageData(cImg, 0, 0);
  const rubberGranuleBumpMap = new THREE.CanvasTexture(crumbCanvas);
  rubberGranuleBumpMap.wrapS = THREE.RepeatWrapping;
  rubberGranuleBumpMap.wrapT = THREE.RepeatWrapping;

  cachedTextures = {
    tyreBumpMap,
    tyreRoughnessMap,
    steelBumpMap,
    rubberGranuleBumpMap,
  };

  return cachedTextures;
}
