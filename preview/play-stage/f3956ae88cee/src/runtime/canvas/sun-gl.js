import { GLOW, LIGHTING_DEFAULT, LIGHTING_REGIMES, QUANT, REGIMES, SHAFT, SHAFT_LEVELS, SHAFT_PEAK, SKY, VIGNETTE, WASH, regimeIndex,               } from "../render/index.js";
/** F3c-b2 (EA rulings 10 and 11 Dec): the look's per-pixel pass on the GPU, no read-back. One WebGL2 draw grades the composed art view with sun.ts's r6b chain (sunTables then sunApply, the JS reference the U4 gate checks) in a fragment shader at highp.
 * r4 (phone tables r3): the GL canvas and both textures are made once at a capacity (Law 13: the view at the host's pinch floor, rounded up to `capStep`) and only grow; each frame draws a w x h sub-rect (viewport, texSubImage2D), so a zoom step reallocates nothing. r5 (phone tables r4): one look per realm, kept across Test opens, so only the first open sets it up; setup stages run only in frames that draw nothing.
 * r6 (phone tables r5): a drawn frame never allocates (`fits` says no and the frame shows the plain picture); a view past the capacity regrows it once, straight to `growPx` (at least that view), in frames that draw nothing.
 * r7 (phone tables r6, WebView): the GL canvas is the page's own on-screen canvas, shown under the board, so a graded frame is drawn once, by the GPU, and never copied onto a 2D canvas (GL to 2D stalls 8 to 10 ms a frame in Android WebView); with alpha, its pixels outside the graded view are clear. */
export const SUN_GL = { context: "webgl2", attrs: { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, preserveDrawingBuffer: false }, highpBits: 23, capStep: 64, linkWaitFrames: 30, growPx: 2 ** 18 }         ;
/** Named fallback: no WebGL2, no fragment highp (mediump cannot hold the U4 gate), a failed compile or link, or a lost context draw the frame ungraded, said once, until the context is restored. */
export const SUN_GL_FALLBACK = "ungraded";
/** Setup (CoS 11 Dec: the one context hitch at the first Test open accepted, no other frame over the 8 ms backstop): one stage per frame that draws nothing (the driver's call), the plain picture until the last. "wait" holds at most `linkWaitFrames` such frames (fewer once the link's fence signals or KHR_parallel_shader_compile says done) so the GPU process finishes the link before it is asked; "warm" runs the driver's last sun pass and a full-view draw (r7, QA F3: the first graded frame paid both cold, 8.1 ms on the S21) so a driver that compiles at first draw does it here, and "settle" holds (as "wait") until the GPU has done it, so the first graded frame waits on nothing.
 * r6: the allocation is three stages, one GPU piece each (the GL canvas size, the art texture, the mask texture, immutable texStorage2D); each GPU stage ends on a fence and the next starts only once it signals (or after `linkWaitFrames`); "upload" makes the first full uploads (the host's art canvas and mask buffer) and "back" the first composite onto the art canvas, each behind a fence too, so the first graded frame does nothing for the first time.
 * r7: the first size comes with the context (the canvas is sized before getContext, so its drawing buffer is made once, in the context's frame); "size" sizes it only on a regrow. "show" clears it and lets the host show it (still under the plain picture), so its first composite is not the first graded frame's. */
export const SUN_STAGES = ["context", "vs", "fs", "link", "wait", "check", "size", "art", "mask", "upload", "warm", "show", "settle"]         ;
const PARALLEL = { ext: "KHR_parallel_shader_compile", done: 0x91b1 }         , NO_BITS = 0, REGROW_AT = SUN_STAGES.indexOf("size");
                  
                                                                                                                                                                                                                                                                                                                                                                                                                                                        
                                            
                                                                                                                                                                                                                                                                                                                                                                                                                                     
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       
                                                                                                                                                                                                                                                                                                
  
                                                                                                                                                                                                                            
