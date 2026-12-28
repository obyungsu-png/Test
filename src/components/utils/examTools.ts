// 모의고사 시험지 HTML: 오른쪽 위젯(✏️ 펜 · 🖨️ PDF)
//
// 한국학교 내신 '모의고사' 탭의 HTML 시험지(시험지 .set + 정답·해설 .key)는 스크립트가 없는 인쇄용 문서라
// 화면에서 펜으로 쓰거나 시험지만 따로 인쇄할 방법이 없었다.
// → START 로 열 때만(저장된 파일은 그대로) 보조자료 HTML 과 같은 모양의 위젯 3개를 넣는다.
//   · 펜: 보조자료 HTML 의 펜과 같은 코드 모양(#tabs.fab · #pbar.pbar2 · #ink · strokes)이라
//         htmlPenTools 의 공통 개선(작은 툴바·필기 저장·두 손가락 스크롤·확대·필기 포함 PDF)이 그대로 적용된다.
//   · PDF: 📄 순수 시험지(정답·해설 빼고) / 📝 시험지 + 정답·해설 — 인쇄 창에서 'PDF로 저장' 하면 파일로 받음.
//         PC 는 그 자리에서 인쇄, 휴대폰·태블릿은 시험지만 담은 새 창을 열어 인쇄(자료 창 안에서 인쇄하면
//         사이트 화면 전체가 인쇄되는 브라우저가 있음).
//   · SGR: 맨 위 탭 → 👩‍🏫 Teachers → 비밀번호를 넣은 사람만 보기 번호를 눌러 정답·오답을 확인(해설도 보임).
//         정답은 시험지 뒤 정답표(.key 의 표)에서 읽음. 비밀번호는 글자 그대로 넣지 않고 해시값만 넣는다.
//   · 펜 툴 바의 그리기 아래에 텍스트 형광펜이 항상 있으며(학생·Teachers 모두), 선택한 글과 색상은 다시 열어도 유지된다.
// 자료에 펜 도구(#pbar · #ink · 오른쪽 위젯)가 이미 있으면 넣지 않는다.
//
// 국제학교 학습 자료(mode "study")에는 펜 · PDF 만 보인다: 정답표가 없으므로 SGR 은 숨기고, PDF 는 자료 전체 하나.

export const EXAM_TOOLS_STYLE_ID = "pnexam-css";
export const EXAM_TOOLS_SCRIPT_ID = "pnexam-js";

export const EXAM_TOOLS_CSS = [
  "/* pnexam v2 — 모의고사 시험지: 오른쪽 위젯(🔑 SGR · ✏️ 펜 · 🖨️ PDF) (AllMyExam) */",
  "#ink{position:fixed;left:0;top:0;z-index:5;pointer-events:none;touch-action:none}",
  "body.pendraw #ink{pointer-events:auto;cursor:crosshair}",
  ".fab{position:fixed;right:14px;bottom:14px;z-index:30;display:grid;gap:8px;transform-origin:100% 100%}",
  ".fab .tab{all:unset;box-sizing:border-box;cursor:pointer;width:44px;height:44px;display:grid;place-items:center;align-content:center;gap:0;border-radius:12px;" +
    "font:700 11px/1.2 system-ui,-apple-system,'Malgun Gothic','Apple SD Gothic Neo',sans-serif;color:#1c2233;" +
    "background:rgb(255 255 255/.55);border:1px solid rgb(0 0 0/.08);box-shadow:0 2px 8px rgb(0 0 0/.10);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:.75;transition:opacity .15s,background-color .15s}",
  ".fab .tab .ic{font-size:17px;line-height:1.1}",
  ".fab .tab:hover,.fab .tab:focus-visible{opacity:1;background:rgb(255 255 255/.9)}",
  '.fab .tab[aria-pressed="true"]{opacity:1;background:rgb(31 58 104/.88);color:#fff}',
  ".fab .tab.live{opacity:1;box-shadow:inset 0 0 0 2px #D32F2F;color:#D32F2F}",
  "/* 펜 툴바 (위젯 옆) — 보조자료 HTML 과 같은 모양 */",
  ".pbar2{position:absolute;right:calc(100% + 8px);bottom:0;display:grid;gap:2px;padding:5px;background:#25272c;border-radius:13px;box-shadow:0 8px 24px rgb(0 0 0/.28);color:#e9ebef}",
  ".pbar2 .pt{all:unset;cursor:pointer;width:36px;height:36px;display:grid;place-items:center;border-radius:9px;color:#e9ebef;position:relative}",
  ".pbar2 .pt:hover{background:rgb(255 255 255/.08)}",
  ".pbar2 .pt[hidden]{display:none}",
  ".pbar2 .pt.on{background:#1a73e8;color:#fff}",
  '.pbar2 .pt.opt::after{content:"";position:absolute;right:3px;bottom:3px;border:2.5px solid transparent;border-right-color:currentColor;border-bottom-color:currentColor;opacity:.7}',
  ".pbar2 .pt[disabled]{opacity:.35;cursor:default}",
  ".pbar2 .pt:focus-visible{outline:2px solid #8ab4f8;outline-offset:1px}",
  ".pbar2 .pt svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}",
  ".psep{height:1px;background:rgb(255 255 255/.14);margin:2px 5px}",
  ".pdot{display:block;width:17px;height:17px;border-radius:50%;border:2px solid rgb(255 255 255/.85)}",
  ".ppop{position:absolute;right:calc(100% + 8px);bottom:0;width:272px;background:#25272c;color:#e9ebef;border-radius:16px;padding:14px;box-shadow:0 8px 24px rgb(0 0 0/.28);display:grid;gap:8px;" +
    "font:400 .82rem/1.4 system-ui,-apple-system,'Malgun Gothic','Apple SD Gothic Neo',sans-serif}",
  ".ppop[hidden],.pbar2[hidden]{display:none}",
  ".pph{font-weight:700;font-size:.85rem}",
  ".ppr{display:flex;gap:6px;flex-wrap:wrap}",
  ".ppb{all:unset;cursor:pointer;width:44px;height:40px;display:grid;place-items:center;border-radius:10px}",
  ".ppb:hover{background:rgb(255 255 255/.08)}",
  ".ppb.on{background:#1a73e8}",
  ".ppb svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}",
  ".ppb i{display:block;width:24px;border-radius:3px;background:#e9ebef}",
  ".ppb .sw{display:block;width:24px;height:24px;border-radius:50%}",
  ".ppb.on .sw{outline:2px solid #fff;outline-offset:2px}",
  ".pphint{margin:0;color:#aeb3bd;font-size:.76rem;line-height:1.45}",
  ".ppbtn{all:unset;cursor:pointer;text-align:center;padding:8px 10px;border-radius:9px;background:rgb(255 255 255/.1);font-weight:600}",
  ".ppbtn:hover{background:rgb(255 255 255/.18)}",
  "/* 시험지 PDF · 인쇄 메뉴 */",
  ".pnx-pdf .pnx-pi{all:unset;box-sizing:border-box;cursor:pointer;display:grid;gap:2px;padding:9px 11px;border-radius:10px;background:rgb(255 255 255/.1);text-align:left}",
  ".pnx-pdf .pnx-pi:hover,.pnx-pdf .pnx-pi:focus-visible{background:rgb(255 255 255/.2)}",
  ".pnx-pdf .pnx-pi b{font-size:.9rem;font-weight:700;color:#fff}",
  ".pnx-pdf .pnx-pi small{font-size:.72rem;color:#aeb3bd}",
  ".pnx-pdf .pnx-pi[disabled]{opacity:.45;cursor:default}",
  '.fab[data-mode="study"] .tab[data-t="sgr"]{display:none}',
  "/* SGR · Teachers: 정답 확인 */",
  ".fab .tab.sgr-on{opacity:1;box-shadow:inset 0 0 0 2px #16a34a;color:#15803d}",
  ".pnx-sgr input{all:unset;box-sizing:border-box;width:100%;padding:8px 10px;border-radius:9px;background:#fff;color:#111;font:500 .9rem/1.3 system-ui,sans-serif}",
  ".pnx-sgr .pnx-err{margin:0;color:#fca5a5;font-size:.76rem}",
  ".pnx-sgr .ppbtn.pri{background:#16a34a;color:#fff}",
  ".pnx-sgr .ppbtn.pri:hover{background:#15803d}",
  ".pnx-sgr [hidden]{display:none!important}",
  ".pnx-sgr .pnx-pi{all:unset;box-sizing:border-box;cursor:pointer;display:grid;gap:2px;padding:9px 11px;border-radius:10px;background:rgb(255 255 255/.1);text-align:left}",
  ".pnx-sgr .pnx-pi:hover{background:rgb(255 255 255/.2)}",
  ".pnx-sgr .pnx-pi b{font-size:.9rem;font-weight:700;color:#fff}",
  ".pnx-sgr .pnx-pi small{font-size:.72rem;color:#aeb3bd}",
  "body.pnx-t .op li,body.pnx-t .opts li{cursor:pointer;border-radius:5px}",
  "body.pnx-t .op li:hover,body.pnx-t .opts li:hover{background:rgb(22 163 74/.08)}",
  "body.pnx-t .op.nums li{padding:0 4px}",
  ".op li.pnx-ok,.opts li.pnx-ok{background:#dcfce7!important;box-shadow:inset 0 0 0 2px #16a34a;font-weight:700}",
  ".op li.pnx-no,.opts li.pnx-no{background:#fee2e2!important;color:#b91c1c;text-decoration:line-through}",
  ".op li.pnx-sel,.opts li.pnx-sel{outline:1px dashed #64748b;outline-offset:-3px}",
  ".pnx-exp{margin:4px 0 2px;padding:6px 8px;border-left:3px solid #16a34a;background:#f0fdf4;font:400 9.5pt/1.5 'Malgun Gothic','Apple SD Gothic Neo',sans-serif;color:#14532d}",
  ".pnx-exp b{color:#15803d}",
  "mark.pnx-hl{color:inherit;border-radius:2px;padding:0 1px}mark.pnx-hl.y{background:#FFE866}mark.pnx-hl.b{background:#A9D4FF}mark.pnx-hl.r{background:#FFB3C1}",
  ".pnx-hlpop{position:fixed;z-index:60;cursor:pointer;border:0;border-radius:999px;background:#17232d;color:#fff;padding:7px 13px;font:600 13px/1.4 system-ui,sans-serif;box-shadow:0 4px 14px rgb(0 0 0/.2)}",
  ".pnx-hlpop[hidden]{display:none}.pnx-hlpop .sw{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px}",
  ".pnx-show{all:unset;cursor:pointer;display:inline-block;margin:2px 0;padding:2px 8px;border-radius:6px;background:#16a34a;color:#fff;font:700 9pt/1.4 system-ui,sans-serif}",
  "body:not(.pnx-t) .pnx-show,body:not(.pnx-t) .pnx-exp{display:none}",
  "/* 인쇄: 위젯·펜 선은 빼고, '순수 시험지'면 정답·해설도 뺌 */",
  "@media print{",
  "#tabs,.fab,#ink,.pnx-exp,.pnx-show,.pnx-hlpop{display:none!important}",
  ".op li.pnx-ok,.op li.pnx-no,.op li.pnx-sel,.opts li.pnx-ok,.opts li.pnx-no,.opts li.pnx-sel{background:none!important;box-shadow:none!important;outline:none!important;color:inherit!important;text-decoration:none!important;font-weight:inherit!important}",
  "body.pnx-plain .pnx-ans{display:none!important}",
  "body.pnx-plain .pnx-cut{break-after:auto!important;page-break-after:auto!important}",
  "}",
].join("\n");

