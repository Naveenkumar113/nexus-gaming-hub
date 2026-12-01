import * as React from "react";
import * as THREE from "three";
import { ChevronDown, Flame, Gamepad2, MapPin, Sparkles, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export interface HeatwaveCastItem {
  id: string;
  src: string;
  alt: string;
  position: "left" | "center" | "right";
  auraColor?: string;
}

export interface HeatwaveProps {
  height?: string;
  title?: string;
  numeral?: string;
  script?: string;
  brand?: string;
  platforms?: string;
  mission?: string;
  release?: string;
  hint?: string;
  playLabel?: string;
  playKey?: string;
  logo?: React.ReactNode;
  cast?: HeatwaveCastItem[];
  onPlay?: () => void;
  onExplore?: () => void;
  className?: string;
}

const DEFAULT_CAST: HeatwaveCastItem[] = [
  {
    id: "undertaker",
    src: "/assets/cutouts/undertaker.png",
    alt: "The Undertaker with purple lightning aura",
    position: "left",
    auraColor: "#a855f7",
  },
  {
    id: "gta-couple",
    src: "/assets/cutouts/gta-couple.png",
    alt: "GTA Vice City neon sunset duo",
    position: "center",
    auraColor: "#ff3f9a",
  },
  {
    id: "roman-squad",
    src: "/assets/cutouts/roman-squad.png",
    alt: "Roman Reigns and WWE Bloodline squad",
    position: "right",
    auraColor: "#00f5ff",
  },
];

/**
 * Builds crisp 3D extruded vector shapes for carved display letters.
 */
function createCarvedLetterGeometry(char: string): THREE.BufferGeometry {
  const upper = char.toUpperCase();
  const s = new THREE.Shape();

  const w = 0.42;
  const h = 0.56;
  const t = 0.17;

  switch (upper) {
    case "N": {
      s.moveTo(-w, -h);
      s.lineTo(-w, h);
      s.lineTo(-w + t, h);
      s.lineTo(w - t, -h + t * 1.15);
      s.lineTo(w - t, h);
      s.lineTo(w, h);
      s.lineTo(w, -h);
      s.lineTo(w - t, -h);
      s.lineTo(-w + t, h - t * 1.15);
      s.lineTo(-w + t, -h);
      s.closePath();
      break;
    }
    case "E": {
      s.moveTo(-w, -h);
      s.lineTo(-w, h);
      s.lineTo(w, h);
      s.lineTo(w, h - t);
      s.lineTo(-w + t, h - t);
      s.lineTo(-w + t, t * 0.45);
      s.lineTo(w * 0.72, t * 0.45);
      s.lineTo(w * 0.72, -t * 0.45);
      s.lineTo(-w + t, -t * 0.45);
      s.lineTo(-w + t, -h + t);
      s.lineTo(w, -h + t);
      s.lineTo(w, -h);
      s.closePath();
      break;
    }
    case "X": {
      const m = 0.12;
      s.moveTo(-w, h);
      s.lineTo(-w + t * 1.15, h);
      s.lineTo(0, m);
      s.lineTo(w - t * 1.15, h);
      s.lineTo(w, h);
      s.lineTo(m * 1.15, 0);
      s.lineTo(w, -h);
      s.lineTo(w - t * 1.15, -h);
      s.lineTo(0, -m);
      s.lineTo(-w + t * 1.15, -h);
      s.lineTo(-w, -h);
      s.lineTo(-m * 1.15, 0);
      s.closePath();
      break;
    }
    case "U": {
      s.moveTo(-w, h);
      s.lineTo(-w + t, h);
      s.lineTo(-w + t, -h + t * 1.35);
      s.quadraticCurveTo(-w + t, -h + t * 0.8, 0, -h + t * 0.8);
      s.quadraticCurveTo(w - t, -h + t * 0.8, w - t, -h + t * 1.35);
      s.lineTo(w - t, h);
      s.lineTo(w, h);
      s.lineTo(w, -h + t * 1.2);
      s.quadraticCurveTo(w, -h, 0, -h);
      s.quadraticCurveTo(-w, -h, -w, -h + t * 1.2);
      s.closePath();
      break;
    }
    case "S": {
      s.moveTo(w, h * 0.82);
      s.lineTo(w - t, h * 0.72);
      s.quadraticCurveTo(w - t, h - t * 0.4, 0, h - t * 0.4);
      s.quadraticCurveTo(-w + t, h - t * 0.4, -w + t, h * 0.42);
      s.quadraticCurveTo(-w + t, 0.08, 0, 0.06);
      s.quadraticCurveTo(w, 0.02, w, -h * 0.45);
      s.quadraticCurveTo(w, -h, 0, -h);
      s.quadraticCurveTo(-w, -h, -w, -h * 0.68);
      s.lineTo(-w + t, -h * 0.6);
      s.quadraticCurveTo(-w + t, -h + t * 0.55, 0, -h + t * 0.55);
      s.quadraticCurveTo(w - t, -h + t * 0.55, w - t, -h * 0.42);
      s.quadraticCurveTo(w - t, -0.09, 0, -0.06);
      s.quadraticCurveTo(-w, -0.02, -w, h * 0.45);
      s.quadraticCurveTo(-w, h, 0, h);
      s.quadraticCurveTo(w, h, w, h * 0.82);
      s.closePath();
      break;
    }
    default: {
      s.moveTo(-w * 0.85, -h);
      s.lineTo(-w * 0.85, h);
      s.lineTo(w * 0.85, h);
      s.lineTo(w * 0.85, -h);
      s.closePath();
      break;
    }
  }

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.28,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.042,
    bevelThickness: 0.048,
    curveSegments: 18,
  });
  geo.center();
  return geo;
}

/**
 * Generates a high-contrast metallic sunset-to-chrome gradient texture for the 3D title face.
 */
function createSunsetFaceTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, "#ffffff");
    grad.addColorStop(0.28, "#fde047");
    grad.addColorStop(0.52, "#ff5ca8");
    grad.addColorStop(0.76, "#a21caf");
    grad.addColorStop(1.0, "#00f5ff");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 256);

    ctx.fillStyle = "rgba(255,255,255,0.34)";
    ctx.fillRect(0, 114, 64, 7);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a silhouette texture for palm trees & skyline along the neon bay horizon.
 */
function createPalmSilhouetteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, 1024, 256);
    ctx.fillStyle = "#080312";

    const buildings = [
      [40, 175, 42, 81],
      [92, 155, 34, 101],
      [132, 185, 50, 71],
      [210, 165, 36, 91],
      [740, 170, 44, 86],
      [795, 148, 38, 108],
      [845, 180, 52, 76],
      [912, 160, 42, 96],
    ];
    for (const [bx, by, bw, bh] of buildings) {
      ctx.fillRect(bx, by, bw, bh);
    }

    const drawPalm = (x: number, baseY: number, h: number, lean: number, scale: number) => {
      ctx.save();
      ctx.strokeStyle = "#080312";
      ctx.lineWidth = 7 * scale;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x, baseY);
      const topX = x + lean;
      const topY = baseY - h;
      ctx.quadraticCurveTo(x + lean * 0.35, baseY - h * 0.55, topX, topY);
      ctx.stroke();

      const angles = [-2.6, -2.0, -1.35, -0.5, 0.25, 0.85];
      for (const a of angles) {
        ctx.beginPath();
        const fx = topX + Math.cos(a) * 44 * scale;
        const fy = topY + Math.sin(a) * 28 * scale + 12 * scale;
        ctx.moveTo(topX, topY);
        ctx.quadraticCurveTo(
          topX + Math.cos(a) * 24 * scale,
          topY + Math.sin(a) * 10 * scale - 8 * scale,
          fx,
          fy
        );
        ctx.lineWidth = 4.5 * scale;
        ctx.stroke();
      }
      ctx.restore();
    };

    drawPalm(64, 256, 150, -18, 1.05);
    drawPalm(152, 256, 118, 16, 0.85);
    drawPalm(876, 256, 148, 22, 1.05);
    drawPalm(960, 256, 120, -14, 0.85);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates a crisp holographic gaming badge texture (DualSense-style controller / XP glyph)
 */
