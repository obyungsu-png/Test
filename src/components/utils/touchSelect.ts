// 휴대폰·태블릿에서 하이라이트할 때 뜨는 기본 메뉴(Translate·Copy·Select all) 없애기
// 그 메뉴는 '글자 선택'이 생기면 휴대폰이 스스로 띄우는 것이라 웹에서 메뉴만 숨길 수 없다.
// 그래서 터치에서는 글자 선택을 끄고, 손가락이 지나간 글자 범위를 직접 계산한다.
//   옆으로 문지르기 = 칠하기 · 길게 누르기 = 낱말 하나 · 위아래 = 그대로 스크롤 · 마우스 = 예전 그대로

export interface TouchSelectOptions {
  /** 지금 문질러서 고를 수 있는 상태인가 */
  active: () => boolean;
  /** 글자를 고를 수 있는 영역 */
  root: () => HTMLElement | null;
  /** 손을 뗐을 때 — 고른 범위와, 화면의 임시 표시를 지우는 함수 */
  onEnd: (range: Range, clear: () => void) => void;
}

/** 주의: 자료 HTML 안에는 이 함수의 글(toString)을 그대로 넣으므로, 바깥 변수를 쓰면 안 된다. */
export function attachTouchSelect(opts: TouchSelectOptions): () => void {
  type Pos = { n: Text; o: number };
  const SKIP = "input,textarea,select,[contenteditable],svg,canvas,script,style,#pbar,.ppop,.fab,.bar,.modal,.hlpop,.pnote,#hlbar,#tabs,#ink";
  const WORD = /[A-Za-z0-9À-ɏ'’-]/;
  let id = -1, x0 = 0, y0 = 0, from: Pos | null = null, to: Pos | null = null, on = false;
  let hold = 0, range: Range | null = null, layer: HTMLElement | null = null, endedAt = 0;

  const clear = () => { layer?.remove(); layer = null; };
  const reset = () => { clearTimeout(hold); id = -1; from = to = range = null; on = false; };
  const cancel = () => { if (id !== -1) { reset(); clear(); } };

  /** 화면의 점에서 가장 가까운 글자 자리 */
  const at = (x: number, y: number): Pos | null => {
    const root = opts.root(), el = document.elementFromPoint(x, y);
    if (!root || !el || !root.contains(el) || el.closest(SKIP)) return null;
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), r = document.createRange();
    let best: Text | null = null, bd = Infinity, count = 0;
    const far = (b: DOMRect) => Math.max(b.top - y, y - b.bottom, 0) * 8 + Math.max(b.left - x, x - b.right, 0);
    while (walk.nextNode()) {
      const n = walk.currentNode as Text;
      if (!n.data.trim() || n.parentElement?.closest(SKIP)) continue;
      if (++count > 300) return null; // 문단 사이 빈 곳(큰 상자) — 바로 앞에서 찾은 자리를 그대로 씀
      r.selectNodeContents(n);
      for (const b of Array.from(r.getClientRects())) { const d = far(b); if (d < bd) { bd = d; best = n; } }
    }
    if (!best || bd > 400) return null;
    let o = 0; bd = Infinity;
    for (let i = 0; i < best.length; i++) {
      r.setStart(best, i); r.setEnd(best, i + 1);
      const b = r.getBoundingClientRect(); if (!b.width) continue;
      const d = far(b); if (d < bd) { bd = d; o = x > b.left + b.width / 2 ? i + 1 : i; }
    }
    return { n: best, o };
  };

  /** 두 자리 사이의 범위 — 영어 낱말은 중간에서 잘리지 않게 끝까지 넓힘 */
  const span = (a: Pos, b: Pos): Range => {
    const r = document.createRange(), p = document.createRange();
    p.setStart(a.n, a.o); p.setEnd(a.n, a.o);
    let s = a, e = b;
    if (p.comparePoint(b.n, b.o) < 0) { s = b; e = a; }
    let so = s.o, eo = e.o; const sd = s.n.data, ed = e.n.data;
    if (WORD.test(sd[so] || "")) while (so > 0 && WORD.test(sd[so - 1])) so--;
    if (eo > 0 && WORD.test(ed[eo - 1])) while (eo < ed.length && WORD.test(ed[eo])) eo++;
    r.setStart(s.n, so); r.setEnd(e.n, eo);
    return r;
  };

  const paint = () => {
    if (!layer) {
      layer = document.createElement("div");
      layer.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;z-index:2147483000;pointer-events:none";
      document.body.append(layer);
    }
    layer.textContent = "";
    if (!range) return;
    for (const b of Array.from(range.getClientRects())) {
      if (b.width < 1 || b.height > 80) continue;
      const d = document.createElement("div");
      d.style.cssText = "position:fixed;background:rgba(26,115,232,.28);border-radius:2px;left:" + b.left + "px;top:" + b.top + "px;width:" + b.width + "px;height:" + b.height + "px";
      layer.append(d);
    }
  };

  const down = (e: PointerEvent) => {
    if (e.pointerType === "mouse") return;
    if (id !== -1) { cancel(); return; } // 두 번째 손가락 = 확대
    const t = e.target as Element;
    if (!opts.active() || !opts.root()?.contains(t) || t.closest(SKIP)) return;
    clear(); id = e.pointerId; x0 = e.clientX; y0 = e.clientY; from = at(x0, y0);
    hold = window.setTimeout(() => {
      if (!from || on) return;
      const i = WORD.test(from.n.data[from.o] || "") || !from.o ? from.o : from.o - 1;
      let s = i, f = i; const d = from.n.data, ok = (c: string) => !!c && !/[\s.,!?;:()[\]“”"]/.test(c);
      while (s > 0 && ok(d[s - 1])) s--;
      while (f < d.length && ok(d[f])) f++;
      if (s === f) return;
      on = true; from = { n: from.n, o: s }; to = { n: from.n, o: f }; range = span(from, to); paint();
    }, 450);
  };
  const move = (e: PointerEvent) => {
    if (e.pointerId !== id) return;
    const dx = Math.abs(e.clientX - x0), dy = Math.abs(e.clientY - y0);
    if (!on) {
      if (dx < 7 && dy < 7) return;
      clearTimeout(hold);
      if (!from || dy > dx) { cancel(); return; }
      on = true;
    } else if (dx < 7 && dy < 7) return;
    const p = at(e.clientX, e.clientY);
    if (p) to = p;
    if (from && to) { range = span(from, to); paint(); }
  };
  const up = (e: PointerEvent) => {
    if (e.pointerId !== id) return;
    const r = on ? range : null;
    reset();
    if (!r || r.collapsed || !r.toString().trim()) { clear(); return; }
    endedAt = Date.now(); opts.onEnd(r, clear);
  };
  const stop = (e: PointerEvent) => { if (e.pointerId === id) cancel(); };
  // 문지른 손을 뗄 때 따라오는 클릭이 정답을 열거나 방금 칠한 곳을 지우지 않게
  const click = (e: Event) => { if (e.isTrusted && Date.now() - endedAt < 400 && opts.root()?.contains(e.target as Node)) { e.stopPropagation(); e.preventDefault(); } };
  const menu = (e: Event) => { if (id !== -1) e.preventDefault(); };

  document.addEventListener("pointerdown", down, true);
  document.addEventListener("pointermove", move, true);
  document.addEventListener("pointerup", up, true);
  document.addEventListener("pointercancel", stop, true);
  document.addEventListener("click", click, true);
  document.addEventListener("contextmenu", menu, true);
  window.addEventListener("scroll", clear, true);
  return () => {
    cancel(); clear();
    document.removeEventListener("pointerdown", down, true);
    document.removeEventListener("pointermove", move, true);
    document.removeEventListener("pointerup", up, true);
    document.removeEventListener("pointercancel", stop, true);
    document.removeEventListener("click", click, true);
    document.removeEventListener("contextmenu", menu, true);
    window.removeEventListener("scroll", clear, true);
  };
}

// ── 자료 HTML 에 넣는 부분 ────────────────────────────────────────────────
const TOUCH_HL_ID = "touch-hl";
const EDITABLE = 'input,textarea,select,[contenteditable]:not([contenteditable="false"])';
const TOUCH_HL_CSS = [
  `@media (pointer:coarse){html,body{-webkit-user-select:none;user-select:none}${EDITABLE.split(",").map((s) => `html ${s}`).join(",")}{-webkit-user-select:text;user-select:text}}`,
  "html.touching body{-webkit-user-select:none;user-select:none}",
  "body.hlon,body.hlon *,body:has(#hlbar.m-hl) main,body:has(#hlbar.m-hl) main *{touch-action:pan-y pinch-zoom}",
].join("\n");

// 자료의 형광펜 코드는 getSelection() 으로 고른 범위를 읽는다 → 직접 계산한 범위를 잠깐 대신 돌려주고,
// 자료의 '형광펜' 버튼까지 대신 눌러 문지르는 즉시 칠해지게 한다.
const touchHlScript = () => `(function(){
var attach=${attachTouchSelect.toString()};
var native=window.getSelection.bind(window), fake=null, timer=0;
window.getSelection=function(){ return fake || native(); };
document.addEventListener("pointerdown",function(e){ document.documentElement.classList.toggle("touching",e.pointerType!=="mouse"); },true);
attach({
  active:function(){ var b=document.getElementById("hlbar"); return document.body.classList.contains("hlon") || !!(b && b.classList.contains("m-hl")); },
  root:function(){ return document.body; },
  onEnd:function(range,clear){
    clearTimeout(timer);
    var done=function(){ fake=null; clear(); };
    fake={rangeCount:1,isCollapsed:false,type:"Range",getRangeAt:function(){ return range; },toString:function(){ return range.toString(); },removeAllRanges:done};
    document.dispatchEvent(new Event("selectionchange"));
    timer=setTimeout(function(){ var p=document.querySelector(".hlpop"); if(p && fake) p.click(); timer=setTimeout(done,300); },160);
  }
});
})();`;

const OLD_BLOCK = new RegExp(`<style id="${TOUCH_HL_ID}-css">[\\s\\S]*?</style>\\s*<script id="${TOUCH_HL_ID}">[\\s\\S]*?</script>\\s*`, "g");

/** 자료 HTML: 휴대폰 기본 선택 메뉴를 끄고, 형광펜은 손가락으로 문질러 칠하게 한다 */
export function addTouchHighlight(html: string): string {
  // 모의고사 도구가 이미 들어 있는 채로 저장된 자료: 형광펜이 켜졌다는 표시(hlon)가 없어 넣어 줌
  const clean = html.replace(OLD_BLOCK, "")
    .replace("function hlUI(){ if(!hlOn)", 'function hlUI(){ document.body.classList.toggle("hlon",hlOn); if(!hlOn)');
  const block = `<style id="${TOUCH_HL_ID}-css">\n${TOUCH_HL_CSS}\n</style>\n<script id="${TOUCH_HL_ID}">\n${touchHlScript()}\n</script>\n`;
  const at = clean.search(/<\/head>/i);
  return at < 0 ? clean : clean.slice(0, at) + block + clean.slice(at);
}