const ICON = {
  select: '<svg viewBox="0 0 24 24"><path d="M6 3l13 7.5-6 1.5-2.5 6z"/></svg>',
  draw: '<svg viewBox="0 0 24 24"><path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/></svg>',
  hl: '<svg viewBox="0 0 24 24"><path d="M4 21h8"/><path d="M8 17l-2-2 9-9 4 4-9 9z"/><path d="M6 15l-2 3h4"/></svg>',
  eraser: '<svg viewBox="0 0 24 24"><path d="M8 20h12"/><path d="M4 15l9-9 6 6-7 7H8z"/><path d="M9 10l6 6"/></svg>',
  undo: '<svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 010 11H11"/></svg>',
  redo: '<svg viewBox="0 0 24 24"><path d="M15 14l5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 000 11H13"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
};

export const EXAM_TOOLS_HTML = `<nav class="fab" id="tabs" aria-label="시험지 도구">
  <button class="tab" data-t="sgr" data-keep="1" aria-pressed="false" aria-haspopup="menu" aria-controls="pnxsgr" type="button" title="SGR · Teachers 정답 확인"><span class="ic">🔑</span>SGR</button>
  <button class="tab" data-t="pen" aria-pressed="false" type="button" title="펜으로 필기"><span class="ic">✏️</span>펜</button>
  <button class="tab" data-t="pdf" data-keep="1" aria-pressed="false" aria-haspopup="menu" aria-controls="pnxpdf" type="button" title="시험지 PDF · 인쇄"><span class="ic">🖨️</span>PDF</button>
  <div class="pbar2" id="pbar" hidden role="toolbar" aria-label="필기 도구">
    <button class="pt" type="button" data-tool="none" title="클릭: 필기 끄기 · 더블클릭: 툴 바 닫기" aria-label="클릭: 필기 끄기 · 더블클릭: 툴 바 닫기">${ICON.select}</button>
    <button class="pt opt" type="button" data-tool="draw" title="그리기 (한 번 더 누르면 옵션)" aria-label="그리기">${ICON.draw}</button>
    <button class="pt opt" type="button" data-tool="hl" id="phl" title="텍스트 형광펜 (한 번 더 클릭하면 색)" aria-label="텍스트 형광펜">${ICON.hl}</button>
    <button class="pt opt" type="button" data-tool="eraser" title="지우개 (한 번 더 누르면 옵션)" aria-label="지우개">${ICON.eraser}</button>
    <span class="psep"></span>
    <button class="pt" type="button" id="pcolor" title="색상·두께" aria-label="색상"><i class="pdot" id="pdot"></i></button>
    <button class="pt" type="button" id="pundo" title="실행 취소 (Ctrl+Z)" aria-label="실행 취소">${ICON.undo}</button>
    <button class="pt" type="button" id="predo" title="다시 실행" aria-label="다시 실행">${ICON.redo}</button>
    <span class="psep"></span>
    <button class="pt" type="button" id="pclose" title="툴바 닫기 (지금 쓰던 기능은 유지)" aria-label="툴바 닫기">${ICON.close}</button>
    <div class="ppop" id="ppop" hidden></div>
  </div>
  <div class="ppop pnx-pdf" id="pnxpdf" data-keep="1" hidden role="menu" aria-label="시험지 PDF · 인쇄">
    <div class="pph">시험지 PDF · 인쇄</div>
    <button class="pnx-pi" type="button" role="menuitem" data-print="plain"><b>📄 순수 시험지</b><small>문제만 · 정답·해설 빼고</small></button>
    <button class="pnx-pi" type="button" role="menuitem" data-print="all"><b>📝 시험지 + 정답·해설</b><small>문제 뒤에 정답·해설까지</small></button>
    <p class="pphint">인쇄 창에서 ‘PDF로 저장’을 고르면 PDF 파일로 받을 수 있어요. 펜 필기는 들어가지 않아요.</p>
  </div>
  <div class="ppop pnx-sgr" id="pnxsgr" data-keep="1" hidden aria-label="SGR">
    <div class="pph">SGR</div>
    <div data-v="lock" style="display:grid;gap:8px">
      <button class="pnx-pi" type="button" data-act="teach"><b>👩‍🏫 Teachers</b><small>비밀번호를 넣으면 보기를 눌러 정답 확인</small></button>
      <form data-v="pw" hidden style="display:grid;gap:8px">
        <input type="password" autocomplete="off" placeholder="비밀번호" aria-label="비밀번호">
        <p class="pnx-err" hidden>비밀번호가 맞지 않아요.</p>
        <button class="ppbtn pri" type="submit">확인</button>
      </form>
    </div>
    <div data-v="on" hidden style="display:grid;gap:8px">
      <p class="pphint">✅ Teachers 켜짐 — 문제의 보기(①~⑤)를 누르면 정답·오답과 해설이 보여요. 서술형은 ‘정답 보기’를 누르세요.</p>
      <button class="ppbtn" type="button" data-act="clear">표시 모두 지우기</button>
      <button class="ppbtn" type="button" data-act="off">Teachers 끄기</button>
    </div>
  </div>
</nav>`;

