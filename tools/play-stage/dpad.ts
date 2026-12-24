import { DPAD_DIRS } from "./stage-frame.ts";
export type DpadHandle = {
  readonly el: HTMLElement;
  remove(): void;
};
/** H1: Roam-only mobile D-pad (44x44 CSS px touch targets, omitted in Combat). */
export function createDpad(onStep: (dc: number, dr: number) => void): DpadHandle {
  const el = Object.assign(document.createElement("div"), { id: "roam-dpad" });
  el.setAttribute("role", "group");
  el.setAttribute("aria-label", "Roam D-pad");
  Object.assign(el.style, { position: "fixed", left: "12px", bottom: "16px", zIndex: "20", display: "grid", gridTemplateColumns: "repeat(3, 44px)", gridTemplateRows: "repeat(3, 44px)", gap: "2px", touchAction: "none", userSelect: "none" });
  el.append(Object.assign(document.createElement("style"), { textContent: "#roam-dpad button{width:44px;height:44px;min-width:44px;min-height:44px;padding:0;border:2px solid #2a344a;border-radius:6px;background:#161c2c;color:#c8d8ec;font-size:16px;line-height:1;box-sizing:border-box;touch-action:manipulation}#roam-dpad button:active{border-color:#48f4ff;color:#48f4ff;background:#1e2940}#roam-dpad .dpad-hub{grid-column:2;grid-row:2;border:2px solid #222b3e;border-radius:6px;background:#101420}" }));
  const hub = Object.assign(document.createElement("span"), { className: "dpad-hub" });
  hub.setAttribute("aria-hidden", "true");
  el.append(hub);
  for (const item of DPAD_DIRS) {
    const btn = Object.assign(document.createElement("button"), { type: "button", textContent: item.glyph });
    btn.setAttribute("aria-label", item.label);
    btn.dataset["dir"] = item.dir;
    Object.assign(btn.style, { gridColumn: String(item.col), gridRow: String(item.row) });
    btn.addEventListener("click", () => onStep(item.dc, item.dr));
    el.append(btn);
  }
  document.body.append(el);
  return { el, remove: () => el.remove() };
}