/** `ready(view, warm)`, only in a frame that draws nothing, runs at most one setup (or regrow) stage, sized for that art view one px past each edge (at least the largest view `fits` turned down) and warmed with `warm`, and says whether the look can grade. `fits(w, h)`, in a drawn frame, says whether it can grade a w x h view now (no stage, no allocation). `apply`, only in a frame where `fits` said true, grades the top-left w x h of `art` onto the GL canvas, 1:1 at its bottom-left, the rest clear. `cap` is that canvas's size and how often it was made. */
/** What "upload" sends and "show" calls: the host's art canvas and mask buffer, each at least the view, and the host's hook that shows the GL canvas. */
                                                                                                
                                                                                                                                                                                                                                                                                                                                                                      
const f = (n        )         => (Number.isInteger(n) ? `${n}.0` : `${n}`), v3 = (a                   )         => `vec3(${a.map(f).join(", ")})`, [DA, DB] = SHAFT.dir;
/** The JS reference rounds the shaft field up in float64, so a far-tail field still lights Bayer cell 0 until the product rounds to 0 below 2^-1075; float32 underflows first, so the shader keeps that tail by its log. */
const F64_ZERO_LN = -1075 * Math.LN2;
/** M1-2b: one regime value, picked by the regime uniform (0 day, 1 morning, 2 evening, 3 night), from sun.ts's REGIMES. */
const RG = LIGHTING_REGIMES.map((name) => REGIMES[name]), DAY_REGIME = REGIMES.day, NO_ADD = 0;
const pick = (key                                                                                           )         => RG.slice(1).reduceRight((acc, r, i) => `(regime == ${i + 1} ? ${f(r[key])} : ${acc})`, f(RG[0]?.[key] ?? DAY_REGIME[key]));
const pick3 = (key                           , k        )         => RG.slice(1).reduceRight((acc, r, i) => `(regime == ${i + 1} ? ${f(r[key][k] ?? NO_ADD)} : ${acc})`, f(RG[0]?.[key][k] ?? NO_ADD));
const pickV3 = (key                           )         => `vec3(${[0, 1, 2].map((k) => pick3(key, k)).join(", ")})`;
export const SUN_VS = "#version 300 es\nvoid main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0, 0.0, 1.0); }";
/** sunTables + sunApply per art px, in the same order of operations: fields rounded to 1/QUANT (glow, vignette, wash to nearest, the shaft field up), stepped shafts by level (only where the mask is 0), the sky band as solid row steps, then rint (half to even) and the clamp. */
export const SUN_FS = `#version 300 es
precision highp float;
precision highp int;
uniform sampler2D art, top;
uniform vec2 tile, view;
uniform int sky;
uniform int regime;
out vec4 colour;
const float Q = ${f(QUANT)};
const float SIXTEENTHS = 16.0;
float q(float x) { return floor(x * Q + 0.5) / Q; }
float sq(float d) { return d * d; }
float rint(float x) { return floor(x + 0.5) - (floor(x + 0.5) - x == 0.5 && mod(floor(x + 0.5), 2.0) != 0.0 ? 1.0 : 0.0); }
/** One layer of the chain on (m, o): c * g + ink where it applies. */
vec4 layer(vec4 mo, bool on, float g, vec3 ink) { return on ? vec4(mo.x * g, mo.yzw * g + ink) : mo; }
void main() {
  int i = int(gl_FragCoord.x), j = int(view.y) - 1 - int(gl_FragCoord.y);
  float x = (float(i) + 0.5) / tile.x, y = (float(j) + 0.5) / tile.y, vw = view.x / tile.x, vh = view.y / tile.y, p = ${f(DA)} * x - ${f(DB)} * y, t = ${f(DB)} * x + ${f(DA)} * y;
  float sun = q(exp(-length(vec2(x, y)) / ${f(GLOW.radius)}));
  float e = clamp((length(vec2((x - ${f(VIGNETTE.cx)} * vw) / (${f(VIGNETTE.rx)} * vw), (y - ${f(VIGNETTE.cy)} * vh) / (${f(VIGNETTE.ry)} * vh))) - ${f(VIGNETTE.from)}) / (${f(VIGNETTE.to)} - ${f(VIGNETTE.from)}), 0.0, 1.0), vig = q(e * e * (3.0 - 2.0 * e));
  float wash = q(clamp(${f(WASH.corner)} * exp(-length(vec2(${f(WASH.sx)} * x, ${f(WASH.sy)} * y)) / ${f(WASH.radius)}) + ${f(WASH.band)} * exp(-sq((p - ${f(WASH.bandAt)}) / ${f(WASH.bandWidth)})) * exp(-t / ${f(WASH.fade)}), 0.0, 1.0));
  float lit = 0.0, ln = ${f(F64_ZERO_LN)};
  ${SHAFT.bands.map(([c, w, a]) => `lit += ${f(a)} * exp(-sq((p - ${f(c)}) / ${f(w)})); ln = max(ln, ${f(Math.log(a))} - sq((p - ${f(c)}) / ${f(w)}));`).join(" ")}
  float v = lit * exp(-t / ${f(SHAFT.fade)}), shaft = y < ${f(SHAFT.top)} ? 0.0 : v > 0.0 ? ceil(v * Q) / Q : ln - t / ${f(SHAFT.fade)} > ${f(F64_ZERO_LN)} ? 1.0 / Q : 0.0;
  float level = min(${f(SHAFT_LEVELS)}, floor((shaft * ${f(SHAFT_LEVELS)}) / ${f(SHAFT_PEAK)})), on = texelFetch(top, ivec2(i, j), 0).r == 0.0 ? level : 0.0;
  float kv = 1.0 - ${f(VIGNETTE.dim)} * ${pick("vig")} * vig, kw = 1.0 + ${f(WASH.gain)} * ${pick("wash")} * wash, m = (1.0 + ${f(GLOW.gain)} * ${pick("glow")} * sun) * kv * kw, skyA = sky == 1 && float(j) < tile.y ? ${f(SKY.alpha)} * ${pick("sky")} * (SIXTEENTHS - ${f(SKY.keep)} * floor(${f(SKY.steps)} * float(j) / tile.y)) / SIXTEENTHS : 0.0, keep = 1.0 - skyA;
  vec3 o = (${v3(GLOW.ink)} * ${pick("glowInk")} * ${f(GLOW.inkScale)} * sun * kv + ${v3(VIGNETTE.ink)} * ${pick("vigInk")} * vig) * kw + ${v3(WASH.ink)} * ${pick("washInk")} * wash;
  vec4 mo = vec4(m, o);
  float gain = 1.0 + (${f(SHAFT.gain)} * ${pick("shaft")} - 1.0) * on / ${f(SHAFT_LEVELS)};
  mo = vec4(mo.x * gain, mo.yzw * gain + ${v3(SHAFT.ink)} * ${pick("shaftInk")} * on / ${f(SHAFT_LEVELS)});
  mo = vec4(mo.x * keep, (mo.yzw * keep + ${pickV3("skyInk")} * skyA) * ${pickV3("tone")} + ${pickV3("add")});
  vec3 c = floor(texelFetch(art, ivec2(i, j), 0).rgb * 255.0 + 0.5) * mo.x + mo.yzw;
  colour = vec4(clamp(vec3(rint(c.r), rint(c.g), rint(c.b)), 0.0, 255.0) / 255.0, 1.0);
}`;
                                               
