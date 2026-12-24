import type { Pixels } from "../../src/runtime/render/index.ts";
import { HUD_DEFAULTS, bakePartnerMini, bakeSkillIcon, bakeUnitBust, planCombatHudLayout, planH3OverlayLayout, planWireTrayLayout, resolveHudModel, type CombatHudState, type HudRect } from "./combat-hud-model.ts";
export type CombatHudCallbacks = { readonly onSpeed: () => void; readonly onPause: () => void; readonly onSkill: (skillId: string) => void; readonly onEnd: () => void; readonly onTargetPick?: (targetId: string) => void; readonly onTargetCancel?: () => void; readonly onQueueRemove?: (actionId: string) => void; readonly onQueueClear?: () => void; readonly onReady?: () => void; readonly onWireOrient?: (orient: "h" | "v" | "d1" | "d2") => void; readonly onWireConfirm?: () => void; readonly onWireCancel?: () => void };
export type CombatHudHandle = { readonly el: HTMLElement; update(state: CombatHudState): void; remove(): void };
const CSS = "#combat-hud{position:fixed;inset:0;z-index:20;pointer-events:none;font-family:monospace;color:#eef4ff;user-select:none;box-sizing:border-box}#combat-hud *{box-sizing:border-box}.ch-plate{position:fixed;background:#0c1020;border:2px solid #d8b24c;box-shadow:inset 0 0 0 1px #27314a;pointer-events:auto}.ch-portrait{display:flex;align-items:center;gap:6px;padding:4px}.ch-bust{width:64px;height:64px;border:2px solid #d8b24c;background:#101420;image-rendering:pixelated;flex:none}.ch-gauges{display:flex;flex-direction:column;gap:5px;flex:1;min-width:0}.ch-row{display:flex;align-items:center;gap:4px;font-size:11px;font-weight:700;letter-spacing:0.5px;line-height:1}.ch-lbl{width:26px;flex:none}.ch-ctr-lbl{color:#f8cc48}.ch-ult-lbl{color:#b698ff}.ch-segs{display:flex;align-items:center;height:11px;flex:1}.ch-seg{height:11px;border:1px solid #6b5222;background:#221c16;flex:1}.ch-seg.on{background:linear-gradient(180deg,#ffd870,#f4b43a);border-color:#ffe594}.ch-bar{height:10px;flex:1;border:1px solid #485878;background:#161c2c;overflow:hidden}.ch-bar-fill{height:100%;background:linear-gradient(90deg,#8c5aff,#4ce8ff)}.ch-comp{display:flex;align-items:center;gap:5px}.ch-mini{width:22px;height:16px;border:1px solid #48f4ff;background:#101420;image-rendering:pixelated;flex:none}.ch-comp-bar{height:7px;flex:1;border:1px solid #2b6878;background:#121c24;overflow:hidden}.ch-comp-fill{height:100%;background:#48f4ff}.ch-topr{display:flex;align-items:center;gap:2px;padding:0 2px}.ch-wave{font-size:11px;font-weight:700;color:#f8cc48;padding:0 4px;white-space:nowrap;flex:1;text-align:center}.ch-btn{margin:0;padding:0;border:2px solid #8a7340;background:#141b2e;color:#eef4ff;font:700 12px monospace;cursor:pointer;touch-action:manipulation;display:flex;align-items:center;justify-content:center;flex:none}.ch-btn.active{border-color:#48f4ff;color:#48f4ff;background:#18273e}.ch-btn:disabled{opacity:0.45;cursor:default}.ch-orbs{display:flex;flex-direction:column;justify-content:space-between;padding:5px 7px;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,0 100%)}.ch-orb{width:46px;height:46px;border-radius:50%;border:2px solid #d8b24c;background:#181422;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;font:700 14px monospace;color:#fff;text-shadow:1px 1px 0 #0a0b14}.ch-orb:nth-child(2){align-self:flex-end}.ch-orb-fill{position:absolute;left:0;right:0;bottom:0}.ch-orb.ruby .ch-orb-fill{background:linear-gradient(180deg,#ff6670,#c82438)}.ch-orb.cyan .ch-orb-fill{background:linear-gradient(180deg,#70f0ff,#1a98c8)}.ch-orb-val{position:relative;z-index:1}.ch-end{position:fixed;pointer-events:auto;border:2px solid #d8b24c;background:#141a2c;color:#f8cc48;font:700 13px monospace;letter-spacing:1px}.ch-skill{position:fixed;pointer-events:auto;flex-direction:column;gap:2px;padding:3px 2px;border:2px solid #8a7340;background:#101628}.ch-skill.ult{border-color:#f8cc48}.ch-skill-ico{width:32px;height:32px;image-rendering:pixelated}.ch-skill-lbl{font-size:10px;font-weight:700;letter-spacing:0.4px;line-height:1}.ch-skill-cost{position:absolute;top:2px;right:2px;padding:0 3px;background:#0a0e1a;border:1px solid #48f4ff;color:#48f4ff;font-size:9px;line-height:12px}.ch-orb-wrap{position:relative;display:flex}.ch-orb-wrap:nth-child(2){align-self:flex-end}.ch-orb-delta{position:absolute;top:-5px;right:-4px;z-index:2;padding:1px 4px;background:#0a1426;border:1px solid #48f4ff;color:#48f4ff;font:700 10px monospace;line-height:11px}.ch-end.ready{border-color:#48f4ff;background:#102b3c;color:#48f4ff;box-shadow:0 0 8px rgba(72,244,255,0.45)}.ch-clear{position:fixed;pointer-events:auto;border:2px solid #8a7340;background:#141a2c;color:#eef4ff;font:700 11px monospace}.ch-queue{position:fixed;pointer-events:auto;display:flex;align-items:center;gap:2px;padding:0 4px;overflow:hidden}.ch-qchip{min-width:44px;min-height:44px;width:76px;border:1px solid #d8b24c;background:#141d32;color:#eef4ff;font:700 9px monospace;padding:0 1px;cursor:pointer;white-space:nowrap;display:flex;align-items:center;justify-content:center}.ch-qsep{color:#f8cc48;font-size:10px;font-weight:700}.ch-picker{position:fixed;pointer-events:auto}.ch-phead{position:absolute;left:8px;top:14px;font:700 12px monospace;color:#f8cc48;letter-spacing:0.6px}.ch-pback{position:fixed;pointer-events:auto;border:2px solid #d8b24c;background:#182038;color:#eef4ff;font:700 11px monospace}.ch-tcard{position:fixed;pointer-events:auto;flex-direction:column;align-items:flex-start;justify-content:center;gap:3px;padding:4px 8px;border:2px solid #d8b24c;background:#121a30;text-align:left}.ch-trow{display:flex;align-items:center;gap:5px;width:100%;font-size:11px;font-weight:700}.ch-tbadge{padding:1px 4px;background:#f8cc48;color:#0c1020;font-size:10px;font-weight:700}.ch-thaz{margin-left:auto;color:#ff6670;font-size:9px}.ch-thp{width:100%;height:6px;background:#1b1620;border:1px solid #6b3040;overflow:hidden}.ch-thp-fill{height:100%;background:#ff4d64}.ch-thp-txt{font-size:9px;color:#b8c8e8}.ch-wtray{position:fixed;pointer-events:auto}.ch-worient{position:fixed;pointer-events:auto;border:2px solid #8a7340;background:#121a30;color:#48f4ff;font:700 18px monospace}.ch-worient.on{border-color:#f8cc48;background:#1b2c44;color:#eef4ff;box-shadow:inset 0 0 0 1px #48f4ff}.ch-wconfirm{position:fixed;pointer-events:auto;border:2px solid #48f4ff;background:#123044;color:#eef4ff;font:700 12px monospace;letter-spacing:0.8px}";
const pct = (v: number, m: number): string => Math.max(0, Math.min(100, Math.round((v / m) * 100))) + "%";
const EMPTY_Q: readonly never[] = [];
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
  endBtn.addEventListener("click", () => ((lastState.queue?.length ?? HUD_DEFAULTS.zero) > HUD_DEFAULTS.zero && cb.onReady !== undefined ? cb.onReady() : cb.onEnd()));
  const clearBtn = mk("button", { type: "button", className: "ch-btn ch-clear", textContent: "CLEAR" }), queueBar = mk("div", { id: "combat-queue", className: "ch-plate ch-queue" }), pickerTray = mk("div", { id: "combat-picker", className: "ch-plate ch-picker" }), pickerHead = mk("span", { className: "ch-phead" }), pickerBack = mk("button", { type: "button", className: "ch-btn ch-pback", textContent: "< BACK" }), targetBtns: HTMLButtonElement[] = [];
  clearBtn.dataset["hud"] = "clear";
  clearBtn.addEventListener("click", () => cb.onQueueClear?.());
  pickerBack.dataset["hud"] = "picker-back";
  pickerBack.addEventListener("click", () => cb.onTargetCancel?.());
  pickerTray.append(pickerHead);
  const miniCanvas = mk("canvas", { width: HUD_DEFAULTS.miniSize, height: HUD_DEFAULTS.miniSize, className: "ch-mini" });
  const skillButtons = new Map<string, HTMLButtonElement>();
  const wireTray = mk("div", { id: "combat-wire-tray", className: "ch-plate ch-wtray" }), wireBack = mk("button", { type: "button", className: "ch-btn ch-pback", textContent: "< BACK" }), wireConfirm = mk("button", { type: "button", className: "ch-btn ch-wconfirm", textContent: "SET WIRE > QUEUE" });
  wireBack.dataset["hud"] = "wire-back";
  wireBack.addEventListener("click", () => cb.onWireCancel?.());
  wireConfirm.dataset["hud"] = "wire-confirm";
  wireConfirm.addEventListener("click", () => cb.onWireConfirm?.());
  const wireOrients = ([["h", "—"], ["v", "|"], ["d1", "/"], ["d2", "\\"]] as const).map(([id, glyph]) => {
    const b = mk("button", { type: "button", className: "ch-btn ch-worient", textContent: glyph });
    b.dataset["hud"] = "wire-orient-" + id;
    b.addEventListener("click", () => cb.onWireOrient?.(id));
    return { id, b };
  });
  el.append(portrait, topRight, orbPlate, endBtn, clearBtn, queueBar, pickerTray, pickerBack, wireTray, wireBack, wireConfirm, ...wireOrients.map((o) => o.b));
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
    const locked = model.readOnly || state.playing === true, qItems = state.queue ?? EMPTY_Q, hasQ = qItems.length > HUD_DEFAULTS.zero;
    place(endBtn, btnMap.get("end"));
    Object.assign(endBtn, { textContent: hasQ ? "READY" : "END", disabled: locked });
    endBtn.dataset["hud"] = hasQ ? "ready" : "end";
    endBtn.classList.toggle("ready", hasQ);
    const h3 = planH3OverlayLayout(layout, state.targetPicker?.targets.map((t) => t.id) ?? EMPTY_Q, qItems.length);
    clearBtn.disabled = locked;
    clearBtn.style.display = h3.clearBtn !== null ? "flex" : "none";
    queueBar.style.display = h3.queueRibbon !== null ? "flex" : "none";
    place(clearBtn, h3.clearBtn ?? undefined);
    place(queueBar, h3.queueRibbon ?? undefined);
    queueBar.replaceChildren();
    qItems.forEach((item, idx) => {
      const chip = mk("button", { type: "button", className: "ch-qchip", textContent: (idx + 1) + ": " + item.label, disabled: locked });
      chip.addEventListener("click", () => cb.onQueueRemove?.(item.id));
      queueBar.append(...(idx > HUD_DEFAULTS.zero ? [mk("span", { className: "ch-qsep", textContent: ">" }), chip] : [chip]));
    });
    targetBtns.splice(HUD_DEFAULTS.zero).forEach((tb) => tb.remove());
    const picker = state.targetPicker, showPicker = picker !== undefined && h3.pickerTray !== null && !locked;
    pickerTray.style.display = showPicker ? "block" : "none";
    pickerBack.style.display = showPicker ? "flex" : "none";
    if (showPicker && h3.pickerTray !== null && h3.pickerBack !== null) {
      [pickerTray, pickerBack].forEach((n, i) => place(n, i === 0 ? h3.pickerTray ?? undefined : h3.pickerBack ?? undefined));
      pickerHead.textContent = picker.skillLabel + " > TARGET";
      picker.targets.forEach((t, idx) => {
        const tb = mk("button", { type: "button", className: "ch-btn ch-tcard" }), row = mk("div", { className: "ch-trow" }), hpBar = mk("div", { className: "ch-thp" }), hpFill = mk("div", { className: "ch-thp-fill" });
        tb.dataset["hud"] = "target-" + t.id;
        row.append(mk("span", { className: "ch-tbadge", textContent: t.badge }), mk("span", { textContent: t.name }), ...(t.stepsOnHazard === true ? [mk("span", { className: "ch-thaz", textContent: "!HAZ" })] : []));
        hpFill.style.width = pct(t.hp, t.maxHp);
        hpBar.append(hpFill);
        tb.append(row, hpBar, mk("span", { className: "ch-thp-txt", textContent: t.hp + "/" + t.maxHp + " HP" }));
        tb.addEventListener("click", () => cb.onTargetPick?.(t.id));
        place(tb, h3.targetCards[idx]);
        targetBtns.push(tb);
        el.append(tb);
      });
    }
    const wp = state.wirePicker, showWire = wp !== undefined && !locked, wl = planWireTrayLayout(layout, qItems.length);
    wireTray.style.display = showWire ? "block" : "none";
    wireBack.style.display = showWire ? "flex" : "none";
    wireConfirm.style.display = showWire ? "flex" : "none";
    wireOrients.forEach((o, i) => {
      o.b.style.display = showWire ? "flex" : "none";
      o.b.classList.toggle("on", wp?.orient === o.id);
      if (showWire) {
        place(o.b, wl.orientBtns[i]);
      }
    });
    if (showWire) {
      place(wireTray, wl.tray);
      place(wireBack, wl.backBtn);
      place(wireConfirm, wl.confirmBtn);
      wireConfirm.disabled = !wp.canConfirm;
    }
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
      const row = mk("div", { className: "ch-row" }), box = mk("div", { className: "ch-bar" }), fill = mk("div", { className: "ch-bar-fill " + bar.tone });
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
      const wrap = mk("div", { className: "ch-orb-wrap" }), o = mk("div", { className: "ch-orb " + orb.tone }), fill = mk("div", { className: "ch-orb-fill" });
      fill.style.height = pct(orb.value, orb.max);
      o.append(fill, mk("span", { className: "ch-orb-val", textContent: String(orb.value) }));
      const showDelta = orb.tone === "cyan" && state.auraDelta !== undefined && state.auraDelta !== HUD_DEFAULTS.zero;
      wrap.append(o, ...(showDelta ? [mk("span", { className: "ch-orb-delta", textContent: ((state.auraDelta ?? HUD_DEFAULTS.zero) > HUD_DEFAULTS.zero ? "+" : "") + String(state.auraDelta) })] : []));
      orbPlate.append(wrap);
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
      btn.disabled = locked || (state.disabledSkills?.includes(skill.id) ?? HUD_DEFAULTS.readOnly);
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
