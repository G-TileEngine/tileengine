const AMP = String.fromCharCode(38);
const ENT: Readonly<Record<string, string>> = { [AMP]: `${AMP}amp;`, "<": `${AMP}lt;`, ">": `${AMP}gt;`, '"': `${AMP}quot;`, "'": `${AMP}#39;` };
/** Escape text for safe HTML interpolation in Maker templates. */
export const esc = (text: string): string => [...text].map((ch) => {
  const hit = ENT[ch];
  return hit === undefined ? ch : hit;
}).join("");
