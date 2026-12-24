import type { Pixels } from "../../src/runtime/render/index.ts";
import { HUD_DEFAULTS, bakePartnerMini, bakeSkillIcon, bakeUnitBust, planCombatHudLayout, resolveHudModel, type CombatHudState, type HudRect } from "./combat-hud-model.ts";
export type CombatHudCallbacks = { readonly onSpeed: () => void; readonly onPause: () => void; readonly onSkill: (skillId: string) => void; readonly onEnd: () => void };
export type CombatHudHandle = { readonly el: HTMLElement; update(state: CombatHudState): void; remove(): void };
const CSS = "#combat-hud{position:fixed;inset:0;z-index:20;pointer-events:none;font-family:monospace;color:#eef4ff;user-select:none;box-sizing:border-box}#combat-hud *{box-sizing:border-box}.ch-plate{position:fixed;background:#0c1020;border:2px solid #d8b24c;box-shadow:inset 0 0 0 1px #27314a;pointer-events:auto}.ch-portrait{display:flex;align-items:center;gap:6px;padding:4px}.ch-bust{width:64px;height:64px;border:2px solid #d8b24c;background:#101420;image-rendering:pixelated;flex:none}.ch-gauges{display:flex;flex-direction:column;gap:5px;flex:1;min-width:0}.ch-row{display:flex;align-items:center;gap:4px;font-size:11px;font-weight:700;letter-spacing:0.5px;line-height:1}.ch-lbl{width:26px;flex:none}.ch-ctr-lbl{color:#f8cc48}.ch-ult-lbl{color:#b698ff}.ch-segs{display:flex;align-items:center;height:11px;flex:1}.ch-seg{height:11px;border:1px solid #6b5222;background:#221c16;flex:1}.ch-seg.on{background:linear-gradient(180deg,#ffd870,#f4b43a);border-color:#ffe594}.ch-bar{height:10px;flex:1;border:1px solid #485878;background:#161c2c;overflow:hidden}.ch-bar-fill{height:100%;background:linear-gradient(90deg,#8c5aff,#4ce8ff)}.ch-comp{display:flex;align-items:center;gap:5px}.ch-mini{width:22px;height:16px;border:1px solid #48f4ff;background:#101420;image-rendering:pixelated;flex:none}.ch-comp-bar{height:7px;flex:1;border:1px solid #2b6878;background:#121c24;overflow:hidden}.ch-comp-fill{height:100%;background:#48f4ff}.ch-topr{display:flex;align-items:center;gap:2px;padding:0 2px}.ch-wave{font-size:11px;font-weight:700;color:#f8cc48;padding:0 4px;white-space:nowrap;flex:1;text-align:center}.ch-btn{margin:0;padding:0;border:2px solid #8a7340;background:#141b2e;color:#eef4ff;font:700 12px monospace;cursor:pointer;touch-action:manipulation;display:flex;align-items:center;justify-content:center;flex:none}.ch-btn.active{border-color:#48f4ff;color:#48f4ff;background:#18273e}.ch-btn:disabled{opacity:0.45;cursor:default}.ch-orbs{display:flex;flex-direction:column;justify-content:space-between;padding:5px 7px;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,0 100%)}.ch-orb{width:46px;height:46px;border-radius:50%;border:2px solid #d8b24c;background:#181422;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;font:700 14px monospace;color:#fff;text-shadow:1px 1px 0 #0a0b14}.ch-orb:nth-child(2){align-self:flex-end}.ch-orb-fill{position:absolute;left:0;right:0;bottom:0}.ch-orb.ruby .ch-orb-fill{background:linear-gradient(180deg,#ff6670,#c82438)}.ch-orb.cyan .ch-orb-fill{background:linear-gradient(180deg,#70f0ff,#1a98c8)}.ch-orb-val{position:relative;z-index:1}.ch-end{position:fixed;pointer-events:auto;border:2px solid #d8b24c;background:#141a2c;color:#f8cc48;font:700 13px monospace;letter-spacing:1px}.ch-skill{position:fixed;pointer-events:auto;flex-direction:column;gap:2px;padding:3px 2px;border:2px solid #8a7340;background:#101628}.ch-skill.ult{border-color:#f8cc48}.ch-skill-ico{width:32px;height:32px;image-rendering:pixelated}.ch-skill-lbl{font-size:10px;font-weight:700;letter-spacing:0.4px;line-height:1}.ch-skill-cost{position:absolute;top:2px;right:2px;padding:0 3px;background:#0a0e1a;border:1px solid #48f4ff;color:#48f4ff;font-size:9px;line-height:12px}";
const pct = (v: number, m: number): string => Math.max(0, Math.min(100, Math.round((v / m) * 100))) + "%";
const mk = <K extends keyof HTMLElementTagNameMap>(tag: K, props?: Partial<HTMLElementTagNameMap[K]>): HTMLElementTagNameMap[K] => Object.assign(document.createElement(tag), props);
const place = (el: HTMLElement, r: HudRect | undefined): void => {
  if (r === undefined) return;
  Object.assign(el.style, { left: r.x + "px", top: r.y + "px", width: r.w + "px", height: r.h + "px" });
};
const size = (el: HTMLElement, r: HudRect | undefined): void => {
  if (r === undefined) return;
  Object.assign(el.style, { width: r.w + "px", height: r.h + "px" });
};
function paint(c: HTMLCanvasElement, px: Pixels): void {
  const g = c.getContext("2d");
  if (g === null) return;
  g.imageSmoothingEnabled = false;
  g.putImageData(new ImageData(new Uint8ClampedArray(px.data), px.w, px.h), 0, 0);
}
export function createCombatHud(initial: CombatHudState, cb: CombatHudCallbacks): CombatHudHandle {
  const el = mk("div", { id: "combat-hud" });
  el.append(mk("style", { textContent: CSS }));
  const portrait = mk("div", { className: "ch-plate ch-portrait" });
  const bust = mk("canvas", { width: HUD_DEFAULTS.bustSize, height: HUD_DEFAULTS.bustSize, className: "ch-bust" });
  const gauges = mk("div", { className: "ch-gauges" });
  portrait.append(bust, gauges);
  const topRight = mk("div", { className: "ch-plate ch-topr" });
  const waveEl = mk("span", { className: "ch-wave" });
  const speedBtn = mk("button", { type: "button", className: "ch-btn" });
  speedBtn.dataset["hud"] = "speed";
  speedBtn.addEventListener("click", cb.onSpeed);
  const pauseBtn = mk("button", { type: "button", className: "ch-btn" });
  pauseBtn.dataset["hud"] = "pause";
  pauseBtn.addEventListener("click", cb.onPause);
  topRight.append(waveEl, speedBtn, pauseBtn);
  const orbPlate = mk("div", { className: "ch-plate ch-orbs" });
  const endBtn = mk("button", { type: "button", className: "ch-btn ch-end", textContent: "END" });
  endBtn.dataset["hud"] = "end";
  endBtn.addEventListener("click", cb.onEnd);
  const miniCanvas = mk("canvas", { width: HUD_DEFAULTS.miniSize, height: HUD_DEFAULTS.miniSize, className: "ch-mini" });
  const skillButtons = new Map<string, HTMLButtonElement>();
  el.append(portrait, topRight, orbPlate, endBtn);
  let lastState = initial;
  const update = (state: CombatHudState): void => {
    lastState = state;
    const layout = planCombatHudLayout(window.innerWidth || 360, window.innerHeight || 800, state.skills.map((s) => s.id));
    const model = resolveHudModel(state);
    paint(bust, bakeUnitBust(state.unitId));
    place(portrait, layout.portrait);
    place(topRight, layout.topRight);
    place(orbPlate, layout.orbPlate);
    const btnMap = new Map(layout.buttons.map((b) => [b.id, b]));
    size(speedBtn, btnMap.get("speed"));
    size(pauseBtn, btnMap.get("pause"));
    place(endBtn, btnMap.get("end"));
    endBtn.disabled = model.readOnly;
    waveEl.textContent = state.waveLabel;
    speedBtn.textContent = state.speed === HUD_DEFAULTS.fastScale ? "2X" : "1X";
    speedBtn.classList.toggle("active", state.speed === HUD_DEFAULTS.fastScale);
    pauseBtn.textContent = state.paused ? "▶" : "||";
    pauseBtn.classList.toggle("active", state.paused);
    gauges.replaceChildren();
    for (const seg of model.segments) {
      const row = mk("div", { className: "ch-row" }), track = mk("div", { className: "ch-segs" });
      track.style.gap = seg.track.gapPx + "px";
      for (const s of seg.track.segments) track.append(mk("span", { className: s.filled ? "ch-seg on" : "ch-seg" }));
      row.append(mk("span", { className: "ch-lbl ch-ctr-lbl", textContent: seg.label }), track);
      gauges.append(row);
    }
    for (const bar of model.bars) {
      const row = mk("div", { className: "ch-row" }), box = mk("div", { className: "ch-bar" }), fill = mk("div", { className: "ch-bar-fill" });
      fill.style.width = pct(bar.value, bar.max);
      box.append(fill);
      row.append(mk("span", { className: "ch-lbl ch-ult-lbl", textContent: bar.label }), box);
      gauges.append(row);
    }
    if (model.companion !== null) {
      paint(miniCanvas, bakePartnerMini(model.companion.id));
      const comp = mk("div", { className: "ch-comp" }), bar = mk("div", { className: "ch-comp-bar" }), fill = mk("div", { className: "ch-comp-fill" });
      fill.style.width = pct(model.companion.hp, model.companion.maxHp);
      bar.append(fill);
      comp.append(miniCanvas, bar);
      gauges.append(comp);
    }
    orbPlate.style.display = model.orbs.length > 0 ? "flex" : "none";
    orbPlate.replaceChildren();
    for (const orb of model.orbs) {
      const o = mk("div", { className: "ch-orb " + orb.tone }), fill = mk("div", { className: "ch-orb-fill" });
      fill.style.height = pct(orb.value, orb.max);
      o.append(fill, mk("span", { className: "ch-orb-val", textContent: String(orb.value) }));
      orbPlate.append(o);
    }
    const activeIds = new Set(state.skills.map((s) => s.id));
    for (const [id, b] of skillButtons) {
      if (activeIds.has(id)) continue;
      b.remove();
      skillButtons.delete(id);
    }
    for (const skill of state.skills) {
      let btn = skillButtons.get(skill.id);
      if (btn === undefined) {
        btn = mk("button", { type: "button", className: skill.emphasis === "ult" ? "ch-btn ch-skill ult" : "ch-btn ch-skill" });
        btn.dataset["hud"] = skill.id;
        const ico = mk("canvas", { width: HUD_DEFAULTS.iconSize, height: HUD_DEFAULTS.iconSize, className: "ch-skill-ico" });
        paint(ico, bakeSkillIcon(skill.id));
        btn.append(ico);
        if (skill.cost !== undefined) {
          btn.append(mk("span", { className: "ch-skill-cost", textContent: String(skill.cost) }));
        }
        btn.append(mk("span", { className: "ch-skill-lbl", textContent: skill.label }));
        btn.addEventListener("click", () => cb.onSkill(skill.id));
        skillButtons.set(skill.id, btn);
        el.append(btn);
      }
      btn.disabled = model.readOnly;
      place(btn, btnMap.get(skill.id));
    }
  };
  const onResize = (): void => update(lastState);
  window.addEventListener("resize", onResize);
  document.body.append(el);
  update(initial);
  const remove = (): void => {
    window.removeEventListener("resize", onResize);
    el.remove();
  };
  return { el, update, remove };
}
