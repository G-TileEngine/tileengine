import { DPAD_DIRS } from "./stage-frame.js";
import { QTE_SLOT_TEXT, ROAM_DEFAULTS,                 } from "./roam-afterglow.js";
const mk =                                        (tag   , props                                    )                           => Object.assign(document.createElement(tag), props);
const ROAM_CSS = "#area-clear{position:fixed;left:0;right:0;top:96px;z-index:25;text-align:center;font:700 28px monospace;letter-spacing:6px;color:#f8cc48;text-shadow:0 0 10px #000,2px 2px 0 #0a0b14;pointer-events:none;display:none}#area-clear.on{display:block}#roam-dpad.h4a button{width:46px;height:46px;min-width:46px;min-height:46px;padding:0;border:2px solid #8a7340;border-radius:8px;background:#161c2c;color:#48f4ff;font-size:16px;line-height:1;box-sizing:border-box;touch-action:manipulation}#roam-dpad.h4a button:active{border-color:#48f4ff;background:#1e2940}#roam-dpad.h4a{grid-template-columns:repeat(3,46px);grid-template-rows:repeat(3,46px);gap:4px;left:12px;bottom:12px;animation:h4a-slide .42s ease both}#roam-dpad.h4a.still{animation:none}#roam-dpad.h4a .dpad-hub{grid-column:2;grid-row:2;border-color:#8a7340;border-radius:50%}@keyframes h4a-slide{from{transform:translateY(180px);opacity:0}to{transform:none;opacity:1}}#roam-interact{position:fixed;right:12px;bottom:12px;z-index:20;width:min(176px,calc(100vw - 180px));height:64px;min-height:56px;display:none;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:0;border:2px solid #3a445e;border-radius:6px;background:#101522;color:#5d6a86;font:700 15px monospace;letter-spacing:2px;box-sizing:border-box;touch-action:manipulation}#roam-interact.on{display:flex}#roam-interact.lit{border-color:#d8b24c;color:#f8cc48;background:#0c1424;box-shadow:inset 0 0 0 1px #48f4ff,0 0 10px rgba(72,244,255,.35)}#roam-interact .ri-sub{font-size:12px;color:#48f4ff;letter-spacing:1px}#roam-interact .ri-sub:empty{display:none}#roam-toast{position:fixed;left:12px;right:12px;top:132px;z-index:25;text-align:center;font:700 13px monospace;letter-spacing:1px;color:#48f4ff;text-shadow:0 0 8px #000,1px 1px 0 #0a0b14;pointer-events:none;display:none}#roam-toast.on{display:block}#pause-layer{position:fixed;inset:0;z-index:40;background:rgba(6,8,16,.62);display:none}#pause-layer.on{display:block}#pause-sheet{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(300px,calc(100vw - 24px));padding:12px;display:flex;flex-direction:column;gap:8px;background:#0c1020;border:2px solid #d8b24c;box-shadow:inset 0 0 0 1px #27314a;font-family:monospace;color:#eef4ff;box-sizing:border-box}#pause-sheet *{box-sizing:border-box}.ps-title{height:32px;flex:none;display:flex;align-items:center;justify-content:center;font:700 15px monospace;letter-spacing:3px;color:#f8cc48}.ps-btn{height:48px;flex:none;margin:0;padding:0 8px;border:2px solid #8a7340;background:#141b2e;color:#eef4ff;font:700 13px monospace;cursor:pointer;touch-action:manipulation}.ps-btn.on{border-color:#48f4ff;color:#48f4ff}.ps-qte{height:48px;flex:none;display:flex;align-items:center;justify-content:center;border:1px dashed #485878;color:#8fa3c8;font:700 12px monospace}.ps-status{position:absolute;left:0;right:0;top:100%;margin-top:6px;text-align:center;font:700 11px monospace;color:#f8cc48}#combat-hud .ch-orbs,#combat-hud .ch-end,#combat-hud .ch-skill{transition:transform .42s ease,opacity .42s ease}#combat-hud.roam .ch-orbs,#combat-hud.roam .ch-end,#combat-hud.roam .ch-skill,#combat-hud.roam #combat-queue,#combat-hud.roam #combat-picker,#combat-hud.roam #combat-wire-tray,#combat-hud.roam .ch-clear,#combat-hud.roam .ch-pback,#combat-hud.roam .ch-tcard,#combat-hud.roam .ch-wtray,#combat-hud.roam .ch-worient,#combat-hud.roam .ch-wconfirm{transform:translateY(220px);opacity:0;pointer-events:none}#combat-hud.roam [data-hud=speed]{display:none!important}#combat-hud .ch-bar-fill.ruby{background:linear-gradient(180deg,#ff6670,#c82438)}@media (prefers-reduced-motion:reduce){#combat-hud .ch-orbs,#combat-hud .ch-end,#combat-hud .ch-skill{transition:none}#roam-dpad.h4a{animation:none}}";
                                                                                                                                                                                                                              
                            
                                                                                                                                             
                                                                                                                                             
                                
  
export function createRoamUi(cb                 )               {
  const banner = mk("div", { id: "area-clear", textContent: "AREA CLEAR" });
  const pad = mk("div", { id: "roam-dpad" });
  pad.className = "h4a";
  pad.setAttribute("role", "group");
  Object.assign(pad.style, { position: "fixed", left: "12px", bottom: "12px", zIndex: "20", touchAction: "none", userSelect: "none", display: "none" });
  pad.append(mk("span", { className: "dpad-hub" }));
  for (const d of DPAD_DIRS) {
    const b = mk("button", { type: "button", textContent: d.glyph });
    b.setAttribute("aria-label", d.label);
    b.dataset["dir"] = d.dir;
    b.style.gridColumn = String(d.col);
    b.style.gridRow = String(d.row);
    b.addEventListener("click", () => cb.onStep(d.dc, d.dr));
    pad.append(b);
  }
  const layer = mk("div", { id: "pause-layer" }), sheet = mk("div", { id: "pause-sheet" });
  sheet.setAttribute("role", "dialog");
  const fsBtn = mk("button", { type: "button", className: "ps-btn" }), autoBtn = mk("button", { type: "button", className: "ps-btn" }), resumeBtn = mk("button", { type: "button", className: "ps-btn", textContent: "RESUME" });
  fsBtn.dataset["hud"] = "pause-fullscreen";
  autoBtn.dataset["hud"] = "pause-auto-fullscreen";
  resumeBtn.dataset["hud"] = "pause-resume";
  fsBtn.addEventListener("click", cb.onFullscreen);
  autoBtn.addEventListener("click", cb.onAutoFullscreen);
  resumeBtn.addEventListener("click", cb.onResume);
  const qte = mk("div", { className: "ps-qte", textContent: QTE_SLOT_TEXT }), status = mk("div", { className: "ps-status" });
  sheet.append(mk("div", { className: "ps-title", textContent: "PAUSED" }), fsBtn, autoBtn, qte, resumeBtn, status);
  layer.append(sheet);
  layer.addEventListener("click", (ev) => {
    if (ev.target === layer) {
      cb.onResume();
    }
  });
  const btn = mk("button", { type: "button", id: "roam-interact" }), main = mk("span", { className: "ri-main" }), sub = mk("span", { className: "ri-sub" }), toast = mk("div", { id: "roam-toast" });
  btn.append(main, sub);
  btn.addEventListener("click", cb.onInteract);
  document.body.append(mk("style", { textContent: ROAM_CSS }), banner, pad, layer, btn, toast);
  return {
    showAreaClear: (on) => banner.classList.toggle("on", on),
    showDpad: (on, animate) => {
      pad.style.display = on ? "grid" : "none";
      pad.classList.toggle("still", !animate);
    },
    showPause: (state, fullscreenOn) => {
      layer.classList.toggle("on", state.open);
      for (const n of document.querySelectorAll             ("#combat-hud, #roam-dpad, #roam-interact")) n.style.visibility = state.open ? "hidden" : "";
      fsBtn.textContent = fullscreenOn ? "EXIT FULLSCREEN" : "ENTER FULLSCREEN";
      autoBtn.textContent = "AUTO-FULLSCREEN ON FIRST TAP: " + (state.autoFs ? "ON" : "OFF");
      autoBtn.classList.toggle("on", state.autoFs);
      status.textContent = state.status ?? ROAM_DEFAULTS.noStatus;
    },
    showInteract: (on, view) => {
      btn.classList.toggle("on", on);
      btn.classList.toggle("lit", view.lit);
      btn.disabled = view.disabled;
      main.textContent = view.label;
      sub.textContent = view.sub;
      btn.setAttribute("aria-label", view.sub === "" ? view.label : view.label + " \u00b7 " + view.sub);
    },
    showToast: (text) => {
      toast.textContent = text;
      toast.classList.toggle("on", text !== "");
    },
  };
}
