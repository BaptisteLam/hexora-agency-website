"use client";

import { useEffect, useRef, useState } from "react";
import type { ClientLogo } from "@/lib/client-logos";

/** Bandes de la sphère : latitudes (degrés), sens et vitesse de rotation propres. */
const BANDS = [
  { lo: 47, hi: 62, speed: 1 },
  { lo: 29, hi: 45.5, speed: -0.75 },
  { lo: 3, hi: 27.5, speed: 0.55 },
  { lo: -22, hi: 1.5, speed: -0.9 },
] as const;

const VERT = `attribute vec2 aPos;varying vec2 vUv;void main(){vUv=aPos*.5+.5;gl_Position=vec4(aPos,0.,1.);}`;

const FRAG = `#extension GL_OES_standard_derivatives : enable
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform float uRot;
uniform float uTilt;
uniform float uYaw;
const float PI = 3.14159265;
const vec3 PAPER = vec3(.93, .93, .91);
const vec3 COBALT = vec3(.227, .227, 1.);
const vec3 COBALT_LIGHT = vec3(.54, .54, 1.);

float lineAA(float t, float hw) {
  float d = abs(fract(t) - .5);
  float fw = fwidth(t);
  float a = 1. - smoothstep(hw - fw, hw + fw, d);
  // Lignes trop serrées (bord de la sphère) : on tend vers la moyenne pour éviter le moiré
  return mix(a, hw * 2., smoothstep(.35, .9, fw));
}

void main() {
  vec2 p = (vUv * 2. - 1.) / .985;
  float r2 = dot(p, p);
  if (r2 > 1.) { gl_FragColor = vec4(0.); return; }
  vec3 n = vec3(p, sqrt(1. - r2));
  float c = cos(uTilt), s = sin(uTilt);
  vec3 q = vec3(n.x, c * n.y + s * n.z, -s * n.y + c * n.z);
  float lat = degrees(asin(clamp(q.y, -1., 1.)));
  float lon = atan(q.x, q.z) + uYaw;

  float diff = clamp(dot(n, normalize(vec3(-.45, .55, .75))), 0., 1.);
  float shade = .22 + .9 * diff;
  float rim = pow(1. - n.z, 2.2);
  float edge = smoothstep(1., .985, sqrt(r2));

  float row = -1.; float lo = 0.; float hi = 0.; float speed = 0.;
  ${BANDS.map(
    (b, i) =>
      `if (lat >= ${b.lo.toFixed(1)} && lat <= ${b.hi.toFixed(1)}) { row = ${i}.; lo = ${b.lo.toFixed(1)}; hi = ${b.hi.toFixed(1)}; speed = ${b.speed.toFixed(2)}; }`,
  ).join("\n  ")}

  if (row < 0.) {
    // Calottes et interstices : une grille filaire, le reste laisse voir le fond
    float lonC = lon + uRot * .35;
    float g = max(lineAA(lonC / (2. * PI) * 24., .035), lineAA(lat / 180. * 12., .035));
    bool cap = lat > 63.5 || lat < -23.5;
    float a = cap ? g * .85 : .9;
    vec3 col = cap ? mix(PAPER, COBALT_LIGHT, rim) * (.35 + .65 * diff) : vec3(.02, .02, .03);
    a *= edge;
    gl_FragColor = vec4(col * a, a);
    return;
  }

  float lonB = lon + uRot * speed;
  float u = fract(lonB / (2. * PI));
  float vb = (lat - lo) / (hi - lo);
  float logo = texture2D(uTex, vec2(u, (row + 1. - vb) / 4.)).a;
  float stripes = lineAA(lonB / (2. * PI) * 480., .24);
  // Liserés sombres en haut et en bas de chaque bande
  float border = smoothstep(0., .04, vb) * smoothstep(1., .96, vb);
  vec3 base = PAPER * (.3 + .7 * stripes);
  vec3 ink = mix(COBALT, COBALT_LIGHT, .35) * (.12 + .88 * stripes);
  vec3 col = mix(base * shade, ink * (.45 + .75 * diff), logo);
  col = mix(col, COBALT_LIGHT, rim * .55) * border;
  gl_FragColor = vec4(col * edge, edge);
}`;

