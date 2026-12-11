import { BAYER, BAYER_N, GLOW, QUANT, SHAFT, SKY, VIGNETTE, WASH } from "../render/index.js";
/** F3c-b2 r3 (EA ruling, 10 Dec): the look's per-pixel pass on the GPU, no read-back. One WebGL2 draw grades the composed art view with sun.ts's r6b chain (sunTables then sunApply, the JS reference the U4 gate checks) in a fragment shader at highp.
 * The chain's constants come from sun.ts's named ones; the view's tile size and the sky band switch are uniforms; the "on top" mask is one R8 texture, one byte per art px of the view (Law 13: one texture, refilled each frame). */
export const SUN_GL = { context: "webgl2", attrs: { alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: false, preserveDrawingBuffer: false }, highpBits: 23 }         ;
/** Named fallback: no WebGL2, no fragment highp (mediump cannot hold the U4 gate), a failed compile or link, or a lost context draw the frame ungraded, said once, until the context is restored. */
export const SUN_GL_FALLBACK = "ungraded";
/** KHR_parallel_shader_compile: the program compiles off the frame; until it is done frames draw ungraded. */
const PARALLEL = { ext: "KHR_parallel_shader_compile", done: 0x91b1 }         , NO_BITS = 0;
                  
                                                                                                                                                                                                                                                                                                                                                             
                                            
                                                                                                                                                                                                    
                                                                                                                                                                        
                                                                                                                                                                                                                                                 
                                                                                                                                                                                                               
                                                                                                                                                                                                           
  
                                                                                                                                                                                                                            
                                                                                                                                                                              