/** EA r5 ruling 1 (Law 13): at most one look per realm, keyed by the host's canvas maker and dropped only with it; a later Test open takes it over (its own warn) and pays no setup. */
const looks = new WeakMap                                   ();
export function sunGl(key        , make                , warn             )        {
  const was = looks.get(key), ear = was === undefined ? { warn } : Object.assign(was.ear, { warn }), look = was?.look ?? lookOn(make(), ear);
  return (looks.set(key, { look, ear }), look);
}
/** One GL pass on `canvas`. `ear.warn` hears the first fallback only; a restored context sets up again, stage by stage, like the first. */
function lookOn(canvas          , ear     )        {
  let gl            = null, stage = 0, dead = false, waited = 0, prog             = null, said = false, fence             = null;
  const cap = { w: 0, h: 0, allocs: 0 }, want = { w: 0, h: 0 }, tex                 = [null, null], at                                                         = { tile: null, view: null, sky: null, regime: null };
  /** r5: a fence after the link and after the warm-up, polled once a frame (never waited on), says the GPU has done that work. r6: after every GPU stage, and `gate` lets the next stage run once it signals (or after `linkWaitFrames`). */
  const signalled = (g    )          => fence !== null && g.getSyncParameter(fence, g.SYNC_STATUS) === g.SIGNALED;
  const fenced = (g    )          => ((fence = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0)), g.flush(), (waited = 0), true);
  const gate = (g    )          => fence === null || signalled(g) || (waited += 1) >= SUN_GL.linkWaitFrames ? ((fence = null), (waited = 0), true) : false;
  const fail = (why        )          => ((dead = true), said || ear.warn(`sunny look ${SUN_GL_FALLBACK}: ${why}`), (said = true), false);
  const attach = (g    , type        , src        )          => {
    const s = g.createShader(type);
    prog ??= g.createProgram();
    if (s === null || prog === null) return fail("no shader");
    g.shaderSource(s, src);
    g.compileShader(s);
    g.attachShader(prog, s);
    return true;
  };
  /** Grow-only, rounded up to capStep: the first size is the view asked; a regrow goes straight to `growPx` px of that view's shape (at least the view), so a walk past the capacity regrows once (Law 13). */
  const size = (w        , h        )          => {
    const k = cap.w === 0 ? 1 : Math.max(1, Math.sqrt(SUN_GL.growPx / (w * h)));
    const [cw, ch] = [Math.max(cap.w, Math.ceil((w * k) / SUN_GL.capStep) * SUN_GL.capStep), Math.max(cap.h, Math.ceil((h * k) / SUN_GL.capStep) * SUN_GL.capStep)];
    [cap.w, cap.h] = [cw, ch];
    if (cw === canvas.width && ch === canvas.height) return false;
    [canvas.width, canvas.height] = [cw, ch];
    cap.allocs += 1;
    return true;
  };
  /** One immutable texture at the capacity: unit 0 the art view (RGBA8), unit 1 the mask (R8); a regrow deletes the one it replaces. */
  const make = (g    , unit        , fmt        )       => {
    g.activeTexture(g.TEXTURE0 + unit);
    g.deleteTexture(tex[unit] ?? null);
    tex[unit] = g.createTexture();
    g.bindTexture(g.TEXTURE_2D, tex[unit] ?? null);
    for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.NEAREST], [g.TEXTURE_MAG_FILTER, g.NEAREST], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]         ) g.texParameteri(g.TEXTURE_2D, k, v);
    g.texStorage2D(g.TEXTURE_2D, 1, fmt, cap.w, cap.h);
  };
  const steps                                                                      = [
    (g) => ((g.getShaderPrecisionFormat(g.FRAGMENT_SHADER, g.HIGH_FLOAT)?.precision ?? NO_BITS) < SUN_GL.highpBits ? fail("no highp float") : (g.getExtension(PARALLEL.ext), true)),
    (g) => attach(g, g.VERTEX_SHADER, SUN_VS),
    (g) => attach(g, g.FRAGMENT_SHADER, SUN_FS),
    (g) => prog !== null && (g.linkProgram(prog), (fence = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0)), true),
    (g) => (waited += 1) >= SUN_GL.linkWaitFrames || signalled(g) || (g.getExtension(PARALLEL.ext) !== null && prog !== null && g.getProgramParameter(prog, PARALLEL.done) === true),
    (g) => {
      if (prog === null || g.getProgramParameter(prog, g.LINK_STATUS) !== true) return fail("shader link");
      g.useProgram(prog);
      for (const [unit, name] of ["art", "top"].entries()) g.uniform1i(g.getUniformLocation(prog, name), unit);
      for (const [k, v] of [[g.UNPACK_ALIGNMENT, 1], [g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE]]         ) g.pixelStorei(k, v);
      for (const name of ["tile", "view", "sky", "regime"]         ) at[name] = g.getUniformLocation(prog, name);
      return true;
    },
    (g, cw, ch) => gate(g) && (fits(cw, ch) || !size(cw, ch) || fenced(g)),
    (g) => gate(g) && (make(g, 0, g.RGBA8), fenced(g)),
    (g) => gate(g) && (make(g, 1, g.R8), fenced(g)),
    (g, cw, ch, warm) => gate(g) && (g.activeTexture(g.TEXTURE0), g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, cw, ch, g.RGBA, g.UNSIGNED_BYTE, warm.art), g.activeTexture(g.TEXTURE0 + 1), g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, cw, ch, g.RED, g.UNSIGNED_BYTE, warm.top), fenced(g)),
    (g, cw, ch, warm) => gate(g) && (warm.prime(), g.viewport(0, 0, cw, ch), g.drawArrays(g.TRIANGLES, 0, 3), fenced(g)),
    (g, _cw, _ch, warm) => gate(g) && (clear(g), warm.show(), fenced(g)),
    (g) => gate(g),
  ];
  const clear = (g    )       => {
    g.clearColor(0, 0, 0, 0);
    g.clear(g.COLOR_BUFFER_BIT);
  };
  canvas.addEventListener?.("webglcontextlost", (e) => (e?.preventDefault(), fail("context lost")));
  canvas.addEventListener?.("webglcontextrestored", () => (([gl, stage, dead, waited, prog, fence, cap.w, cap.h, tex[0], tex[1]] = [null, 0, false, 0, null, null, 0, 0, null, null])));
  const fits = (w        , h        )          => w <= cap.w && h <= cap.h;
  const ready = (view                                                  , warm      )          => {
    if (dead || gl?.isContextLost() === true) return false;
    const w = Math.max(view.artW + 1, want.w), h = Math.max(view.artH + 1, want.h);
    if (stage === steps.length && fits(w, h)) return true;
    stage = stage === steps.length ? REGROW_AT : stage;
    /** r7: the first size before the context, so its drawing buffer is made once (the context's frame). */
    if (gl === null && cap.w === 0) {
      size(w, h);
    }
    gl ??= canvas.getContext(SUN_GL.context, SUN_GL.attrs);
    if (gl === null) return fail("no WebGL2");
    stage += steps[stage]?.(gl, w, h, warm) === true && !dead ? 1 : 0;
    return stage === steps.length;
  };
  return {
    ready, cap,
    fits(w, h) {
      const ok = !dead && stage === steps.length && fits(w, h);
      [want.w, want.h] = ok || dead ? [want.w, want.h] : [Math.max(want.w, w), Math.max(want.h, h)];
      return ok;
    },
    apply(art, top, w, h, tileW, tileH, on, lighting = LIGHTING_DEFAULT) {
      const g = gl;
      if (g === null || !fits(w, h)) return false;
      clear(g);
      g.viewport(0, 0, w, h);
      g.activeTexture(g.TEXTURE0);
      g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, w, h, g.RGBA, g.UNSIGNED_BYTE, art);
      g.activeTexture(g.TEXTURE0 + 1);
      g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, w, h, g.RED, g.UNSIGNED_BYTE, top);
      g.uniform2f(at.tile, tileW, tileH);
      g.uniform2f(at.view, w, h);
      g.uniform1i(at.sky, on ? 1 : 0);
      g.uniform1i(at.regime, regimeIndex(lighting));
      g.drawArrays(g.TRIANGLES, 0, 3);
      return true;
    },
    get wait() { return !dead && (stage < steps.length || !fits(want.w, want.h)); },
  };
}