/** Dessine un logo (symbole + nom éventuel) sur une bande de hauteur h ; renvoie la largeur occupée. */
function drawItem(ctx: CanvasRenderingContext2D | null, logo: ClientLogo, h: number, font: string) {
  const [vx, vy, vw, vh] = logo.viewBox.split(" ").map(Number);
  // Logos très larges : on réduit la hauteur pour qu'ils ne fassent pas plus de 4,5 fois h
  const markH = logo.kind === "mark" ? h : Math.min(h, (h * 4.5) / (vw / vh));
  const scale = markH / vh;
  const markW = vw * scale;
  let width = markW;
  const fontSize = h * 0.62;
  if (logo.kind === "mark") {
    const measure = ctx ?? document.createElement("canvas").getContext("2d")!;
    measure.font = `500 ${fontSize}px ${font}`;
    width += h * 0.35 + measure.measureText(logo.name).width;
  }
  if (!ctx) return width;
  ctx.save();
  ctx.translate(0, (h - markH) / 2);
  ctx.scale(scale, scale);
  ctx.translate(-vx, -vy);
  for (const p of logo.paths) {
    const path = new Path2D();
    const m = p.transform?.match(/matrix\(([^)]+)\)/);
    const matrix = m ? new DOMMatrix(m[1].trim().split(/[\s,]+/).map(Number)) : undefined;
    path.addPath(new Path2D(p.d), matrix);
    ctx.fill(path, p.evenOdd ? "evenodd" : "nonzero");
  }
  ctx.restore();
  if (logo.kind === "mark") {
    ctx.font = `500 ${fontSize}px ${font}`;
    ctx.textBaseline = "middle";
    ctx.fillText(logo.name, markW + h * 0.35, h * 0.54);
  }
  return width;
}

/** Texture : une rangée par bande, logos répétés tout autour et précompensés en largeur. */
function buildAtlas(logos: ClientLogo[], W: number, font: string) {
  const rowH = W / 8;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = rowH * 4;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#000";
  BANDS.forEach((band, row) => {
    const items = logos.filter((_, i) => i % BANDS.length === row);
    if (items.length === 0) return;
    const span = ((band.hi - band.lo) * Math.PI) / 180;
    const mid = (((band.hi + band.lo) / 2) * Math.PI) / 180;
    // Écrasement horizontal : 1 px de texture vaut moins d'arc que 1 px vertical
    const sx = W / (2 * Math.PI * Math.cos(mid)) / (rowH / span);
    const h = rowH * 0.5;
    const widths = items.map((l) => drawItem(null, l, h, font));
    const circ = W / sx;
    const total = widths.reduce((a, b) => a + b, 0);
    const reps = Math.max(1, Math.floor(circ / (total + items.length * h * 1.6)));
    const gap = (circ - total * reps) / (items.length * reps);
    let x = gap / 2;
    for (let r = 0; r < reps; r++)
      items.forEach((logo, i) => {
        ctx.save();
        ctx.translate(x * sx, row * rowH + (rowH - h) / 2);
        ctx.scale(sx, 1);
        drawItem(ctx, logo, h, font);
        ctx.restore();
        x += widths[i] + gap;
      });
  });
  return canvas;
}

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)!;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) ?? "shader");
  return sh;
}