// 펜 부분은 보조자료 HTML 의 펜 코드와 같은 모양으로 둔다 (htmlPenTools 의 3)·5) 가 이 줄들을 찾아 고침):
//   let strokes=[], curS=null, dpr=1, undoS=[], redoS=[], erasing=false, erased=false;
//   if(lastY!==null) window.scrollBy(0,lastY-a); lastY=a;
//   if(Object.keys(touches).length<2) lastY=null;
/** Teachers 비밀번호 — 스크립트에는 이 해시값만 넣는다 (시험지 스크립트의 sgrHash 와 같은 계산) */
const SGR_PASSWORD = "sw21qa00";
export function sgrHash(t: string): number {
  let h = 5381;
  for (let i = 0; i < t.length; i++) h = (Math.imul(h, 33) ^ t.charCodeAt(i)) >>> 0;
  return h;
}
const SGR_HASH = sgrHash(SGR_PASSWORD);

/** 위젯 종류: exam = 모의고사 시험지(SGR · 펜 · PDF), study = 국제학교 학습 자료(펜 · PDF) */
export type ExamToolsMode = "exam" | "study";

/** PDF 메뉴 — study: 정답·해설 구분 없이 자료 전체 */
const STUDY_PDF_MENU = `<div class="ppop pnx-pdf" id="pnxpdf" data-keep="1" hidden role="menu" aria-label="자료 PDF · 인쇄">
    <div class="pph">자료 PDF · 인쇄</div>
    <button class="pnx-pi" type="button" role="menuitem" data-print="study"><b>📄 자료 전체</b><small>처음부터 끝까지 인쇄 · PDF 저장</small></button>
    <p class="pphint">인쇄 창에서 ‘PDF로 저장’을 고르면 PDF 파일로 받을 수 있어요. 펜 필기까지 저장하려면 자료 맨 아래 ‘💾 필기 저장’을 누르세요.</p>
  </div>
  `;
function studyToolsHtml(): string {
  const from = EXAM_TOOLS_HTML.indexOf('<div class="ppop pnx-pdf"');
  const to = EXAM_TOOLS_HTML.indexOf('<div class="ppop pnx-sgr"');
  return (EXAM_TOOLS_HTML.slice(0, from) + STUDY_PDF_MENU + EXAM_TOOLS_HTML.slice(to))
    .replace('aria-label="시험지 도구"', 'aria-label="학습 도구" data-mode="study"')
    .replace('title="시험지 PDF · 인쇄"', 'title="자료 PDF · 인쇄"');
}

/** 채점된 보기를 다시 눌렀을 때의 처리 — 예전 도구가 파일 안에 들어 있는 시험지에도 addExamTools 가 끼워 넣는다 */
const SGR_PICK = `const lis=[].slice.call(ol.children), pick=lis.indexOf(li)+1;`;
const SGR_RESET = String.raw`  /* 표시된 보기를 다시 누르면 그 문제만 풀기 전 상태로 (정답이 여러 개면 마지막 하나를 취소할 때) */
  if(/\bpnx-(ok|no|sel)\b/.test(li.className) && !(right.length>1 && ol.querySelectorAll(".pnx-sel").length>1)){
    lis.forEach(x=>x.classList.remove("pnx-ok","pnx-no","pnx-sel"));
    const ex=q.querySelector(".pnx-exp"); if(ex) ex.remove();
    return;
  }`;