const f = (n        )         => (Number.isInteger(n) ? `${n}.0` : `${n}`), v3 = (a                   )         => `vec3(${a.map(f).join(", ")})`, [DA, DB] = SHAFT.dir;
/** The JS reference rounds the shaft field up in float64, so a far-tail field still lights Bayer cell 0 until the product rounds to 0 below 2^-1075; float32 underflows first, so the shader keeps that tail by its log. */
const F64_ZERO_LN = -1075 * Math.LN2;
export const SUN_VS = "#version 300 es\nvoid main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0, 0.0, 1.0); }";
/** sunTables + sunApply per art px, in the same order of operations: fields rounded to 1/QUANT (glow, vignette, wash to nearest, the shaft field up), Bayer-dithered shafts only where the mask is 0, the sky band, then rint (half to even) and the clamp. */
export const SUN_FS = `#version 300 es
precision highp float;
precision highp int;
uniform sampler2D art;
uniform sampler2D top;
uniform vec2 tile;
uniform int sky;
out vec4 colour;
const float Q = ${f(QUANT)};
const int BAYER[${BAYER_N}] = int[${BAYER_N}](${BAYER.join(", ")});
float q(float x) { return floor(x * Q + 0.5) / Q; }
float sq(float d) { return d * d; }
float rint(float x) { return floor(x + 0.5) - (floor(x + 0.5) - x == 0.5 && mod(floor(x + 0.5), 2.0) != 0.0 ? 1.0 : 0.0); }
/** One layer of the chain on (m, o): c * g + ink where it applies. */
vec4 layer(vec4 mo, bool on, float g, vec3 ink) { return on ? vec4(mo.x * g, mo.yzw * g + ink) : mo; }
void main() {
  ivec2 size = textureSize(art, 0);
  int i = int(gl_FragCoord.x), j = size.y - 1 - int(gl_FragCoord.y);
  float x = (float(i) + 0.5) / tile.x, y = (float(j) + 0.5) / tile.y, vw = float(size.x) / tile.x, vh = float(size.y) / tile.y, p = ${f(DA)} * x - ${f(DB)} * y, t = ${f(DB)} * x + ${f(DA)} * y;
  float sun = q(exp(-length(vec2(x, y)) / ${f(GLOW.radius)}));
  float e = clamp((length(vec2((x - ${f(VIGNETTE.cx)} * vw) / (${f(VIGNETTE.rx)} * vw), (y - ${f(VIGNETTE.cy)} * vh) / (${f(VIGNETTE.ry)} * vh))) - ${f(VIGNETTE.from)}) / (${f(VIGNETTE.to)} - ${f(VIGNETTE.from)}), 0.0, 1.0), vig = q(e * e * (3.0 - 2.0 * e));
  float wash = q(clamp(${f(WASH.corner)} * exp(-length(vec2(${f(WASH.sx)} * x, ${f(WASH.sy)} * y)) / ${f(WASH.radius)}) + ${f(WASH.band)} * exp(-sq((p - ${f(WASH.bandAt)}) / ${f(WASH.bandWidth)})) * exp(-t / ${f(WASH.fade)}), 0.0, 1.0));
  float lit = 0.0, ln = ${f(F64_ZERO_LN)};
  ${SHAFT.bands.map(([c, w, a]) => `lit += ${f(a)} * exp(-sq((p - ${f(c)}) / ${f(w)})); ln = max(ln, ${f(Math.log(a))} - sq((p - ${f(c)}) / ${f(w)}));`).join(" ")}
  float v = lit * exp(-t / ${f(SHAFT.fade)}), shaft = y < ${f(SHAFT.top)} ? 0.0 : v > 0.0 ? ceil(v * Q) / Q : ln - t / ${f(SHAFT.fade)} > ${f(F64_ZERO_LN)} ? 1.0 / Q : 0.0;
  int cell = BAYER[(j % 4) * 4 + i % 4];
  float kv = 1.0 - ${f(VIGNETTE.dim)} * vig, kw = 1.0 + ${f(WASH.gain)} * wash, m = (1.0 + ${f(GLOW.gain)} * sun) * kv * kw, keep = 1.0 - ${f(SKY.alpha)};
  vec3 o = (${v3(GLOW.ink)} * ${f(GLOW.inkScale)} * sun * kv + ${v3(VIGNETTE.ink)} * vig) * kw + ${v3(WASH.ink)} * wash;
  vec4 mo = layer(vec4(m, o), float(cell) / ${f(BAYER_N)} < shaft && texelFetch(top, ivec2(i, j), 0).r == 0.0, ${f(SHAFT.gain)}, ${v3(SHAFT.ink)});
  mo = layer(mo, sky == 1 && float(j) < tile.y && cell < ${BAYER_N} - ${SKY.keep} * int(floor(${f(SKY.steps)} * float(j) / tile.y)), keep, ${v3(SKY.ink)} * ${f(SKY.alpha)});
  vec3 c = floor(texelFetch(art, ivec2(i, j), 0).rgb * 255.0 + 0.5) * mo.x + mo.yzw;
  colour = vec4(clamp(vec3(rint(c.r), rint(c.g), rint(c.b)), 0.0, 255.0) / 255.0, 1.0);
}`;
/** One GL pass on `canvas` (the caller draws it back 1:1). `warn` hears the first fallback only; `wake` asks for a redraw when a restored context can grade again. */
export function sunGl(canvas          , warn                           , wake            )        {
  let gl            = null, prog             = null, said = false, tile             = null, sky             = null;
  const fail = (why        )       => {
    if (said) return null;
    said = true;
    warn(`sunny look ${SUN_GL_FALLBACK}: ${why}`);
    return null;
  };
  const shader = (g    , type        , src        )             => {
    const s = g.createShader(type);
    if (s === null) return null;
    g.shaderSource(s, src);
    g.compileShader(s);
    return s;
  };
  const init = ()            => {
    const g = canvas.getContext(SUN_GL.context, SUN_GL.attrs);
    if (g === null) return fail("no WebGL2");
    if ((g.getShaderPrecisionFormat(g.FRAGMENT_SHADER, g.HIGH_FLOAT)?.precision ?? NO_BITS) < SUN_GL.highpBits) return fail("no highp float");
    g.getExtension(PARALLEL.ext);
    const vs = shader(g, g.VERTEX_SHADER, SUN_VS), fs = shader(g, g.FRAGMENT_SHADER, SUN_FS), p = g.createProgram();
    if (vs === null || fs === null || p === null) return fail("no shader");
    g.attachShader(p, vs);
    g.attachShader(p, fs);
    g.linkProgram(p);
    prog = p;
    return g;
  };
  /** First use after the link: check it, then bind the two textures (unit 0 the art view, unit 1 the mask) and the samplers. */
  const bind = (g    , p     )          => {
    prog = null;
    if (g.getProgramParameter(p, g.LINK_STATUS) !== true) {
      gl = fail("shader link");
      return false;
    }
    g.useProgram(p);
    for (const [unit, name] of ["art", "top"].entries()) {
      g.activeTexture(g.TEXTURE0 + unit);
      g.bindTexture(g.TEXTURE_2D, g.createTexture());
      g.uniform1i(g.getUniformLocation(p, name), unit);
      for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.NEAREST], [g.TEXTURE_MAG_FILTER, g.NEAREST], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]         ) g.texParameteri(g.TEXTURE_2D, k, v);
    }
    g.pixelStorei(g.UNPACK_ALIGNMENT, 1);
    g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE);
    [tile, sky] = [g.getUniformLocation(p, "tile"), g.getUniformLocation(p, "sky")];
    return true;
  };
  canvas.addEventListener?.("webglcontextlost", (e) => (e?.preventDefault(), (gl = fail("context lost"))));
  canvas.addEventListener?.("webglcontextrestored", () => ((gl = init()), wake()));
  /** Made with the driver, before its first frame: the compile starts while the page loads. */
  gl = init();
  const ready = ()          => {
    const g = gl, p = prog;
    if (g === null || g.isContextLost()) return false;
    return p === null || ((g.getExtension(PARALLEL.ext) === null || g.getProgramParameter(p, PARALLEL.done) === true) && bind(g, p));
  };
  return {
    ready,
    apply(art, top, w, h, tileW, tileH, on) {
      const g = gl;
      if (!ready() || g === null) return false;
      if (canvas.width !== w || canvas.height !== h) {
        [canvas.width, canvas.height] = [w, h];
        g.viewport(0, 0, w, h);
      }
      g.activeTexture(g.TEXTURE0);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, art);
      g.activeTexture(g.TEXTURE0 + 1);
      g.texImage2D(g.TEXTURE_2D, 0, g.R8, w, h, 0, g.RED, g.UNSIGNED_BYTE, top);
      g.uniform2f(tile, tileW, tileH);
      g.uniform1i(sky, on ? 1 : 0);
      g.drawArrays(g.TRIANGLES, 0, 3);
      return true;
    },
    get wait() { return gl !== null && prog !== null; },
  };
}