/** Initialise le rendu WebGL ; renvoie la fonction de nettoyage. */
function startSphere(canvas: HTMLCanvasElement, logos: ClientLogo[], onFail: () => void): (() => void) | undefined {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: true, alpha: true });
  if (!gl || !gl.getExtension("OES_standard_derivatives")) {
    onFail();
    return;
  }
  let program: WebGLProgram;
  try {
    program = gl.createProgram()!;
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("link");
  } catch {
    onFail();
    return;
  }
  gl.useProgram(program);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  const uRot = gl.getUniformLocation(program, "uRot");
  const uTilt = gl.getUniformLocation(program, "uTilt");
  const uYaw = gl.getUniformLocation(program, "uYaw");

  const tex = gl.createTexture();
  const small = window.innerWidth < 768;
  const uploadAtlas = () => {
    const font = getComputedStyle(document.body).fontFamily || "sans-serif";
    const size = Math.min(small ? 2048 : 4096, gl.getParameter(gl.MAX_TEXTURE_SIZE) as number);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, buildAtlas(logos, size, font));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  };
  uploadAtlas();
  // Les noms des logos utilisent la police du site : on redessine une fois qu'elle est chargée
  document.fonts?.ready.then(() => {
    uploadAtlas();
    draw();
  });

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let visible = false;
  let frame = 0;
  let last = performance.now();
  let spin = 0;
  let scrollSpin = 0;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
    const w = canvas.clientWidth;
    const px = Math.min(Math.round(w * dpr), 2200);
    if (canvas.width !== px) {
      canvas.width = px;
      canvas.height = px;
      gl.viewport(0, 0, px, px);
    }
  };

  const draw = () => {
    resize();
    gl.uniform1f(uRot, spin + scrollSpin);
    gl.uniform1f(uTilt, 0.2 + pointer.y * 0.06);
    gl.uniform1f(uYaw, pointer.x * 0.12);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    spin += dt * 0.06;
    const rect = canvas.getBoundingClientRect();
    const target = ((window.innerHeight - rect.top) / (window.innerHeight + rect.height)) * 1.4;
    scrollSpin += (target - scrollSpin) * Math.min(1, dt * 4);
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 3);
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 3);
    draw();
    frame = visible ? requestAnimationFrame(tick) : 0;
  };

  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = canvas.getBoundingClientRect();
    pointer.tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
    pointer.ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
  };

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (reduce) return draw();
    if (visible && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  });
  io.observe(canvas);
  if (!reduce) window.addEventListener("pointermove", onPointer, { passive: true });
  const onResize = () => draw();
  window.addEventListener("resize", onResize);
  draw();

  return () => {
    io.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", onPointer);
    window.removeEventListener("resize", onResize);
    // Pas de loseContext() : en mode strict, l'effet est rejoué sur le même canvas
    gl.deleteTexture(tex);
    gl.deleteBuffer(buf);
    gl.deleteProgram(program);
  };
}

/**
 * Sphère de références : les logos clients gravés sur des bandes rayées qui tournent
 * chacune dans leur sens, avec des calottes filaires. Rendu WebGL, sans dépendance.
 * Tourne doucement, accélère au défilement, suit légèrement la souris ;
 * figée avec prefers-reduced-motion et en pause hors de l'écran.
 */
export function ClientSphere({ logos, count }: { logos: ClientLogo[]; count: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // WebGL (shaders, texture des logos) ne démarre qu'à l'approche de la sphère :
    // rien de ce travail ne pèse sur le chargement de la page.
    let cleanup: (() => void) | undefined;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        cleanup = startSphere(canvas, logos, () => setFailed(true));
      },
      { rootMargin: "600px 0px" },
    );
    near.observe(canvas);
    return () => {
      near.disconnect();
      cleanup?.();
    };
  }, [logos]);

  if (failed) return null;

  return (
    <div className="relative">
      <div className="relative left-1/2 aspect-[1/0.7] w-[min(1080px,150vw)] -translate-x-1/2 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[8%] top-[6%] aspect-square rounded-full bg-[radial-gradient(closest-side,rgba(58,58,255,0.26),transparent)] blur-2xl"
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-x-0 top-0 block aspect-square w-full [mask-image:linear-gradient(to_bottom,#000_48%,transparent_70%)]"
        />
      </div>
      <div className="container-x relative -mt-16 mb-8 md:absolute md:inset-x-0 md:top-[30%] md:my-0">
        <div className="w-[min(360px,72vw)] overflow-hidden rounded-[var(--radius-field)] border border-line-dark bg-ink/85 backdrop-blur-sm">
          <div className="border-b border-line-dark bg-line-dark/70 px-4 py-2 font-mono text-[11px] tracking-[0.04em] text-muted-dark uppercase">
            Références
          </div>
          <div className="flex flex-col gap-2 px-5 pt-7 pb-6 md:px-6 md:pt-12">
            <span className="text-[52px] leading-none font-medium tracking-[-0.05em] md:text-[80px]">{count}</span>
            <span className="text-sm leading-[1.5] text-muted-dark md:text-base">
              entreprises de référence nous ont confié leurs outils métier
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