export const EXAM_TOOLS_SCRIPT = String.raw`(function(){
/* pnexam v2 — 모의고사 시험지 도구: SGR(Teachers 정답 확인) · 펜(보조자료 HTML 펜과 같은 동작) · 시험지 PDF/인쇄 (AllMyExam) */
if(window.__pnExam || !document.getElementById("tabs")) return; window.__pnExam=1;
const $=id=>document.getElementById(id);

/* 위젯: 확대/축소해도 같은 크기, 화면 오른쪽 아래 고정 */
(function(){
  const fab=$("tabs"), vv=window.visualViewport, dpr0=window.devicePixelRatio||1, M=14;
  function place(){
    const z=(vv?vv.scale:1)*((window.devicePixelRatio||1)/dpr0), k=1/z;
    fab.style.transform="scale("+k+")";
    if(!vv) return;
    const w=fab.offsetWidth, h=fab.offsetHeight;
    fab.style.right="auto"; fab.style.bottom="auto";
    fab.style.left=(vv.offsetLeft+vv.width-M*k-w)+"px";
    fab.style.top=(vv.offsetTop+vv.height-M*k-h)+"px";
  }
  if(vv){ vv.addEventListener("resize",place); vv.addEventListener("scroll",place); }
  window.addEventListener("resize",place);
  place();
})();

/* ===== 펜 (위젯 옆 툴바) ===== */
var penReady=false;
let penOn=false, pc="#D32F2F", pw=2, pmode="pen", tool="none", barOpen=false, popKind=null;
let hlOn=false, hlc="y", gid=0, pending=null;
let strokes=[], curS=null, dpr=1, undoS=[], redoS=[], erasing=false, erased=false;
const PCOL=[["#111111","검정"],["#1565C0","파랑"],["#D32F2F","빨강"],["#2E7D32","초록"],["#F9A825","노랑"]], PWID=[[2,"가늘게"],[4,"보통"],[8,"굵게"]];
const cv=document.createElement("canvas"); cv.id="ink"; document.body.append(cv);
const cx=cv.getContext("2d");
/* 화면 크기만 한 선명한 캔버스: 필기는 문서 좌표로 저장하고 스크롤할 때 보이는 부분만 다시 그림 */
function setPen(on){ penOn=on; document.body.classList.toggle("pendraw",on); cv.style.cursor = tool==="eraser" ? "cell" : "crosshair"; }
let INKW=0, INKH=0;
function size(){
  INKW=window.innerWidth; INKH=window.innerHeight;
  dpr=Math.min(window.devicePixelRatio||1,3);
  cv.style.width=INKW+"px"; cv.style.height=INKH+"px";
  cv.width=Math.round(INKW*dpr); cv.height=Math.round(INKH*dpr);
  draw();
}
const sx=()=>window.scrollX||window.pageXOffset||0, sy=()=>window.scrollY||window.pageYOffset||0;
function viewT(){ const r=cv.getBoundingClientRect(); cx.setTransform(dpr,0,0,dpr,-(r.left+sx())*dpr,-(r.top+sy())*dpr); }
const segW=(s,a,b)=> s.m ? s.w : s.w*(0.55+0.9*(((a[2]||0.5)+(b[2]||0.5))/2));
function strokeBox(s){ if(!s.box||s.box.n!==s.pts.length){ let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9; s.pts.forEach(q=>{x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1]);}); s.box={x0,y0,x1,y1,n:s.pts.length}; } return s.box; }
function visible(s){ const b=strokeBox(s), m=s.w*2+4, X=sx(), Y=sy(); return b.x1>=X-m && b.x0<=X+INKW+m && b.y1>=Y-m && b.y0<=Y+INKH+m; }
const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2,((a[2]||0.5)+(b[2]||0.5))/2];
/* 부드러운 곡선: 점과 점의 중간을 지나가는 2차 곡선으로 연결 */
function strokeLine(s){
  const P=s.pts; if(!P.length) return;
  cx.strokeStyle=s.c; cx.lineCap="round"; cx.lineJoin="round";
  if(P.length===1){ cx.globalAlpha=s.m?0.35:1; cx.fillStyle=s.c; cx.beginPath(); cx.arc(P[0][0],P[0][1],segW(s,P[0],P[0])/2,0,Math.PI*2); cx.fill(); cx.globalAlpha=1; return; }
  if(s.m){ /* 마커: 한 경로로 그려야 겹친 곳이 진해지지 않음 */
    cx.globalAlpha=0.35; cx.lineWidth=s.w; cx.beginPath(); cx.moveTo(P[0][0],P[0][1]);
    for(let i=1;i<P.length-1;i++){ const m=mid(P[i],P[i+1]); cx.quadraticCurveTo(P[i][0],P[i][1],m[0],m[1]); }
    cx.lineTo(P[P.length-1][0],P[P.length-1][1]); cx.stroke(); cx.globalAlpha=1; return;
  }
  cx.globalAlpha=1;
  let a=P[0];
  for(let i=1;i<P.length;i++){
    const b = i<P.length-1 ? mid(P[i],P[i+1]) : P[i];
    cx.lineWidth=segW(s,P[i-1],P[i]); cx.beginPath(); cx.moveTo(a[0],a[1]); cx.quadraticCurveTo(P[i][0],P[i][1],b[0],b[1]); cx.stroke();
    a=b;
  }
}
function draw(){ cx.setTransform(1,0,0,1,0,0); cx.clearRect(0,0,cv.width,cv.height); viewT(); strokes.forEach(s=>{ if(visible(s)) strokeLine(s); }); }
let rafId=0; function drawSoon(){ if(!rafId) rafId=requestAnimationFrame(()=>{ rafId=0; draw(); }); }
function penPt(e){ return [typeof e.pageX==="number"?e.pageX:e.clientX+sx(), typeof e.pageY==="number"?e.pageY:e.clientY+sy(), e.pointerType==="pen" && e.pressure>0 ? e.pressure : 0.5]; }
function snap(){ undoS.push(strokes.slice()); if(undoS.length>100) undoS.shift(); redoS=[]; }
function undo(){ if(!undoS.length) return; redoS.push(strokes.slice()); strokes=undoS.pop(); curS=null; draw(); pbUI(); }
function redo(){ if(!redoS.length) return; undoS.push(strokes.slice()); strokes=redoS.pop(); curS=null; draw(); pbUI(); }
function eraseAt(p){
  const keep=strokes.filter(s=>!s.pts.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<10+s.w/2));
  if(keep.length!==strokes.length){ if(!erased){ snap(); erased=true; } strokes=keep; draw(); pbUI(); }
}
/* 진행 중인 선: 새로 들어온 구간만 곡선으로 이어 그림 (빠르고 끊김 없음) */
function liveSeg(s){
  const P=s.pts, n=P.length; if(n<2) return;
  viewT(); cx.strokeStyle=s.c; cx.lineCap="round"; cx.lineJoin="round"; cx.globalAlpha=1;
  const a = n>2 ? mid(P[n-3],P[n-2]) : P[0], c=P[n-2], b=mid(P[n-2],P[n-1]);
  cx.lineWidth=segW(s,P[n-2],P[n-1]); cx.beginPath(); cx.moveTo(a[0],a[1]); cx.quadraticCurveTo(c[0],c[1],b[0],b[1]); cx.stroke();
}
let touches={}, lastY=null;
function avgY(){ const k=Object.keys(touches); return k.reduce((a,i)=>a+touches[i],0)/k.length; }
cv.addEventListener("pointerdown",e=>{
  if(!penOn) return;
  e.preventDefault(); cv.setPointerCapture(e.pointerId);
  closePop();
  if(e.pointerType==="touch"){
    touches[e.pointerId]=e.clientY;
    if(Object.keys(touches).length>=2){ if(curS){ strokes.pop(); undoS.pop(); curS=null; draw(); } erasing=false; lastY=avgY(); return; }
  }
  const p=penPt(e);
  if(tool==="eraser"){ erasing=true; erased=false; eraseAt(p); return; }
  snap();
  curS={c:pc,w:pmode==="marker"?pw*4:pw,m:pmode==="marker",pts:[p]}; strokes.push(curS);
  viewT(); strokeLine(curS); pbUI();
});
cv.addEventListener("pointermove",e=>{
  if(e.pointerType==="touch" && touches[e.pointerId]!==undefined){
    touches[e.pointerId]=e.clientY;
    if(Object.keys(touches).length>=2){ const a=avgY(); if(lastY!==null) window.scrollBy(0,lastY-a); lastY=a; return; }
  }
  if(erasing){ eraseAt(penPt(e)); return; }
  if(!curS) return;
  e.preventDefault();
  const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
  (evs.length?evs:[e]).forEach(ev=>{
    const p=penPt(ev), l=curS.pts[curS.pts.length-1];
    if(Math.hypot(p[0]-l[0],p[1]-l[1])<0.8) return;   /* 너무 가까운 점은 생략(떨림 방지) */
    curS.pts.push(p);
    if(!curS.m){ if(curS.pts.length===2){ draw(); } else liveSeg(curS); }
  });
  if(curS.m) drawSoon();
},{passive:false});
function penUp(e){ delete touches[e.pointerId]; if(Object.keys(touches).length<2) lastY=null; if(curS){ curS=null; draw(); } erasing=false; }
cv.addEventListener("pointerup",penUp); cv.addEventListener("pointercancel",penUp);
window.addEventListener("scroll",drawSoon,{passive:true});
window.addEventListener("resize",size);
if(window.visualViewport){ window.visualViewport.addEventListener("resize",size); window.visualViewport.addEventListener("scroll",drawSoon,{passive:true}); }
size();

/* 툴바 동작 */
const ICO={pen:'<svg viewBox="0 0 24 24"><path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/></svg>',
  marker:'<svg viewBox="0 0 24 24"><path d="M9 15l-1-1 8-8 3 3-8 8z"/><path d="M8 14l-3 3 2 2 3-3"/><path d="M4 21h9" stroke-width="3" opacity=".6"/></svg>'};
function setTool(t){ tool=t; hlOn=t==="hl"; hlUI(); setPen(t==="draw"||t==="eraser"); pbUI(); }
function openBar(){ closePdf(); closeSgr(); barOpen=true; $("pbar").hidden=false; setTool(tool==="none" ? "draw" : tool); }
function closeBar(){ barOpen=false; closePop(); $("pbar").hidden=true; pbUI(); }
function closePop(){ popKind=null; const p=$("ppop"); if(p){ p.hidden=true; p.innerHTML=""; } }
function openPop(kind){
  popKind=kind; const p=$("ppop"); let h="";
  if(kind==="draw"){
    h='<div class="pph">그리기</div><div class="ppr">'+[["pen","펜"],["marker","마커"]].map(([m,n])=>'<button class="ppb '+(pmode===m?"on":"")+'" type="button" data-pm="'+m+'" title="'+n+'" aria-label="'+n+'">'+ICO[m]+'</button>').join("")+'</div>'+
      '<div class="pph">선 두께</div><div class="ppr">'+PWID.map(([w,n])=>'<button class="ppb '+(pw===w?"on":"")+'" type="button" data-pw="'+w+'" title="'+n+'" aria-label="'+n+'"><i style="height:'+w+'px"></i></button>').join("")+'</div>'+
      '<div class="pph">색상</div><div class="ppr">'+PCOL.map(([c,n])=>'<button class="ppb '+(pc===c?"on":"")+'" type="button" data-pc="'+c+'" title="'+n+'" aria-label="'+n+'"><span class="sw" style="background:'+c+'"></span></button>').join("")+'</div>';
  } else if(kind==="hl"){
    h='<div class="pph">텍스트 형광펜</div><div class="ppr">'+[["y","노랑"],["b","파랑"],["r","빨강"]].map(([c,n])=>'<button class="ppb '+(hlc===c?"on":"")+'" type="button" data-hc="'+c+'" title="'+n+'" aria-label="'+n+'"><span class="sw" style="background:'+({y:"#FFE866",b:"#A9D4FF",r:"#FFB3C1"}[c])+'"></span></button>').join("")+'</div><p class="pphint">본문을 드래그한 뒤 뜨는 ‘형광펜’ 버튼을 클릭하면 칠해지고, 칠한 곳을 클릭하면 지워집니다.</p><button class="ppbtn" type="button" data-act="hlclear">형광펜 모두 지우기</button>';
  } else if(kind==="eraser"){
    h='<div class="pph">지우개</div><p class="pphint">필기 위를 문지르면 그 선이 지워집니다.</p><button class="ppbtn" type="button" data-act="clear">필기 모두 지우기</button>';
  }
  p.innerHTML=h; p.hidden=false;
  p.querySelectorAll("[data-pm]").forEach(b=>b.onclick=()=>{ pmode=b.dataset.pm; if(tool!=="draw") setTool("draw"); openPop("draw"); pbUI(); });
  p.querySelectorAll("[data-pw]").forEach(b=>b.onclick=()=>{ pw=+b.dataset.pw; if(tool!=="draw") setTool("draw"); openPop("draw"); });
  p.querySelectorAll("[data-pc]").forEach(b=>b.onclick=()=>{ pc=b.dataset.pc; if(tool!=="draw") setTool("draw"); openPop("draw"); pbUI(); });
  p.querySelectorAll("[data-hc]").forEach(b=>b.onclick=()=>{ hlc=b.dataset.hc; setTool("hl"); openPop("hl"); pbUI(); });
  p.querySelectorAll("[data-act]").forEach(b=>b.onclick=()=>{
    if(b.dataset.act==="hlclear"){ clearHL(); closePop(); return; }
    if(b.dataset.act==="clear"){ if(strokes.length){ snap(); strokes=[]; curS=null; draw(); pbUI(); } }
    closePop();
  });
}
function pbUI(){
  const bar=document.getElementById("pbar"); if(!bar || !penReady) return;
  bar.querySelectorAll("[data-tool]").forEach(b=>{
    const on=b.dataset.tool===tool;
    b.classList.toggle("on",on); b.setAttribute("aria-pressed",String(on));
  });
  $("pdot").style.background=tool==="hl"?({y:"#FFE866",b:"#A9D4FF",r:"#FFB3C1"}[hlc]):pc;
  $("pundo").disabled=!undoS.length; $("predo").disabled=!redoS.length;
  const pt=document.querySelector('#tabs .tab[data-t="pen"]'); if(pt){ pt.setAttribute("aria-pressed",String(barOpen)); pt.classList.toggle("live", !barOpen && (penOn||hlOn)); pt.title = !barOpen && (penOn||hlOn) ? "필기 기능 켜짐 · 누르면 툴바 열기" : "펜으로 필기"; }
}
$("pbar").querySelectorAll("[data-tool]").forEach(b=>b.onclick=e=>{
  e.stopPropagation();
  const t=b.dataset.tool;
  if(t==="none"){ closePop(); setTool("none"); return; }
  if(tool===t){ popKind===t ? closePop() : openPop(t); }
  else { setTool(t); closePop(); }
});
$("pcolor").onclick=e=>{ e.stopPropagation(); const k=tool==="hl"?"hl":"draw"; popKind===k ? closePop() : openPop(k); };
$("pundo").onclick=e=>{ e.stopPropagation(); undo(); };
$("predo").onclick=e=>{ e.stopPropagation(); redo(); };
$("pclose").onclick=e=>{ e.stopPropagation(); closeBar(); };
$("ppop").addEventListener("click",e=>e.stopPropagation());
document.querySelector('#tabs .tab[data-t="pen"]').addEventListener("click",e=>{ e.stopPropagation(); barOpen ? closeBar() : openBar(); });
document.addEventListener("click",e=>{ if(popKind && !e.target.closest("#pbar")) closePop(); });
document.addEventListener("keydown",e=>{
  if(!barOpen || e.target.closest("input,textarea")) return;
  if(e.key==="Escape" && popKind){ closePop(); e.stopPropagation(); return; }
  if((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==="z"){ e.preventDefault(); e.shiftKey ? redo() : undo(); }
  if((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==="y"){ e.preventDefault(); redo(); }
});
penReady=true; pbUI();

/* 텍스트 형광펜(누구나): 선택 글자의 문서 내 문자 위치를 저장해 다시 열 때 복원 */
const main=document.querySelector("main")||document.body;
const HLKEY="pnxhl:"+(/^(blob|about|data):$/.test(location.protocol)?"":location.pathname.split("/").pop())+":"+document.title;
const HLBG={y:"#FFE866",b:"#A9D4FF",r:"#FFB3C1"};
const HL_SKIP="script,style,svg,#tabs,.pnx-hlpop,.pnx-exp,.pnx-show";
const hlpop=document.createElement("button"); hlpop.type="button"; hlpop.className="hlpop pnx-hlpop"; hlpop.hidden=true;
hlpop.innerHTML='<span class="sw"></span>형광펜'; document.body.append(hlpop);
let hlStore=[]; try{ hlStore=JSON.parse(localStorage.getItem(HLKEY)||"[]")||[]; }catch(e){}
gid=hlStore.reduce((n,h)=>Math.max(n,+h.g||0),0);
function hlSave(){ try{ localStorage.setItem(HLKEY,JSON.stringify(hlStore)); }catch(e){} }
function hlUI(){ document.body.classList.toggle("hlon",hlOn); if(!hlOn) hlpop.hidden=true; hlpop.querySelector(".sw").style.background=HLBG[hlc]; }
function hlWalker(){ return document.createTreeWalker(main,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentNode.closest(HL_SKIP)?2:1}); }
function hlOffset(node,offset){
  if(node.nodeType===3){ const w=hlWalker(); let pos=0; while(w.nextNode()){ const n=w.currentNode; if(n===node) return pos+offset; pos+=n.nodeValue.length; } }
  const r=document.createRange(); r.selectNodeContents(main); r.setEnd(node,offset); const box=document.createElement("div"); box.append(r.cloneContents()); box.querySelectorAll(HL_SKIP).forEach(el=>el.remove()); return box.textContent.length;
}
function hlWrap(start,end,c,g){
  const w=hlWalker();
  const nodes=[]; let pos=0;
  while(w.nextNode()){
    const n=w.currentNode, len=n.nodeValue.length, ns=pos, ne=pos+len; pos=ne;
    if(ne<=start||ns>=end||!n.nodeValue.trim()||n.parentNode.closest("mark.pnx-hl")) continue;
    nodes.push({n:n,s:Math.max(start,ns)-ns,e:Math.min(end,ne)-ns});
  }
  nodes.forEach(({n,s,e})=>{
    if(s>=e) return;
    let t=n; if(s>0) t=t.splitText(s); if(e-s<t.nodeValue.length) t.splitText(e-s);
    const m=document.createElement("mark"); m.className="pnx-hl "+c; m.dataset.g=g; t.parentNode.insertBefore(m,t); m.appendChild(t);
  });
}
function hlApply(r,c,g){
  const start=hlOffset(r.startContainer,r.startOffset), end=hlOffset(r.endContainer,r.endOffset); if(start>=end) return;
  hlWrap(start,end,c,g); hlStore.push({s:start,e:end,c:c,g:g}); hlSave();
}
function unwrapHL(m){ const p=m.parentNode; if(!p) return; while(m.firstChild) p.insertBefore(m.firstChild,m); p.removeChild(m); p.normalize(); }
function clearHL(){ main.querySelectorAll("mark.pnx-hl").forEach(unwrapHL); hlStore=[]; hlSave(); }
hlStore.forEach(h=>hlWrap(h.s,h.e,h.c,h.g));
function checkHLSelection(){
  const sel=getSelection();
  if(!hlOn||!sel.rangeCount||sel.isCollapsed){ hlpop.hidden=true; pending=null; return; }
  const r=sel.getRangeAt(0), rootN=r.commonAncestorContainer.nodeType===3?r.commonAncestorContainer.parentNode:r.commonAncestorContainer;
  if(!main.contains(r.commonAncestorContainer)||rootN.closest(HL_SKIP)){ hlpop.hidden=true; pending=null; return; }
  pending=r.cloneRange(); const box=r.getBoundingClientRect(); hlpop.hidden=false;
  const w=hlpop.offsetWidth||80; hlpop.style.left=Math.max(8,Math.min(innerWidth-w-8,box.left+box.width/2-w/2))+"px"; hlpop.style.top=Math.max(8,box.top-44)+"px";
}
let hlSelT=0; document.addEventListener("selectionchange",()=>{ clearTimeout(hlSelT); hlSelT=setTimeout(checkHLSelection,120); });
window.addEventListener("scroll",()=>{ hlpop.hidden=true; },{passive:true});
hlpop.addEventListener("pointerdown",e=>e.preventDefault());
hlpop.onclick=()=>{ if(!pending) return; hlApply(pending,hlc,++gid); pending=null; hlpop.hidden=true; getSelection().removeAllRanges(); };
main.addEventListener("click",e=>{
  const m=e.target.closest("mark.pnx-hl"); if(!hlOn||!m||!getSelection().isCollapsed) return;
  e.stopPropagation(); e.preventDefault(); const g=m.dataset.g;
  main.querySelectorAll('mark.pnx-hl[data-g="'+g+'"]').forEach(unwrapHL); hlStore=hlStore.filter(h=>String(h.g)!==String(g)); hlSave();
},true);

/* ===== 시험지 PDF · 인쇄: 순수 시험지 / 시험지 + 정답·해설 ===== */
const pdfTab=document.querySelector('#tabs .tab[data-t="pdf"]'), menu=$("pnxpdf");
function openPdf(){ if(barOpen) closeBar(); closeSgr(); menu.hidden=false; pdfTab.setAttribute("aria-pressed","true"); syncMenu(); }
function closePdf(){ if(!menu) return; menu.hidden=true; if(pdfTab) pdfTab.setAttribute("aria-pressed","false"); }
pdfTab.addEventListener("click",e=>{ e.stopPropagation(); menu.hidden ? openPdf() : closePdf(); });
menu.addEventListener("click",e=>e.stopPropagation());
document.addEventListener("click",e=>{ if(!menu.hidden && !e.target.closest("#tabs")) closePdf(); });
document.addEventListener("keydown",e=>{ if(e.key==="Escape" && !menu.hidden) closePdf(); });

/* 위젯·사이트가 넣은 칸 등 본문이 아닌 것 */
function isTool(el){ return /^(SCRIPT|STYLE|TEMPLATE|NOSCRIPT|LINK|META)$/.test(el.tagName) || el.id==="tabs" || el.id==="ink" || el.classList.contains("pnx-hlpop") || /^pnpdf-/.test(el.id||""); }
/* 정답·해설 부분: .key 같은 이름의 묶음, 없으면 '정답'·'해설' 제목부터 끝까지 */
function ansParts(){
  let a=[].slice.call(document.querySelectorAll(".key,.answer,.answers,.answer-key,.answerkey,.anskey,.ans-key,[data-answer-key]")).filter(el=>!el.closest("#tabs"));
  a=a.filter(el=>!a.some(o=>o!==el && o.contains(el)));
  if(a.length) return a;
  const h=[].slice.call(document.querySelectorAll("h1,h2,h3,h4")).find(x=>!x.closest("#tabs") && /정답|해설|answer\s*key/i.test(x.textContent||""));
  if(!h) return [];
  let top=h;
  while(top.parentElement && top.parentElement!==document.body && top.parentElement.firstElementChild===top) top=top.parentElement;
  const out=[top];
  for(let s=top.nextElementSibling;s;s=s.nextElementSibling) if(!isTool(s)) out.push(s);
  return out;
}
function mark(){
  document.querySelectorAll(".pnx-ans,.pnx-cut").forEach(el=>el.classList.remove("pnx-ans","pnx-cut"));
  const parts=ansParts();
  parts.forEach(el=>el.classList.add("pnx-ans"));
  if(parts.length){ let p=parts[0].previousElementSibling; while(p && isTool(p)) p=p.previousElementSibling; if(p) p.classList.add("pnx-cut"); }
  return parts.length;
}
function syncMenu(){
  const all=menu.querySelector('[data-print="all"]'); if(!all) return; /* 학습 자료: 메뉴가 '자료 전체' 하나 */
  const has=mark()>0;
  all.disabled=!has; all.querySelector("small").textContent = has ? "문제 뒤에 정답·해설까지" : "이 시험지에는 정답·해설 부분이 없어요";
}
/* 저장 이름: 올린 HTML 파일 이름(사이트가 알려 줌) → 제목 */
function baseName(){
  const cfg=window.__pnPdf||{};
  return String(cfg.name||document.title||"시험지").replace(/\.html?$/i,"").replace(/\s*\(\d+\)$/,"").replace(/[\\\/:*?"<>|\u0000-\u001f]+/g," ").replace(/\s+/g," ").trim()||"시험지";
}
function touchFirst(){ try{ return window.matchMedia("(hover: none) and (pointer: coarse)").matches; }catch(e){ return false; } }
/* PC: 이 창에서 바로 인쇄 */
function printHere(kind,title){
  /* 사이트 안에서 인쇄하면 브라우저는 사이트 창의 제목을 PDF 이름으로 쓴다 → 사이트 창 제목도 잠깐 바꿈 */
  let top0=null; const topDoc=(()=>{ try{ return window.top!==window ? window.top.document : null; }catch(e){ return null; } })();
  const t0=document.title;
  document.body.classList.toggle("pnx-plain",kind==="plain");
  document.title=title;
  if(topDoc){ top0=topDoc.title; topDoc.title=title; }
  const off=()=>{ document.title=t0; if(topDoc && top0!==null) topDoc.title=top0; window.removeEventListener("afterprint",off); };
  window.addEventListener("afterprint",off);
  window.print();
}
/* 휴대폰·태블릿: 시험지만 담은 새 창에서 인쇄 (자료 창 안에서 인쇄하면 사이트 화면 전체가 인쇄되는 브라우저가 있음) */
function printNew(kind,title){
  const d=document.documentElement.cloneNode(true);
  d.querySelectorAll("script,#tabs,#ink,.pnx-hlpop,[id^='pnpdf-']").forEach(el=>el.remove());
  if(kind==="plain") d.querySelectorAll(".pnx-ans").forEach(el=>el.remove());
  const body=d.querySelector("body"); if(!body) return false;
  body.classList.remove("pendraw","pnx-plain");
  let t=d.querySelector("title"); if(!t){ t=document.createElement("title"); const hd=d.querySelector("head"); if(hd) hd.prepend(t); }
  t.textContent=title;
  const st=document.createElement("style");
  st.textContent="#pnx-pbar{position:sticky;top:0;z-index:50;display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:10px 14px;background:#25272c;color:#e9ebef;font:600 13px/1.4 system-ui,-apple-system,'Malgun Gothic',sans-serif}"+
    "#pnx-pbar button{all:unset;cursor:pointer;padding:9px 16px;border-radius:999px;background:#0e7490;color:#fff;font-weight:700}#pnx-pbar span{color:#aeb3bd;font-weight:400}@media print{#pnx-pbar{display:none!important}}";
  const hd=d.querySelector("head"); (hd||d).append(st);
  const bar=document.createElement("div"); bar.id="pnx-pbar";
  bar.innerHTML='<button type="button" onclick="window.print()">🖨️ 인쇄 · PDF 저장</button><span>인쇄 창에서 ‘PDF로 저장’을 고르면 파일로 받을 수 있어요</span>';
  body.prepend(bar);
  let w=null; try{ w=window.open("","_blank"); }catch(e){}
  if(!w) return false;
  w.document.open(); w.document.write("<!DOCTYPE html>\n"+d.outerHTML); w.document.close();
  try{ w.focus(); }catch(e){}
  setTimeout(()=>{ try{ w.print(); }catch(e){} },600);
  return true;
}
menu.querySelectorAll("[data-print]").forEach(b=>b.addEventListener("click",e=>{
  e.stopPropagation();
  if(b.disabled) return;
  const kind=b.dataset.print;
  mark(); closePdf();
  const title=baseName()+(kind==="all" ? " (정답·해설 포함)" : "");
  if(!(touchFirst() && printNew(kind,title))) printHere(kind,title);
}));

/* ===== SGR · Teachers: 비밀번호를 넣은 사람만 보기를 눌러 정답 확인 ===== */
const SGR_KEY="pnx-sgr-teacher", SGR_H=${SGR_HASH};
function sgrHash(t){ let h=5381; for(let i=0;i<t.length;i++) h=(Math.imul(h,33)^t.charCodeAt(i))>>>0; return h; }
const sgrTab=document.querySelector('#tabs .tab[data-t="sgr"]'), sgrMenu=$("pnxsgr");
const sgrForm=sgrMenu.querySelector('[data-v="pw"]'), sgrIn=sgrForm.querySelector("input"), sgrErr=sgrForm.querySelector(".pnx-err");
let teacher=false;
try{ teacher=$("tabs").dataset.mode!=="study" && localStorage.getItem(SGR_KEY)===String(SGR_H); }catch(e){}
function closeSgr(){ if(!sgrMenu) return; sgrMenu.hidden=true; if(sgrTab) sgrTab.setAttribute("aria-pressed","false"); }
function sgrUI(){
  sgrMenu.querySelector('[data-v="lock"]').hidden=teacher;
  sgrMenu.querySelector('[data-v="on"]').hidden=!teacher;
  document.body.classList.toggle("pnx-t",teacher);
  sgrTab.classList.toggle("sgr-on",teacher);
  sgrTab.title = teacher ? "SGR · Teachers 켜짐 (보기를 누르면 정답 확인)" : "SGR · Teachers 정답 확인";
}
function openSgr(){ if(barOpen) closeBar(); closePdf(); sgrForm.hidden=true; sgrErr.hidden=true; sgrMenu.hidden=false; sgrTab.setAttribute("aria-pressed","true"); sgrUI(); }
sgrTab.addEventListener("click",e=>{ e.stopPropagation(); sgrMenu.hidden ? openSgr() : closeSgr(); });
sgrMenu.addEventListener("click",e=>e.stopPropagation());
document.addEventListener("click",e=>{ if(!sgrMenu.hidden && !e.target.closest("#tabs")) closeSgr(); });
document.addEventListener("keydown",e=>{ if(e.key==="Escape" && !sgrMenu.hidden) closeSgr(); });
sgrMenu.querySelector('[data-act="teach"]').addEventListener("click",()=>{ sgrForm.hidden=false; sgrErr.hidden=true; sgrIn.value=""; sgrIn.focus(); });
sgrForm.addEventListener("submit",e=>{
  e.preventDefault();
  if(sgrHash(sgrIn.value.trim())!==SGR_H){ sgrErr.hidden=false; sgrIn.select(); return; }
  teacher=true; sgrIn.value=""; try{ localStorage.setItem(SGR_KEY,String(SGR_H)); }catch(e){}
  sgrUI(); closeSgr();
});
function sgrClear(){
  document.querySelectorAll(".pnx-ok,.pnx-no,.pnx-sel").forEach(el=>el.classList.remove("pnx-ok","pnx-no","pnx-sel"));
  document.querySelectorAll(".pnx-exp").forEach(el=>el.remove());
}
sgrMenu.querySelector('[data-act="clear"]').addEventListener("click",()=>{ sgrClear(); closeSgr(); });
sgrMenu.querySelector('[data-act="off"]').addEventListener("click",()=>{
  teacher=false; try{ localStorage.removeItem(SGR_KEY); }catch(e){}
  sgrClear(); sgrUI(); closeSgr();
});

/* 정답표 읽기: .key 표(번호·정답·해설 3열 또는 번호 줄·정답 줄)와 문항별 해설 */
const CIRC="①②③④⑤⑥⑦⑧⑨⑩";
function ansNums(t){
  const s=String(t||"").replace(/\s/g,""), out=[...s.matchAll(/[①②③④⑤⑥⑦⑧⑨⑩]/g)].map(m=>CIRC.indexOf(m[0])+1);
  if(out.length) return out;
  const m=s.match(/^\(?([1-9])\)?$/); return m ? [+m[1]] : [];
}
function numOf(el){
  const b=el && el.querySelector("b,.num"), m=b && (b.textContent||"").match(/^\s*(\d+)\s*\./);
  if(m) return +m[1];
  const full=el && (el.textContent||"").match(/^\s*(\d+)\s*\./);
  return full ? +full[1] : 0;
}
function readKey(key){
  const ans={}, exp={};
  const tables=key.tagName==="TABLE"?[key]:[...key.querySelectorAll("table")];
  tables.forEach(tb=>{
    const rows=[].slice.call(tb.rows);
    /* 번호 줄이 th 인 가로 표(1 2 3 … / ③ ⑤ …)는 아래의 번호 줄·정답 줄로 읽는다 */
    const ths=[...tb.querySelectorAll("th")], wide=ths.length>0 && ths.every(c=>/^\d*$/.test(c.textContent.trim())) && rows[0].cells.length===rows[0].querySelectorAll("th").length;
    if(ths.length && !wide){
      rows.forEach(row=>{
        const cells=[].slice.call(row.cells), n=parseInt(cells[0]?.textContent,10);
        if(!n) return;
        if(cells[1]) ans[n]=cells[1].textContent.trim();
        if(cells[2]) exp[n]=cells[2];
      });
      return;
    }
    for(let r=0;r+1<rows.length;r+=2){
      const ns=[].slice.call(rows[r].cells), as=[].slice.call(rows[r+1].cells);
      ns.forEach((c,i)=>{ const n=parseInt(c.textContent,10); if(n && as[i]) ans[n]=as[i].textContent.trim(); });
    }
  });
  key.querySelectorAll("p").forEach(p=>{ const n=numOf(p); if(n) exp[n]=p; });
  return {ans,exp};
}
/* 문제가 든 시험지 묶음(body 바로 아래) 다음에 나오는 첫 정답표 — 없으면 문서의 첫 정답표 */
const KEYSEL=".key,.answer-key,.answerkey,.anskey,.ans-key,[data-answer-key]", keyOf=new Map();
function keyFor(q){
  let sec=q; while(sec.parentElement && sec.parentElement!==document.body) sec=sec.parentElement;
  let k=null;
  for(let s=sec.nextElementSibling;s && !k;s=s.nextElementSibling) k=s.matches(KEYSEL) ? s : s.querySelector(KEYSEL);
  if(!k) k=document.querySelector(KEYSEL);
  if(!k) return null;
  if(!keyOf.has(k)) keyOf.set(k,readKey(k));
  return keyOf.get(k);
}
function showExp(q,data,n,after){
  const old=q.querySelector(".pnx-exp"); if(old) old.remove();
  const box=document.createElement("div"); box.className="pnx-exp";
  const p=data.exp[n];
  if(p) box.innerHTML=p.innerHTML; else { const b=document.createElement("b"); b.textContent=n+". "+(data.ans[n]||""); box.append(b); }
  after.after(box);
}
document.addEventListener("click",e=>{
  if(!teacher || document.body.classList.contains("pendraw") || hlOn) return;
  const li=e.target.closest(".op li,.opts li"); if(!li || li.closest("#tabs")) return;
  const ol=li.parentElement, q=li.closest(".q") || ol.parentElement, n=numOf(q.querySelector(".st")||q), data=keyFor(q);
  if(!n || !data || !data.ans[n]) return;
  const right=ansNums(data.ans[n]); if(!right.length) return;
  const lis=[].slice.call(ol.children), pick=lis.indexOf(li)+1;
${SGR_RESET}
  if(right.length>1){
    li.classList.toggle("pnx-sel");
    lis.forEach((x,i)=>{
      const selected=x.classList.contains("pnx-sel");
      x.classList.toggle("pnx-ok",selected&&right.includes(i+1));
      x.classList.toggle("pnx-no",selected&&!right.includes(i+1));
    });
  } else {
    if(pick===right[0]){ lis.forEach(x=>x.classList.remove("pnx-no")); li.classList.add("pnx-ok"); }
    else li.classList.toggle("pnx-no");
  }
  showExp(q,data,n,ol);
});
/* 서술형(보기 없는 문제): Teachers 일 때만 보이는 '정답 보기' 버튼 */
document.querySelectorAll(".q").forEach(q=>{
  if(q.querySelector(".op,.opts") || q.closest("#tabs")) return;
  const st=q.querySelector(".st"), n=numOf(st||q); if(!n) return;
  const btn=document.createElement("button"); btn.type="button"; btn.className="pnx-show"; btn.textContent="정답 보기";
  btn.addEventListener("click",e=>{
    e.stopPropagation();
    const old=q.querySelector(".pnx-exp"); if(old){ old.remove(); return; }
    const data=keyFor(q); if(data) showExp(q,data,n,btn);
  });
  if(st) st.after(btn); else q.append(btn);
});
sgrUI();
})();`;