function createHoloGlyphTexture(kind: "pad" | "xp" | "fps"): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 160;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, 256, 160);
    ctx.strokeStyle = kind === "xp" ? "#ff3f9a" : "#00f5ff";
    ctx.fillStyle = kind === "xp" ? "rgba(255,63,154,0.16)" : "rgba(0,245,255,0.14)";
    ctx.lineWidth = 4;

    // Chamfered holo frame
    ctx.beginPath();
    ctx.moveTo(22, 14);
    ctx.lineTo(242, 14);
    ctx.lineTo(242, 126);
    ctx.lineTo(222, 146);
    ctx.lineTo(14, 146);
    ctx.lineTo(14, 34);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (kind === "pad") {
      ctx.strokeStyle = "#00f5ff";
      ctx.lineWidth = 4.5;
      // Stylized gamepad silhouette
      ctx.beginPath();
      ctx.roundRect(72, 46, 112, 64, 28);
      ctx.stroke();
      // D-pad
      ctx.beginPath();
      ctx.moveTo(98, 66);
      ctx.lineTo(98, 90);
      ctx.moveTo(86, 78);
      ctx.lineTo(110, 78);
      ctx.stroke();
      // Action buttons
      ctx.fillStyle = "#ff3f9a";
      for (const [bx, by] of [
        [154, 68],
        [164, 78],
        [154, 88],
        [144, 78],
      ]) {
        ctx.beginPath();
        ctx.arc(bx, by, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      ctx.fillStyle = kind === "xp" ? "#fde047" : "#00f5ff";
      ctx.font = "bold 42px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(kind === "xp" ? "+500 XP" : "120 FPS", 128, 82);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Custom GLSL shader for character cutouts:
 * - Smooth alpha anti-aliasing
 * - Pulsing screen-reflection neon rim light (#00f5ff <-> #ff3f9a)
 * - Soft bottom mist fade so characters blend seamlessly into the neon bay with zero card edges
 */
function createCharacterMaterial(
  auraHex: string,
  phase: number
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uMap: { value: null },
      uHasMap: { value: 0 },
      uTime: { value: 0 },
      uHeat: { value: 0.2 },
      uPhase: { value: phase },
      uAuraColor: { value: new THREE.Color(auraHex) },
      uCyan: { value: new THREE.Color("#00f5ff") },
      uMagenta: { value: new THREE.Color("#ff3f9a") },
      uOpacity: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform float uTime;
      uniform float uHeat;
      uniform float uPhase;
      uniform vec3 uAuraColor;
      uniform vec3 uCyan;
      uniform vec3 uMagenta;
      uniform float uOpacity;
      varying vec2 vUv;

      void main() {
        if (uHasMap < 0.5) discard;
        vec4 tex = texture2D(uMap, vUv);

        // Smooth alpha edge feathering
        float alpha = smoothstep(0.10, 0.36, tex.a);
        if (alpha < 0.02) discard;

        // Detect silhouette rim by sampling 4 neighbors
        vec2 px = vec2(0.012, 0.009);
        float aL = texture2D(uMap, vUv - vec2(px.x, 0.0)).a;
        float aR = texture2D(uMap, vUv + vec2(px.x, 0.0)).a;
        float aU = texture2D(uMap, vUv + vec2(0.0, px.y)).a;
        float aD = texture2D(uMap, vUv - vec2(0.0, px.y)).a;
        float neighborMin = min(min(aL, aR), min(aU, aD));
        float rim = clamp((tex.a - neighborMin) * 1.45, 0.0, 1.0);

        // Dynamic live-screen reflection pulse between cyan and hot magenta
        float pulse = 0.5 + 0.5 * sin(uTime * 2.8 + uPhase);
        vec3 uRimColor = mix(uCyan, uMagenta, pulse);
        vec3 rimBlend = mix(uAuraColor, uRimColor, 0.65);

        // Subtle frontal gaming-monitor glow wash
        float screenWash = (0.06 + 0.07 * sin(uTime * 5.2 + uPhase * 2.0)) * (0.65 + uHeat * 0.6);
        vec3 color = tex.rgb + uRimColor * screenWash + rimBlend * rim * (0.85 + uHeat * 0.45);

        // Soft bottom fade into reflective neon bay water (eliminates rectangular bottom cut)
        float bottomFade = smoothstep(0.0, 0.20, vUv.y);
        float finalAlpha = alpha * bottomFade * uOpacity;

        gl_FragColor = vec4(color, finalAlpha);
      }
    `,
  });
}

const WANTED_LABELS = [
  "CHILL MODE",
  "SQUAD WARMUP",
  "STREET HEAT",
  "TURBO OVERDRIVE",
  "CHENNAI MOST WANTED",
];

export function DefaultNexusLogo({ brand = "NEXUS" }: { brand?: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-xl border border-fuchsia-400/35 bg-[#120722]/78 px-2.5 py-1.5 backdrop-blur-md neon-box-pink sm:gap-2.5 sm:px-3">
      <div className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-cyan-400/40 bg-black/75 p-0.5 sm:h-9 sm:w-9">
        <img
          src="/assets/cutouts/gaming-hub-badge.png"
          alt="Gaming Hub Neon Emblem"
          className="h-full w-full object-contain drop-shadow-[0_0_8px_rgba(236,72,153,0.9)]"
        />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-heading text-base tracking-[0.15em] text-white sm:text-lg">
          {brand} <span className="text-fuchsia-400">GAMING HUB</span>
        </span>
        <span className="font-mono text-[9px] tracking-[0.18em] text-cyan-300/90 uppercase sm:text-[10px]">
          Velachery · Anna Nagar
        </span>
      </div>
    </div>
  );
}

export function Heatwave({
  height = "100dvh",
  title = "NEXUS",
  numeral = "HUB",
  script = "Chennai's Ultimate Arena",
  brand = "NEXUS",
  platforms = "PS5 · F1 SIM · WWE 2K25 · GTA VI · PC",
  mission = "Level Up Your Squad in Chennai",
  release = "Open Now · Velachery / Anna Nagar, Chennai · ₹99/hr onwards",
  hint = "Tilt / Move to look around · Tap a 3D letter to raise Wanted Level",
  playLabel = "Book Slot",
  playKey = "PLAY",
  logo,
  cast = DEFAULT_CAST,
  onPlay,
  onExplore,
  className,
}: HeatwaveProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const [wantedLevel, setWantedLevel] = React.useState<number>(1);
  const [lastTappedChar, setLastTappedChar] = React.useState<string | null>(null);

  const wantedRef = React.useRef<number>(1);
  React.useEffect(() => {
    wantedRef.current = wantedLevel;
  }, [wantedLevel]);

  const raiseWantedLevel = React.useCallback((char?: string) => {
    setWantedLevel((prev) => (prev >= 5 ? 1 : prev + 1));
    if (char) {
      setLastTappedChar(char);
    }
  }, []);

  React.useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      canvas.style.opacity = "0";
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x160624, 0.022);

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 140);
    const BASE_CAM_Y = 0.4;
    camera.position.set(0, BASE_CAM_Y, 10.5);

    const disposables: { dispose: () => void }[] = [];
    const texturesToDispose: THREE.Texture[] = [];

    // 1. Sunset Sky Backdrop Shader
    const skyUniforms = {
      uTime: { value: 0 },
      uHeat: { value: 0.2 },
    };
    const skyGeo = new THREE.PlaneGeometry(76, 40);
    const skyMat = new THREE.ShaderMaterial({
      uniforms: skyUniforms,
      depthWrite: false,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uHeat;
        varying vec2 vUv;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        void main() {
          float y = clamp(vUv.y, 0.0, 1.0);

          vec3 zenith = vec3(0.035, 0.015, 0.09);
          vec3 midPurple = vec3(0.24, 0.05, 0.34);
          vec3 hotPink = vec3(0.88, 0.14, 0.54);
          vec3 sunsetAmber = vec3(1.0, 0.48, 0.22);

          vec3 col = mix(sunsetAmber, hotPink, smoothstep(0.12, 0.40, y));
          col = mix(col, midPurple, smoothstep(0.36, 0.66, y));
          col = mix(col, zenith, smoothstep(0.64, 0.96, y));

          // Retro Vice/Chennai sun disc centered behind the upper-sky title
          vec2 sunPos = vec2(0.5, 0.34);
          vec2 aspectUv = vec2((vUv.x - sunPos.x) * 1.8, vUv.y - sunPos.y);
          float dist = length(aspectUv);
          float sunDisc = 1.0 - smoothstep(0.12, 0.132, dist);
          float scanlines = smoothstep(0.25, 0.65, sin(vUv.y * 230.0 - uTime * 1.5) * 0.5 + 0.5);
          float sunSlice = mix(1.0, scanlines, smoothstep(0.34, 0.19, vUv.y));
          vec3 sunCol = mix(vec3(1.0, 0.22, 0.56), vec3(1.0, 0.88, 0.35), smoothstep(0.18, 0.42, vUv.y));
          col += sunCol * sunDisc * sunSlice * (0.9 + uHeat * 0.4);

          float halo = exp(-dist * 5.0) * (0.42 + uHeat * 0.35);
          col += vec3(1.0, 0.32, 0.62) * halo;

          vec2 starGrid = floor(vUv * vec2(180.0, 90.0));
          float starRnd = hash(starGrid);
          if (starRnd > 0.992 && y > 0.50) {
            float twinkle = 0.55 + 0.45 * sin(uTime * 2.5 + starRnd * 40.0);
            col += vec3(0.7, 0.9, 1.0) * twinkle * smoothstep(0.50, 0.85, y);
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const skyMesh = new THREE.Mesh(skyGeo, skyMat);
    skyMesh.position.set(0, 3.2, -28);
    scene.add(skyMesh);
    disposables.push(skyGeo, skyMat);

    // 2. Palm & Skyline Horizon Strip
    const palmTex = createPalmSilhouetteTexture();
    texturesToDispose.push(palmTex);
    const palmGeo = new THREE.PlaneGeometry(46, 10.5);
    const palmMat = new THREE.MeshBasicMaterial({
      map: palmTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.92,
    });
    const palmMesh = new THREE.Mesh(palmGeo, palmMat);
    palmMesh.position.set(0, 0.05, -20);
    scene.add(palmMesh);
    disposables.push(palmGeo, palmMat);

    // 3. Reflective Neon Bay Water / Pier Plane
    const waterUniforms = {
      uTime: { value: 0 },
      uHeat: { value: 0.2 },
    };
    const waterGeo = new THREE.PlaneGeometry(58, 34, 1, 1);
    const waterMat = new THREE.ShaderMaterial({
      uniforms: waterUniforms,
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uHeat;
        varying vec2 vUv;
        varying vec3 vWorldPos;

        void main() {
          vec2 p = vWorldPos.xz;
          float wave1 = sin(p.x * 2.1 + uTime * 1.9 + sin(p.y * 1.4 + uTime)) * 0.5 + 0.5;
          float wave2 = cos(p.y * 4.2 - uTime * 2.5 + sin(p.x * 2.9)) * 0.5 + 0.5;
          float ripple = wave1 * 0.55 + wave2 * 0.45;

          vec3 waterBase = vec3(0.025, 0.012, 0.08);
          float centerMask = exp(-abs(p.x) * 0.22);
          float flankMask = smoothstep(1.2, 6.2, abs(p.x));

          vec3 pinkReflect = vec3(0.95, 0.18, 0.62) * centerMask * (0.45 + ripple * 0.65);
          vec3 cyanReflect = vec3(0.0, 0.92, 1.0) * flankMask * (0.28 + ripple * 0.45);
          vec3 amberPath = vec3(1.0, 0.55, 0.25) * exp(-abs(p.x + sin(p.y * 2.0 + uTime * 2.0) * 0.35) * 0.9) * (0.35 + wave2 * 0.55);

          vec3 col = waterBase + (pinkReflect + cyanReflect + amberPath) * (0.85 + uHeat * 0.55);

          float horizonFade = smoothstep(4.0, -18.0, p.y);
          vec3 horizonColor = mix(vec3(0.45, 0.09, 0.38), vec3(0.92, 0.25, 0.55), 0.45 + uHeat * 0.35);
          col = mix(col, horizonColor, horizonFade * 0.85);

          float shimmer = pow(ripple, 5.0) * 0.35;
          col += vec3(1.0, 0.85, 0.95) * shimmer * (1.0 - horizonFade * 0.6);

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.rotation.x = -Math.PI / 2;
    waterMesh.position.set(0, -1.68, -6.5);
    scene.add(waterMesh);
    disposables.push(waterGeo, waterMat);

    // 4. Lighting for 3D Carved Title
    const ambientLight = new THREE.AmbientLight(0xd8b4fe, 1.3);
    scene.add(ambientLight);

    const pinkLight = new THREE.PointLight(0xff3f9a, 18, 32);
    pinkLight.position.set(-4.0, 5.2, -1.5);
    scene.add(pinkLight);

    const cyanLight = new THREE.PointLight(0x00f5ff, 18, 32);
    cyanLight.position.set(4.2, 4.6, -1.5);
    scene.add(cyanLight);

    const sunBackLight = new THREE.DirectionalLight(0xffb703, 2.5);
    sunBackLight.position.set(0, 3.2, 5.0);
    scene.add(sunBackLight);

    // 5. Cast Cutouts with Multi-Layer Z-Depth, Rim-Light Shaders & Contact Shadows
    const loader = new THREE.TextureLoader();
    const castGroup = new THREE.Group();
    scene.add(castGroup);

    interface CastPlaneState {
      mesh: THREE.Mesh;
      reflectMesh: THREE.Mesh;
      glowDisc: THREE.Mesh;
      mat: THREE.ShaderMaterial;
      reflectMat: THREE.MeshBasicMaterial;
      positionKey: "left" | "center" | "right";
      baseX: number;
      baseY: number;
      baseZ: number;
      aspect: number;
      phase: number;
    }

    const castStates: CastPlaneState[] = [];

    // Soft neon ground glow texture
    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = 128;
    glowCanvas.height = 128;
    const gctx = glowCanvas.getContext("2d");
    if (gctx) {
      const rg = gctx.createRadialGradient(64, 64, 4, 64, 64, 62);
      rg.addColorStop(0, "rgba(255,255,255,0.85)");
      rg.addColorStop(0.45, "rgba(255,255,255,0.32)");
      rg.addColorStop(1, "rgba(255,255,255,0)");
      gctx.fillStyle = rg;
      gctx.fillRect(0, 0, 128, 128);
    }
    const glowTex = new THREE.CanvasTexture(glowCanvas);
    texturesToDispose.push(glowTex);

    cast.forEach((item, idx) => {
      // Staggered foreground Z-positions for genuine 3D diorama parallax
      const zDepth = item.position === "center" ? 2.0 : item.position === "left" ? 2.9 : 3.2;

      const planeGeo = new THREE.PlaneGeometry(1, 1);
      const planeMat = createCharacterMaterial(item.auraColor || "#ff3f9a", idx * 1.7);

      const reflectMat = new THREE.MeshBasicMaterial({
        transparent: true,
        alphaTest: 0.08,
        opacity: 0,
        depthWrite: false,
        color: new THREE.Color(item.auraColor || "#ff3f9a"),
      });

      const glowGeo = new THREE.PlaneGeometry(2.1, 0.85);
      const glowMat = new THREE.MeshBasicMaterial({
        map: glowTex,
        color: new THREE.Color(item.auraColor || "#00f5ff"),
        transparent: true,
        opacity: 0.52,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const mesh = new THREE.Mesh(planeGeo, planeMat);
      const reflectMesh = new THREE.Mesh(planeGeo, reflectMat);
      const glowDisc = new THREE.Mesh(glowGeo, glowMat);

      glowDisc.rotation.x = -Math.PI / 2;
      glowDisc.position.set(0, -1.65, zDepth);

      mesh.position.set(0, -0.5, zDepth);
      reflectMesh.position.set(0, -2.4, zDepth);

      castGroup.add(glowDisc);
      castGroup.add(mesh);
      castGroup.add(reflectMesh);

      const state: CastPlaneState = {
        mesh,
        reflectMesh,
        glowDisc,
        mat: planeMat,
        reflectMat,
        positionKey: item.position,
        baseX: 0,
        baseY: -0.5,
        baseZ: zDepth,
        aspect: 0.65,
        phase: idx * 1.7,
      };
      castStates.push(state);
      disposables.push(planeGeo, planeMat, reflectMat, glowGeo, glowMat);

      loader.load(
        item.src,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          texturesToDispose.push(tex);
          const img = tex.image as { width?: number; height?: number } | undefined;
          const imgAspect = img && img.width && img.height ? img.width / img.height : 0.65;
          state.aspect = imgAspect;

          planeMat.uniforms.uMap.value = tex;
          planeMat.uniforms.uHasMap.value = 1;
          planeMat.uniforms.uOpacity.value = 1.0;

          reflectMat.map = tex;
          reflectMat.opacity = 0.2;
          reflectMat.needsUpdate = true;

          // Trigger layout sync once texture aspect is known
          updateLayout();
        },
        undefined,
        () => {
          // Graceful fallback if image fails to load
        }
      );
    });

    // 6. Floating 3D Holographic Gaming Props (DualSense Holo + XP/FPS Badges + Wireframe Shapes)
    const holoGroup = new THREE.Group();
    scene.add(holoGroup);

    interface HoloProp {
      mesh: THREE.Object3D;
      basePos: THREE.Vector3;
      bobSpeed: number;
      bobAmp: number;
      rotSpeed: number;
      phase: number;
    }
    const holoProps: HoloProp[] = [];

    const holoSpecs: {
      kind: "pad" | "xp" | "fps";
      pos: [number, number, number];
      scale: [number, number];
      phase: number;
    }[] = [
      { kind: "pad", pos: [-3.4, 0.35, 3.6], scale: [1.15, 0.72], phase: 0.4 },
      { kind: "fps", pos: [3.35, 0.42, 3.7], scale: [1.05, 0.66], phase: 1.8 },
      { kind: "xp", pos: [0.0, -0.15, 4.1], scale: [0.95, 0.6], phase: 3.1 },
    ];

    holoSpecs.forEach((spec) => {
      const tex = createHoloGlyphTexture(spec.kind);
      texturesToDispose.push(tex);
      const geo = new THREE.PlaneGeometry(spec.scale[0], spec.scale[1]);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...spec.pos);
      holoGroup.add(mesh);
      disposables.push(geo, mat);

      holoProps.push({
        mesh,
        basePos: new THREE.Vector3(...spec.pos),
        bobSpeed: 1.8,
        bobAmp: 0.1,
        rotSpeed: 0.35,
        phase: spec.phase,
      });
    });

    // Floating 3D Neon Wireframe Rings / Gems around squad
    const holoGeoRing = new THREE.TorusGeometry(0.24, 0.018, 12, 32);
    const holoGeoGem = new THREE.OctahedronGeometry(0.18, 0);
    const holoCyanMat = new THREE.MeshBasicMaterial({
      color: 0x00f5ff,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });
    const holoPinkMat = new THREE.MeshBasicMaterial({
      color: 0xff3f9a,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });
    disposables.push(holoGeoRing, holoGeoGem, holoCyanMat, holoPinkMat);

    const gemPlacements: [number, number, number, boolean][] = [
      [-1.75, 0.65, 3.5, true],
      [1.8, 0.68, 3.6, false],
      [-2.8, -0.75, 4.0, false],
      [2.85, -0.72, 4.0, true],
    ];
    gemPlacements.forEach(([gx, gy, gz, isRing], i) => {
      const m = new THREE.Mesh(
        isRing ? holoGeoRing : holoGeoGem,
        i % 2 === 0 ? holoCyanMat : holoPinkMat
      );
      m.position.set(gx, gy, gz);
      holoGroup.add(m);
      holoProps.push({
        mesh: m,
        basePos: new THREE.Vector3(gx, gy, gz),
        bobSpeed: 2.1,
        bobAmp: 0.12,
        rotSpeed: 0.9,
        phase: i * 1.25,
      });
    });

    // 7. Carved 3D Title Letters (Elevated High in Sunset Sky · Z = -6.0)
    const TITLE_Z = -6.0;
    const titleGroup = new THREE.Group();
    titleGroup.position.set(0, 3.9, TITLE_Z);
    scene.add(titleGroup);

    const faceTex = createSunsetFaceTexture();
    texturesToDispose.push(faceTex);

    const frontMat = new THREE.MeshStandardMaterial({
      map: faceTex,
      metalness: 0.62,
      roughness: 0.18,
      emissive: new THREE.Color(0x4a0e5c),
      emissiveIntensity: 0.42,
    });
    const sideMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x1f0b36),
      metalness: 0.88,
      roughness: 0.16,
      emissive: new THREE.Color(0xff3f9a),
      emissiveIntensity: 0.65,
    });
    disposables.push(frontMat, sideMat);

    interface LetterState {
      mesh: THREE.Mesh;
      char: string;
      basePos: THREE.Vector3;
      pulse: number;
      spin: number;
    }

    const letters = title.split("");
    const letterStates: LetterState[] = [];
    const spacing = 1.02;
    const totalW = (letters.length - 1) * spacing;

    letters.forEach((ch, idx) => {
      const geo = createCarvedLetterGeometry(ch);
      disposables.push(geo);
      const letterSide = sideMat.clone();
      const letterFront = frontMat.clone();
      disposables.push(letterSide, letterFront);

      const mesh = new THREE.Mesh(geo, [letterFront, letterSide]);
      const x = idx * spacing - totalW / 2;
      mesh.position.set(x, 0, 0);
      mesh.userData = { letterIndex: idx, char: ch };
      titleGroup.add(mesh);

      letterStates.push({
        mesh,
        char: ch,
        basePos: new THREE.Vector3(x, 0, 0),
        pulse: 0,
        spin: 0,
      });
    });

    // 8. Ambient Neon Ember / XP Particles
    const particleCount = 120;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);

    const cPink = new THREE.Color(0xff3f9a);
    const cCyan = new THREE.Color(0x00f5ff);
    const cGold = new THREE.Color(0xfbbf24);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = -1.65 + Math.random() * 6.5;
      positions[i * 3 + 2] = -5 + Math.random() * 9.5;
      speeds[i] = 0.28 + Math.random() * 0.72;

      const pick = i % 3 === 0 ? cPink : i % 3 === 1 ? cCyan : cGold;
      colors[i * 3] = pick.r;
      colors[i * 3 + 1] = pick.g;
      colors[i * 3 + 2] = pick.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    disposables.push(particleGeo, particleMat);

    // 9. Exact Frustum Layout Calibration (Mobile 390x844 & Laptop 1440x900 Zero-Overlap)
    let currentAspect = 1;
    let baseCamZ = 10.5;

    function updateLayout() {
      if (!renderer || !container) return;
      const rect = container.getBoundingClientRect();
      const w = Math.max(rect.width, 1);
      const h = Math.max(rect.height, 1);
      currentAspect = w / h;

      renderer.setSize(w, h, false);
      camera.aspect = currentAspect;
      camera.updateProjectionMatrix();

      const isMobilePortrait = currentAspect < 0.9;
      baseCamZ = isMobilePortrait ? 11.4 : 10.5;
      camera.position.z = baseCamZ;

      const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));

      // Title Group: float high in the upper-middle sunset sky (~22% from top)
      const distTitle = baseCamZ - TITLE_Z;
      const halfHTitle = distTitle * tanHalfFov;
      const titleY = BASE_CAM_Y + halfHTitle * (isMobilePortrait ? 0.54 : 0.56);
      const titleScale = isMobilePortrait
        ? Math.min(0.95, Math.max(0.76, currentAspect * 1.95))
        : 1.65;

      titleGroup.position.set(0, titleY, TITLE_Z);
      titleGroup.scale.setScalar(titleScale);

      // Characters: keep heads strictly below 43% from top (below the 35% script pill)
      castStates.forEach((st) => {
        const distCast = baseCamZ - st.baseZ;
        const halfHCast = distCast * tanHalfFov;
        const halfWCast = halfHCast * currentAspect;

        // Top of head sits at 44% from top on wide, 45% on mobile -> strictly below script bar!
        const headTopFraction = isMobilePortrait ? 0.45 : 0.43;
        const yHeadMax = BASE_CAM_Y + halfHCast * (1 - 2 * headTopFraction);

        // Feet sit around 81-84% from top in the reflective neon bay
        const feetFraction = isMobilePortrait ? 0.78 : 0.83;
        const yFeet = BASE_CAM_Y + halfHCast * (1 - 2 * feetFraction);

        const charHeight = Math.max(1.85, yHeadMax - yFeet);
        const charWidth = charHeight * st.aspect;
        const centerY = yFeet + charHeight * 0.5;

        const spread = isMobilePortrait
          ? Math.min(1.22, halfWCast * 0.54)
          : Math.min(2.65, halfWCast * 0.44);

        const xPos =
          st.positionKey === "left"
            ? -spread
            : st.positionKey === "right"
              ? spread
              : 0;

        st.baseX = xPos;
        st.baseY = centerY;
        st.mesh.scale.set(charWidth, charHeight, 1);
        st.mesh.position.set(xPos, centerY, st.baseZ);

        // Mirror reflection below water line
        st.reflectMesh.scale.set(charWidth, -charHeight * 0.55, 1);
        st.reflectMesh.position.set(xPos, yFeet - charHeight * 0.25, st.baseZ);

        // Ground neon halo
        st.glowDisc.position.set(xPos, -1.65, st.baseZ);
        st.glowDisc.scale.setScalar(isMobilePortrait ? 0.78 : 1.05);
      });

      // Keep floating holo props comfortably inside mobile width without shrinking Z
      holoProps.forEach((hp) => {
        hp.mesh.position.x = hp.basePos.x * (isMobilePortrait ? 0.36 : 1.0);
        hp.mesh.position.z = hp.basePos.z;
        hp.mesh.scale.setScalar(isMobilePortrait ? 0.72 : 1.0);
      });
    }

    updateLayout();
    const resizeObserver = new ResizeObserver(updateLayout);
    resizeObserver.observe(container);

    // 10. Pointer-Orbit, Tilt & 3D Letter Raycast (Mobile touch-pan-y safe!)
    const targetLook = { x: 0, y: 0 };
    const currentLook = { x: 0, y: 0 };
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let downPos = { x: 0, y: 0, time: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetLook.x = THREE.MathUtils.clamp(nx, -1, 1);
      targetLook.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handlePointerDown = (e: PointerEvent) => {
      downPos = { x: e.clientX, y: e.clientY, time: performance.now() };
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dx = e.clientX - downPos.x;
      const dy = e.clientY - downPos.y;
      const dt = performance.now() - downPos.time;
      if (Math.hypot(dx, dy) > 14 || dt > 450) return;

      const rect = container.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(
        letterStates.map((l) => l.mesh),
        false
      );
      if (hits.length > 0) {
        const hitMesh = hits[0].object as THREE.Mesh;
        const idx = hitMesh.userData.letterIndex as number;
        const state = letterStates[idx];
        if (state) {
          state.pulse = 1;
          state.spin = Math.PI * 2;
          raiseWantedLevel(state.char);
        }
      }
    };

    const handleDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      targetLook.x = THREE.MathUtils.clamp(e.gamma / 28, -1, 1);
      targetLook.y = THREE.MathUtils.clamp((e.beta - 45) / 32, -1, 1);
    };

    container.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("pointerdown", handlePointerDown, { passive: true });
    container.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("deviceorientation", handleDeviceOrientation, { passive: true });

    // 11. Render Loop
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const heat = (wantedRef.current - 1) / 4;

      skyUniforms.uTime.value = elapsed;
      skyUniforms.uHeat.value = THREE.MathUtils.lerp(skyUniforms.uHeat.value, heat, 0.08);
      waterUniforms.uTime.value = elapsed;
      waterUniforms.uHeat.value = skyUniforms.uHeat.value;

      // Damped camera parallax orbit
      currentLook.x += (targetLook.x - currentLook.x) * 0.07;
      currentLook.y += (targetLook.y - currentLook.y) * 0.07;

      camera.position.x = currentLook.x * 0.65;
      camera.position.y = BASE_CAM_Y - currentLook.y * 0.22;
      camera.position.z = baseCamZ - Math.abs(currentLook.x) * 0.22;
      camera.lookAt(currentLook.x * 0.16, BASE_CAM_Y - 0.04, -4.0);

      pinkLight.intensity = 18 + heat * 14 + Math.sin(elapsed * 3.2) * 1.8;
      cyanLight.intensity = 18 + heat * 12 + Math.cos(elapsed * 2.7) * 1.8;

      // Animate 3D carved title letters
      letterStates.forEach((st, idx) => {
        const hoverWave = Math.sin(elapsed * 1.9 + idx * 0.55) * 0.055;
        st.pulse = Math.max(0, st.pulse - dt * 2.4);
        st.spin = THREE.MathUtils.lerp(st.spin, 0, 0.12);

        st.mesh.position.y = st.basePos.y + hoverWave + st.pulse * 0.24;
        st.mesh.position.z = st.pulse * 0.45;
        st.mesh.rotation.y = currentLook.x * 0.16 + st.spin;
        st.mesh.rotation.x = currentLook.y * 0.08;

        const mats = st.mesh.material as THREE.MeshStandardMaterial[];
        if (mats[1]) {
          mats[1].emissiveIntensity = 0.65 + heat * 0.85 + st.pulse * 2.5;
        }
      });

      // Live Gaming Action motion + rim-light pulses + 3D tilt on characters
      castStates.forEach((st, idx) => {
        st.mat.uniforms.uTime.value = elapsed;
        st.mat.uniforms.uHeat.value = skyUniforms.uHeat.value;

        // Energetic "in-the-zone" gaming focus bob + controller reaction bounce
        const focusBob = Math.sin(elapsed * 2.6 + st.phase) * 0.032;
        const actionKick = Math.pow(Math.max(0, Math.sin(elapsed * 4.4 + idx * 2.1)), 6) * 0.025;
        const leanX = Math.sin(elapsed * 1.7 + st.phase) * 0.028;

        st.mesh.position.x = st.baseX + leanX + currentLook.x * (0.06 * st.baseZ);
        st.mesh.position.y = st.baseY + focusBob + actionKick;
        st.mesh.position.z = st.baseZ + Math.sin(elapsed * 2.2 + st.phase) * 0.04;

        // Genuine 3D diorama tilt reacting to pointer / gyro + gaming sway
        st.mesh.rotation.y = currentLook.x * 0.14 + Math.sin(elapsed * 1.5 + st.phase) * 0.045;
        st.mesh.rotation.x = currentLook.y * 0.06 + Math.cos(elapsed * 2.4 + st.phase) * 0.025;
        st.mesh.rotation.z = Math.sin(elapsed * 2.6 + st.phase) * 0.018;

        const glowMat = st.glowDisc.material as THREE.MeshBasicMaterial;
        glowMat.opacity = 0.42 + 0.16 * Math.sin(elapsed * 3.0 + st.phase) + heat * 0.18;
      });

      // Floating holographic gaming props
      holoProps.forEach((hp) => {
        hp.mesh.position.y = hp.basePos.y + Math.sin(elapsed * hp.bobSpeed + hp.phase) * hp.bobAmp;
        hp.mesh.rotation.y = currentLook.x * 0.25 + Math.sin(elapsed * hp.rotSpeed + hp.phase) * 0.35;
        hp.mesh.rotation.x = Math.cos(elapsed * hp.rotSpeed + hp.phase) * 0.22;
      });

      // Rising heatwave XP particles
      const posAttr = particleGeo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let py = posAttr.getY(i) + speeds[i] * dt * (1 + heat * 1.5);
        if (py > 5.2) py = -1.65;
        posAttr.setY(i, py);
      }
      posAttr.needsUpdate = true;

      renderer?.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerdown", handlePointerDown);
      container.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("deviceorientation", handleDeviceOrientation);

      disposables.forEach((d) => d.dispose());
      texturesToDispose.forEach((t) => t.dispose());
      renderer?.dispose();
    };
  }, [cast, raiseWantedLevel, title]);

  return (
    <section
      ref={containerRef}
      style={{ height, touchAction: "pan-y" }}
      className={cn(
        "relative w-full overflow-hidden select-none touch-pan-y bg-[#0b0418]",
        className
      )}
      aria-label="Nexus Gaming Hub Chennai Hero Arena"
    >
      {/* Cosmic sunset fallback backdrop behind WebGL canvas */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#0a0418] via-[#4a0e4e] to-[#ff5e62]"
        aria-hidden="true"
      />

      {/* WebGL Canvas */}
      <canvas
        ref={canvasRef}
        style={{ touchAction: "pan-y" }}
        className="absolute inset-0 block h-full w-full touch-pan-y"
      />

      {/* Subtle vignette & bottom readability scrim */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,transparent_38%,rgba(8,4,18,0.62)_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#080412] via-[#080412]/80 to-transparent sm:h-56"
        aria-hidden="true"
      />

      {/* Top HUD Bar */}
      <header className="relative z-20 mx-auto flex w-full max-w-7xl items-start justify-between gap-2 px-3.5 pt-3.5 sm:px-6 sm:pt-5">
        <div className="pointer-events-auto">{logo ?? <DefaultNexusLogo brand={brand} />}</div>

        {/* Interactive GTA-Style Wanted Level Meter */}
        <button
          type="button"
          onClick={() => raiseWantedLevel()}
          className="pointer-events-auto group flex flex-col items-end gap-0.5 rounded-xl border border-amber-400/35 bg-[#120722]/78 px-2.5 py-1.5 backdrop-blur-md transition hover:border-amber-300/70 active:scale-95 sm:gap-1 sm:px-3 sm:py-2"
          title="Tap to raise Wanted Level"
        >
          <div className="flex items-center gap-0.5 sm:gap-1">
            {[1, 2, 3, 4, 5].map((star) => {
              const active = star <= wantedLevel;
              return (
                <Star
                  key={star}
                  className={cn(
                    "h-3.5 w-3.5 transition-all duration-300 sm:h-4 sm:w-4",
                    active
                      ? "scale-105 fill-amber-400 text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.9)]"
                      : "fill-zinc-800/70 text-zinc-600"
                  )}
                />
              );
            })}
          </div>
          <div className="flex items-center gap-1 font-mono text-[9px] tracking-widest text-amber-300/95 uppercase sm:text-[10px]">
            <Flame className="h-2.5 w-2.5 text-fuchsia-400 sm:h-3 sm:w-3" />
            <span>
              {lastTappedChar ? `[${lastTappedChar}] ` : ""}
              {WANTED_LABELS[wantedLevel - 1]}
            </span>
          </div>
        </button>
      </header>

      {/* Script + Numeral Tag anchored strictly in the sky gap (34%–36% from top) above character heads */}
      <div className="pointer-events-none absolute inset-x-0 top-[34.5%] z-10 flex -translate-y-1/2 flex-col items-center justify-center px-4 sm:top-[36%]">
        <div className="flex items-center justify-center gap-2 rounded-full border border-fuchsia-400/30 bg-[#0d061c]/70 px-3 py-0.5 backdrop-blur-sm sm:px-4 sm:py-1">
          <span className="chamfer-sm border border-cyan-400/50 bg-[#0d061c]/95 px-2 py-0.5 font-heading text-xs tracking-[0.22em] text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.35)] sm:text-sm">
            {numeral}
          </span>
          <p className="font-script text-lg text-fuchsia-300 drop-shadow-[0_2px_10px_rgba(236,72,153,0.95)] sm:text-2xl">
            {script}
          </p>
        </div>
      </div>

      {/* Bottom HUD Console (Anchored cleanly below characters) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto w-full max-w-7xl px-3.5 pb-4 sm:px-6 sm:pb-6">
        <div className="flex flex-col gap-2.5 md:flex-row md:items-end md:justify-between">
          {/* Left Meta */}
          <div className="max-w-xl space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-400/35 bg-[#120722]/85 px-2.5 py-0.5 backdrop-blur-md sm:px-3 sm:py-1">
              <Sparkles className="h-3 w-3 text-cyan-300" />
              <span className="font-mono text-[9px] font-semibold tracking-[0.14em] text-zinc-100 uppercase sm:text-[11px]">
                {platforms}
              </span>
            </div>

            <h1 className="font-heading text-2xl leading-[0.95] tracking-[0.06em] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)] sm:text-5xl">
              {mission}
            </h1>

            <p className="flex items-center gap-1.5 text-[11px] font-medium text-amber-200/95 sm:text-sm">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-fuchsia-400 sm:h-4 sm:w-4" />
              <span>{release}</span>
            </p>
          </div>

          {/* Right Action Cluster */}
          <div className="pointer-events-auto flex flex-col items-stretch gap-2 sm:items-end">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onPlay}
                className="chamfer-sm group relative flex flex-1 items-center justify-center gap-2.5 bg-gradient-to-r from-fuchsia-500 via-pink-500 to-amber-400 px-4 py-2.5 text-xs font-bold tracking-wider text-zinc-950 uppercase shadow-[0_0_26px_rgba(236,72,153,0.65)] transition hover:brightness-110 active:scale-[0.98] sm:flex-none sm:px-7 sm:py-3.5 sm:text-base"
              >
                <Gamepad2 className="h-4 w-4 transition-transform group-hover:-rotate-12 sm:h-5 sm:w-5" />
                <span>{playLabel}</span>
                <span className="rounded bg-zinc-950/90 px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-widest text-cyan-300 sm:px-2 sm:text-[10px]">
                  {playKey}
                </span>
              </button>

              {onExplore && (
                <button
                  type="button"
                  onClick={onExplore}
                  className="chamfer-sm flex items-center justify-center gap-1 border border-cyan-400/45 bg-[#120722]/85 px-3.5 py-2.5 text-[11px] font-semibold tracking-wider text-cyan-200 uppercase backdrop-blur-md transition hover:border-cyan-300 hover:bg-cyan-500/15 sm:px-4 sm:py-3.5 sm:text-xs"
                >
                  <span>Zones</span>
                  <ChevronDown className="h-3.5 w-3.5 animate-bounce sm:h-4 sm:w-4" />
                </button>
              )}
            </div>

            <p className="text-center font-mono text-[9px] tracking-wider text-zinc-300/80 sm:text-right sm:text-[11px]">
              {hint}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Heatwave;