/** 자료에 이미 펜 도구(펜 툴바 · 펜 캔버스 · 오른쪽 위젯)가 있는지 */
function hasOwnPen(html: string): boolean {
  return /id=["'](?:pbar|ink|tabs)["']/.test(html) || /class=["'][^"']*\bfab\b/.test(html) || /\blet strokes\s*=/.test(html);
}

/**
 * HTML 에 오른쪽 위젯을 넣는다. exam: 🔑 SGR · ✏️ 펜 · 🖨️ PDF / study: ✏️ 펜 · 🖨️ PDF
 * 이미 넣었거나 자료에 펜 도구가 있으면 그대로 돌려준다.
 */
export function addExamTools(html: string, mode: ExamToolsMode = "exam"): string {
  if (html.includes(`id="${EXAM_TOOLS_SCRIPT_ID}"`)) return html.includes(SGR_RESET) ? html : html.replace(SGR_PICK, () => `${SGR_PICK}\n${SGR_RESET}`);
  if (hasOwnPen(html)) return html;
  const style = `<style id="${EXAM_TOOLS_STYLE_ID}">\n${EXAM_TOOLS_CSS}\n</style>\n`;
  const tail = `${mode === "study" ? studyToolsHtml() : EXAM_TOOLS_HTML}\n<script id="${EXAM_TOOLS_SCRIPT_ID}">\n${EXAM_TOOLS_SCRIPT}\n</script>\n`;
  let out = html;
  const head = out.search(/<\/head>/i);
  out = head >= 0 ? out.slice(0, head) + style + out.slice(head) : style + out;
  const end = out.toLowerCase().lastIndexOf("</body>");
  return end >= 0 ? out.slice(0, end) + tail + out.slice(end) : out + tail;
}
