// 업로드한 HTML 자료 속 필기 도구(펜 툴바 · 붙여넣기 글상자) 개선
//
// 영어·화학 HTML 자료 여러 개에 같은 필기 도구가 들어 있다. 저장된 파일은 그대로 두고,
// START 플레이어가 실행할 때만 아래 공통 개선 사항을 적용한다 (upgradeHtmlTools).
//
// 1) 펜 툴바·펜 설정 창·오른쪽 학습 도구 탭 작게 — 펜 툴바(#pbar.pbar2)가 있는 모든 자료 (사이트 전체 통일)
// 2) 붙여넣기 글상자 도구 교체 — 알고 있는 예전 버전일 때만 (다른 버전이거나 손본 파일은 그대로)
// 3) 펜 모드 두 손가락 스크롤 — 손가락을 그대로 따라가고 손을 떼면 살짝 미끄러지게
// 4) 문제가 여러 개인 자료(문제 이동 버튼이 있는 TOEIC·독해형): 펜·붙여넣기를 문제마다 따로 저장,
//    마지막 문제에서만 플레이어의 '닫기' 버튼이 보이도록 플레이어에 알림
// 5) 한 페이지 자료(화학·독해 등 문제 이동이 없는 것): 펜 필기를 저장해 다시 열어도 남게
// 6) Part 가 여럿인 문제 이동형 자료(TOEIC 등): 위쪽 문제 번호 칸을 Part 탭 + 그 Part 번호만으로
// 7) 모든 HTML 자료: 맨 마지막 페이지의 마지막 글 뒤에 '💾 필기 저장' 칸 하나 — 필기 포함 PDF 를 'HTML 파일 이름.pdf' 로 저장
//    문제 이동형은 마지막 문제에서만 표시. 자료에 '필기 저장' 칸이 이미 있으면(화학) 새로 만들지 않고 그 칸을 쓰며,
//    그 칸이 중간에 있으면 맨 끝으로 옮김 (마무리 패널 안·화면 오른쪽 아래에 따로 두지 않음)
// 8) 내신 변형 문제: 보기(.ws .bank, .wsp .wsbank)를 해당 문제 세트를 푸는 동안 화면 위에 고정
// 9) 모바일 화면: 위쪽 메뉴 줄(.bar > .bar-in, 화학 틀)을 두 줄 대신 한 줄(옆으로 밀기)로,
//    펜 모드에서도 두 손가락으로 벌리면 확대(안드로이드 크롬 등). 펜이 꺼져 있을 때는 원래 브라우저 확대 그대로
// 10) 모든 HTML 자료의 모바일 최적화(폭 760px 이하): 맨 처음 제목을 최대한 한 줄로(글자 크기 자동 맞춤),
//    표·좁은 칸의 한글이 한 글자씩 세로로 쌓이지 않게(단어 단위 줄바꿈), 넘치는 표는 표 안에서 옆으로 밀기,
//    위쪽 버튼 줄은 한 줄(옆으로 밀기), 화면보다 넓은 것 잘라 가로 흔들림 없애기, 입력칸 누를 때 확대되지 않게
//    예전 버전은 글상자 크기·줄 길이를 바꿀 수 없고, 설정 창이 글상자를 덮고,
//    사이트에서는 저장 키가 열 때마다 바뀌어 다시 열면 붙여 넣은 글이 사라졌다.
// 11) 모의고사 시험지(START 할 때 examTools): 펜 도구가 없는 시험지에 오른쪽 위젯(✏️ 펜 · 🖨️ PDF) — examTools.ts
//     PDF 는 순수 시험지(정답·해설 빼고) / 시험지 + 정답·해설 을 인쇄(인쇄 창에서 PDF로 저장)
// 12) 펜을 처음 켜면 선 두께가 가장 가는 것(보통 2)으로 바로 그려짐 — 예전 기본값은 '보통'(4)
// 13) 펜 툴바의 화살표: 한 번 클릭하면 필기 끄기, 두 번 연속 클릭하면 X와 같은 툴바 닫기
//
// 14) 모바일 필기는 문서 좌표(pageX/Y)로 저장하고 본문 영역을 함께 기억해, 다시 열거나 화면 폭이 바뀌어도 위치 보정
// 15) 휴대폰용 '@media (max-width:…)' 규칙은 화면에서만 — 인쇄·PDF 는 항상 PC 모양
//     (A4 인쇄 폭이 약 700px 이라 머리글이 세로로 쌓이고 2단 문제가 1단이 되던 문제)
// 16) 따로 떠 있는 '📒 마무리' 버튼(.mm-fab)이 오른쪽 도구 줄과 겹치면 도구 줄의 맨 아래(단어 밑) 탭으로 옮김
// 파일 자체를 고칠 때 쓰는 안내: docs/HTML-필기도구-변경.md (이 파일의 코드와 같은 내용)

import { addExamTools, type ExamToolsMode } from "./examTools";
import { addTouchHighlight } from "./touchSelect";

export type HtmlToolOptions = {
  /** 올린 HTML 파일 이름 — PDF 저장 이름으로 씀 (확장자만 .pdf) */
  fileName?: string;
  /** PDF 캡처 도구(html2canvas) 주소 — 사이트에 같이 올려 둔 파일 */
  html2canvasUrl?: string;
  /** 모의고사 시험지: 오른쪽 위젯(✏️ 펜 · 🖨️ PDF)을 넣음 (자료에 펜 도구가 없을 때만) */
  examTools?: ExamToolsMode;
};

/** START 플레이어용: 필기 도구 개선을 적용한 HTML (해당 도구가 없으면 그대로) */
export function upgradeHtmlTools(html: string, opts: HtmlToolOptions = {}): string {
  // 모의고사 위젯을 먼저 넣어야 아래 공통 개선(툴바 크기·필기 저장·두 손가락 스크롤 등)이 그 펜에도 적용됨
  const tidy = dropSavedInk(dockFinishTab(html));
  const base = opts.examTools ? addExamTools(tidy, opts.examTools) : tidy;
  const withVariantBank = addMobileFit(addMobileViewStyle(addVariantBankStyle(upgradePasteNoteTool(base))));
  const withPenTools = addPenSelectClose(addPenScrollFix(addPenToolbarStyle(setThinPenDefault(withVariantBank))));
  const withCoordinates = addPenCoordinateFix(withPenTools);
  return addTouchHighlight(screenOnlyNarrowMedia(addPdfTool(addPartTabs(addPenSave(addPageScript(withCoordinates))), opts)));
}

// ── 17) 파일에 같이 저장된 빈 필기판 지우기 ─────────────────────────────────
// 열어 둔 화면을 그대로 저장한 자료에는 예전 필기판(canvas#ink)이 남아 있어, 새로 만든 필기판을 덮어 펜이 안 써졌다.
export function dropSavedInk(html: string): string {
  if (!/\.id\s*=\s*"ink"/.test(html)) return html;
  return html.replace(/<canvas\b[^>]*\bid="ink"[^>]*><\/canvas>/g, "");
}

// ── 16) 마무리 버튼을 오른쪽 도구 줄 안으로 ─────────────────────────────────
// 일부 자료는 마무리 버튼이 화면 오른쪽 아래에 따로 떠 있어 같은 자리의 '단어' 탭을 가렸다.
// 도구 줄(nav.fab)이 있으면 그 줄의 마지막 탭으로 옮긴다 (도구 줄이 없는 자료는 그대로).
export function dockFinishTab(html: string): string {
  const floating = html.match(/<button\b[^>]*\bclass=["']mm-fab["'][^>]*>[\s\S]*?<\/button>/i);
  if (!floating) return html;
  const tab = floating[0].replace(/class=["']mm-fab["']/i, 'class="tab mm-tab"');
  const without = html.replace(floating[0], () => "");
  const docked = without.replace(/<nav\b[^>]*\bclass=["']fab["'][^>]*>[\s\S]*?(?=<\/nav>)/i, (nav) => nav + tab);
  return docked === without ? html : docked;
}

// ── 15) 좁은 화면(휴대폰) 모양은 화면에서만 — 인쇄·PDF 는 항상 PC 모양 ─────────────────
// A4 인쇄 칸은 폭이 약 700px 이라 '@media (max-width:760px)' 같은 휴대폰용 규칙이 인쇄 때도 켜져
// 머리글이 세로로 쌓이고 2단 문제가 1단이 되었다. <style> 안의 '@media (max-width:…)' 를
// '@media screen and (max-width:…)' 로 바꿔 휴대폰 화면은 그대로, 인쇄·PDF 는 PC 모양으로.
const NARROW_MEDIA = /@media\s*(\(\s*max-width\s*:[^{,]*)\{/gi;
export function screenOnlyNarrowMedia(html: string): string {
  return html.replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi, (_all, open: string, css: string, close: string) =>
    open + css.replace(NARROW_MEDIA, (_m, q: string) => `@media screen and ${q}{`) + close);
}

// ── 12) 펜 기본 선 두께 = 가장 가는 것 ──────────────────────────────────────
// 자료의 펜 코드: let penOn=false, pc="#D32F2F", pw=4, … / PWID=[[2,"가늘게"],[4,"보통"],[8,"굵게"]]
// 처음 값 pw 를 PWID 의 가장 작은 두께로 바꿔, 펜을 누르면 바로 가는 선으로 그려지게 한다.
// (잠깐 쓰였던 펜 툴바 버튼 스크립트 id="pentool-bar" 가 든 파일이면 빼서 원래 화살표·X 동작으로 되돌림)
const PEN_BAR_SCRIPT_PATTERN = /<script\s+id=["']pentool-bar["'][^>]*>[\s\S]*?<\/script>\s*/gi;
export function setThinPenDefault(html: string): string {
  const out = html.replace(PEN_BAR_SCRIPT_PATTERN, "");
  const list = out.match(/\bPWID\s*=\s*\[((?:\s*\[\s*[\d.]+\s*,[^\]]*\]\s*,?)+)\]/);
  if (!list) return out;
  const widths = [...list[1].matchAll(/\[\s*([\d.]+)\s*,/g)].map((m) => Number(m[1])).filter((n) => n > 0);
  if (!widths.length) return out;
  const thin = String(Math.min(...widths));
  return out.replace(/(\bpc\s*=\s*["'][^"']*["']\s*,\s*pw\s*=\s*)[\d.]+/, (_, head: string) => head + thin);
}

// ── 1) 펜 툴바·펜 설정 창·오른쪽 학습 도구 탭 작게 ─────────────────────────
export const VARIANT_BANK_STYLE_ID = "variant-bank-sticky";
export const VARIANT_BANK_CSS = [
  ".wsp .wsAsec{display:contents}",
  ".ws .bank,.wsp .wsbank{position:sticky;top:calc(var(--barh,52px) + 4px);z-index:6;background:var(--surface,var(--bg,#fff));box-shadow:0 4px 10px -6px rgb(0 0 0/.25)}",
  "@media print{.ws .bank,.wsp .wsbank{position:static;box-shadow:none}}",
].join("\n");

export function addVariantBankStyle(html: string): string {
  if (!/class=["'][^"']*\bws\b/.test(html)) return html;
  const tag = `<style id="${VARIANT_BANK_STYLE_ID}">\n${VARIANT_BANK_CSS}\n</style>\n`;
  const existing = new RegExp(`<style\\s+id=["']${VARIANT_BANK_STYLE_ID}["'][^>]*>[\\s\\S]*?<\\/style>\\s*`, "i");
  if (existing.test(html)) return html.replace(existing, () => tag);
  const at = html.search(/<\/head>/i);
  if (at >= 0) return html.slice(0, at) + tag + html.slice(at);
  const end = html.search(/<\/body>/i);
  return end >= 0 ? html.slice(0, end) + tag + html.slice(end) : html + tag;
}

// ── 9) 모바일 화면: 메뉴 한 줄 · 펜 모드 두 손가락 확대 ─────────────────────
export const MOBILE_VIEW_STYLE_ID = "mobile-view";
export const MOBILE_VIEW_CSS = [
  "/* 펜 모드에서도 두 손가락으로 벌리면 확대 (한 손가락은 그대로 필기 · 지원하지 않는 브라우저는 예전처럼) */",
  "body.pendraw #ink{touch-action:pinch-zoom}",
  "/* 위쪽 메뉴: 좁은 화면에서 두 줄로 꺾이지 않고 한 줄 — 넘치면 옆으로 밀어서 봄 (더 있는 쪽 가장자리에 옅은 그림자) */",
  "@media (max-width:760px){",
  ".bar>.bar-in{flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;scrollbar-width:none;gap:6px;padding:7px 12px;" +
    "background:linear-gradient(to right,#fff 40%,rgb(255 255 255/0)) left center/22px 100% no-repeat local,linear-gradient(to left,#fff 40%,rgb(255 255 255/0)) right center/22px 100% no-repeat local," +
    "radial-gradient(farthest-side at 0 50%,rgb(23 63 95/.25),rgb(23 63 95/0)) left center/12px 100% no-repeat scroll,radial-gradient(farthest-side at 100% 50%,rgb(23 63 95/.25),rgb(23 63 95/0)) right center/12px 100% no-repeat scroll}",
  ".bar>.bar-in::-webkit-scrollbar{display:none}",
  ".bar>.bar-in>*{flex:0 0 auto;white-space:nowrap}",
  ".bar>.bar-in>button{font-size:13px;padding:5px 9px}",
  ".bar>.bar-in>a{font-size:13px}",
  ".bar>.bar-in>.hint{display:none}",
  "}",
].join("\n");

/** 메뉴 줄(.bar-in)이나 펜(#ink)이 있는 자료에 모바일 화면 스타일을 넣거나 최신으로 교체한다 */
export function addMobileViewStyle(html: string): string {
  if (!/class=["'][^"']*\bbar-in\b/.test(html) && !/id=["']ink["']|#ink\b/.test(html)) return html;
  const tag = `<style id="${MOBILE_VIEW_STYLE_ID}">\n${MOBILE_VIEW_CSS}\n</style>\n`;
  const existing = new RegExp(`<style\\s+id=["']${MOBILE_VIEW_STYLE_ID}["'][^>]*>[\\s\\S]*?<\\/style>\\s*`, "i");
  if (existing.test(html)) return html.replace(existing, () => tag);
  const at = html.search(/<\/head>/i);
  if (at >= 0) return html.slice(0, at) + tag + html.slice(at);
  const end = html.search(/<\/body>/i);
  return end >= 0 ? html.slice(0, end) + tag + html.slice(end) : html + tag;
}

// ── 10) 모든 자료의 모바일 최적화 ─────────────────────────────────────────
// 폭 760px 이하에서만 동작 (PC 화면은 그대로). 스타일 + 작은 스크립트:
//   · 맨 처음 제목(h1): 한 줄에 들어가도록 글자 크기를 줄임 (원래 크기의 55% · 15px 아래로는 줄이지 않음)
//   · 한글 단어 단위 줄바꿈(word-break:keep-all) — 표 칸이 좁아도 '감/정/의' 처럼 한 글자씩 세로로 쌓이지 않음.
//     그래서 화면보다 넓어진 표는 표 안에서만 옆으로 밀어 봄
//   · 위쪽 버튼 줄(문제 번호 칸·보기 칸 제외)이 두 줄 이상으로 꺾이면 한 줄로 두고 옆으로 밀기
//   · 화면보다 넓은 것 때문에 페이지가 옆으로 흔들리지 않게, 그림은 화면 폭에 맞춤
//   · 입력칸 글자 16px 이상 — iPhone 에서 입력칸을 누를 때 화면이 확대되지 않음
//   · <meta name="viewport"> 가 없는 자료는 넣어 줌 (없으면 휴대폰에서 PC 화면처럼 작게 보임)
export const MOBILE_FIT_STYLE_ID = "mobile-fit";
export const MOBILE_FIT_SCRIPT_ID = "mobile-fit-js";
export const MOBILE_FIT_CSS = [
  "@media (max-width:760px){",
  "html{-webkit-text-size-adjust:100%;text-size-adjust:100%}",
  "body{overflow-x:clip;word-break:keep-all;overflow-wrap:break-word}",
  "td,th{word-break:keep-all!important;overflow-wrap:break-word!important}",
  "img,video{max-width:100%;height:auto}",
  "input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]),textarea,select{font-size:max(16px,1em)}",
  "table.mfit-tbl{display:block;max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}",
  ".mfit-row{min-width:0;flex-wrap:nowrap!important;overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;scrollbar-width:none}",
  ".mfit-row::-webkit-scrollbar{display:none}",
  ".mfit-row>*{flex:0 0 auto!important;white-space:nowrap}",
  ".mfit-row>.hint,.bar>.hint{display:none}",
  "h1.mfit-h1{white-space:normal}",
  "/* '※ … 누르면 …' 사용 안내 줄은 휴대폰에서 숨김 */",
  ".mfit-hide{display:none!important}",
  "/* 오른쪽 학습 도구: 본문을 가리지 않게 반투명, 누르면(또는 켜진 도구는) 원래 색 */",
  ".fab>.tab{opacity:.45;transition:opacity .2s}",
  ".fab.mfit-on>.tab,.fab>.tab[aria-pressed=true],.fab>.tab.on,.fab>.tab:focus-visible{opacity:1}",
  "}",
].join("\n");
export const MOBILE_FIT_SCRIPT = String.raw`(function(){
/* mfit v1 — 모바일 최적화: 제목 한 줄 · 표 넘침 · 버튼 한 줄 (AllMyExam) */
if(window.__mfit) return; window.__mfit=1;
var MQ=window.matchMedia("(max-width:760px)");
function shown(el){ if(el.closest("[hidden],.fab,#mmodal,.modal,dialog")) return false; var r=el.getBoundingClientRect(); return r.width>0 && r.height>0; }
/* 맨 처음 제목을 한 줄로 */
var h1=null;
function fitTitle(){
  if(!h1 || !h1.isConnected){ h1=null; var hs=document.querySelectorAll("h1"); for(var i=0;i<hs.length;i++) if(shown(hs[i])){ h1=hs[i]; break; } }
  if(!h1) return;
  h1.style.fontSize="";
  if(!MQ.matches) return;
  h1.classList.add("mfit-h1");
  var cs=getComputedStyle(h1), fs=parseFloat(cs.fontSize);
  var avail=h1.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
  var ws=h1.style.whiteSpace; h1.style.whiteSpace="nowrap";
  var rg=document.createRange(); rg.selectNodeContents(h1); var need=rg.getBoundingClientRect().width;
  h1.style.whiteSpace=ws;
  if(avail>0 && need>avail+1){ var min=Math.max(15,fs*0.55); h1.style.fontSize=Math.max(min,Math.floor(fs*avail/need*0.97*10)/10)+"px"; }
}
/* 위쪽 버튼 줄: 두 줄 이상으로 꺾이면 한 줄(옆으로 밀기). 숫자 버튼(문제 번호 칸)·아래쪽 보기 칸은 그대로 */
function isRow(p){
  if(p.classList.contains("mfit-row")) return true;
  var cs=getComputedStyle(p); if(cs.display.indexOf("flex")<0 || cs.flexWrap!=="wrap" || cs.flexDirection.indexOf("column")===0) return false;
  var kids=[].filter.call(p.children,function(c){ return getComputedStyle(c).display!=="none"; }), btn=0, num=0, tops={};
  /* 짧은 글자 버튼(101 · Q1 · B1 · 8·1X 같은 문제 번호)이 많으면 문제 번호 칸 → 그대로 */
  kids.forEach(function(c){ var b=/^(BUTTON|A)$/.test(c.tagName)||c.querySelector&&c.querySelector(":scope>button"); if(b) btn++; if((c.textContent||"").replace(/\s+/g,"").length<=4 || c.hasAttribute("data-q")) num++; tops[Math.round(c.getBoundingClientRect().top)]=1; });
  if(btn<3 || num*2>=kids.length || p.querySelector(".cgrp,[data-q]") || Object.keys(tops).length<2) return false;
  var top=p.getBoundingClientRect().top+window.scrollY, pos=cs.position;
  return top<700 || pos==="sticky" || pos==="fixed";
}
function fitRows(reset){
  if(reset || !MQ.matches) document.querySelectorAll(".mfit-row").forEach(function(p){ p.classList.remove("mfit-row"); p.style.maxWidth=""; });
  if(!MQ.matches) return;
  var seen=[];
  document.querySelectorAll("button,a.navbtn").forEach(function(b){ var p=b.parentElement; if(p && seen.indexOf(p)<0 && p!==document.body) seen.push(p); });
  seen.forEach(function(p){
    if(p.classList.contains("mfit-row") || p.closest(".fab,#mmodal,.modal,#pbar,.ppop,.npop,.wsbank,.bank") || !isRow(p)) return;
    /* 한 줄로 바꿔도 지금 폭을 넘지 않게 (넘으면 바깥 틀까지 넓어져 화면이 옆으로 밀림) */
    p.style.maxWidth=p.getBoundingClientRect().width+"px"; p.classList.add("mfit-row");
  });
}
/* 화면보다 넓어진 표: 표 안에서 옆으로 밀기 (이미 옆으로 밀리는 칸 안의 표는 그대로) */
function fitTables(){
  /* 칸이 너무 좁아 짧은 이름표(예: '글 완성')가 옆 칸으로 넘치면 그 칸을 글자만큼 넓힘 */
  document.querySelectorAll("td,th").forEach(function(c){
    var row=c.parentElement;
    if(!MQ.matches){ if(c.hasAttribute("data-mfitw")){ c.style.minWidth=""; c.removeAttribute("data-mfitw"); if(row) row.style.gridTemplateColumns=""; } return; }
    if(!(c.scrollWidth>c.clientWidth+1 && c.clientWidth>0 && (c.textContent||"").trim().length<=12)) return;
    var need=c.scrollWidth; c.setAttribute("data-mfitw","");
    /* 자료가 휴대폰에서 줄을 격자(grid)로 바꾼 경우: 그 칸의 열 폭을 넓힘 */
    var rs=row && getComputedStyle(row), idx=row ? [].indexOf.call(row.children,c) : -1;
    if(rs && rs.display.indexOf("grid")>=0){ var tr=rs.gridTemplateColumns.split(" "); if(idx>=0 && idx<tr.length){ tr[idx]=need+"px"; row.style.gridTemplateColumns=tr.map(function(x,i){ return i===idx||i===tr.length-1&&tr.length>1 ? (i===idx?x:"minmax(0,1fr)") : x; }).join(" "); } }
    else c.style.minWidth=need+"px";
  });
  document.querySelectorAll("table").forEach(function(t){
    if(!MQ.matches){ t.classList.remove("mfit-tbl"); return; }
    if(t.classList.contains("mfit-tbl") || !shown(t)) return;
    for(var p=t.parentElement;p && p!==document.body;p=p.parentElement){ var o=getComputedStyle(p).overflowX; if(o==="auto"||o==="scroll") return; }
    var box=(t.parentElement||document.body).getBoundingClientRect(), r=t.getBoundingClientRect();
    if(r.right>Math.min(box.right,document.documentElement.clientWidth)+2) t.classList.add("mfit-tbl");
  });
}
/* '※ 번호·보기 누르면 해설' 같은 사용 안내 줄 숨기기 (※ 로 시작하고 '누르면' 이 든 안내만) */
function hideHints(){
  document.querySelectorAll(".hint,#hint").forEach(function(h){
    var t=(h.textContent||"").trim();
    if(MQ.matches && /^※/.test(t) && /누르면/.test(t)) h.classList.add("mfit-hide"); else h.classList.remove("mfit-hide");
  });
}
/* 오른쪽 학습 도구: 누르면 원래 색, 본문을 누르면 다시 반투명 */
document.addEventListener("pointerdown",function(e){
  var t=e.target, on=!!(t && t.closest && t.closest(".fab"));
  document.querySelectorAll(".fab").forEach(function(f){ f.classList.toggle("mfit-on",on && f.contains(t)); });
},true);
var busy=0, resized=false;
function run(){ busy=0; var r=resized; resized=false; try{ hideHints(); fitRows(r); fitTitle(); fitTables(); }catch(e){} }
function soon(){ if(!busy) busy=setTimeout(run,120); }
run();
window.addEventListener("load",run);
window.addEventListener("resize",function(){ resized=true; soon(); });
if(document.fonts && document.fonts.ready) document.fonts.ready.then(run);
document.addEventListener("click",function(){ setTimeout(soon,0); },true);
document.addEventListener("toggle",soon,true);
document.addEventListener("pn:page",soon);
setTimeout(run,600); setTimeout(run,1500);
})();`;

/** 모든 HTML 에 모바일 최적화 스타일·스크립트를 넣거나 최신으로 교체한다 (viewport 가 없으면 넣음) */
export function addMobileFit(html: string): string {
  let out = html;
  const style = `<style id="${MOBILE_FIT_STYLE_ID}">\n${MOBILE_FIT_CSS}\n</style>\n`;
  const script = `<script id="${MOBILE_FIT_SCRIPT_ID}">\n${MOBILE_FIT_SCRIPT}\n</script>\n`;
  const styleRe = new RegExp(`<style\\s+id=["']${MOBILE_FIT_STYLE_ID}["'][^>]*>[\\s\\S]*?<\\/style>\\s*`, "i");
  const scriptRe = new RegExp(`<script\\s+id=["']${MOBILE_FIT_SCRIPT_ID}["'][^>]*>[\\s\\S]*?<\\/script>\\s*`, "i");
  const viewport = /<meta[^>]+name=["']viewport["']/i.test(out) ? "" : `<meta name="viewport" content="width=device-width,initial-scale=1">\n`;
  if (styleRe.test(out)) out = out.replace(styleRe, () => style);
  else {
    const at = out.search(/<\/head>/i);
    out = at >= 0 ? out.slice(0, at) + viewport + style + out.slice(at) : viewport + style + out;
  }
  if (scriptRe.test(out)) out = out.replace(scriptRe, () => script);
  else {
    const end = out.toLowerCase().lastIndexOf("</body>");
    out = end >= 0 ? out.slice(0, end) + script + out.slice(end) : out + script;
  }
  return out;
}

export function addPenCoordinateFix(html: string): string {
  let out = html.replace(
    /function penPt\(e\)\{ return \[e\.clientX\+sx\(\), e\.clientY\+sy\(\),/g,
    'function penPt(e){ return [typeof e.pageX==="number"?e.pageX:e.clientX+sx(), typeof e.pageY==="number"?e.pageY:e.clientY+sy(),'
  );
  out = out.replace(
    /function viewT\(\)\{ cx\.setTransform\(dpr,0,0,dpr,-sx\(\)\*dpr,-sy\(\)\*dpr\); \}/g,
    'function viewT(){ const r=cv.getBoundingClientRect(); cx.setTransform(dpr,0,0,dpr,-(r.left+sx())*dpr,-(r.top+sy())*dpr); }'
  );
  if (!out.includes('visualViewport.addEventListener("scroll",drawSoon')) {
    out = out.replace(
      /if\(window\.visualViewport\) window\.visualViewport\.addEventListener\("resize",size\);/g,
      'if(window.visualViewport){ window.visualViewport.addEventListener("resize",size); window.visualViewport.addEventListener("scroll",drawSoon,{passive:true}); }'
    );
  }
  return out;
}

export const PEN_SELECT_CLOSE_SCRIPT_ID = "pentool-select-close";
export const PEN_SELECT_CLOSE_SCRIPT = String.raw`(function(){
if(window.__pnSelectClose) return; window.__pnSelectClose=1;
document.querySelectorAll('#pbar [data-tool="none"]').forEach(function(b){
  b.title="클릭: 필기 끄기 · 더블클릭: 툴 바 닫기";
  b.setAttribute("aria-label","클릭: 필기 끄기 · 더블클릭: 툴 바 닫기");
  b.addEventListener("dblclick",function(e){
    e.preventDefault(); e.stopPropagation();
    var bar=b.closest("#pbar"), close=bar && bar.querySelector("#pclose");
    if(close) close.click(); else if(bar) bar.hidden=true;
  });
});
})();`;

export function addPenSelectClose(html: string): string {
  if (!/data-tool=["']none["']/.test(html)) return html;
  const tag = `<script id="${PEN_SELECT_CLOSE_SCRIPT_ID}">\n${PEN_SELECT_CLOSE_SCRIPT}\n</script>\n`;
  const existing = new RegExp(`<script\\s+id=["']${PEN_SELECT_CLOSE_SCRIPT_ID}["'][^>]*>[\\s\\S]*?<\\/script>\\s*`, "i");
  if (existing.test(html)) return html.replace(existing, () => tag);
  const end = html.toLowerCase().lastIndexOf("</body>");
  return end >= 0 ? html.slice(0, end) + tag + html.slice(end) : html + tag;
}

/** SVG 그림을 CSS cursor 값으로. x·y 는 실제로 선이 시작되는 점 */
const svgCursor = (size: number, body: string, x: number, y: number) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 ${size} ${size}'>${body}</svg>`,
  )}") ${x} ${y}`;
/** 연필: 흰 종이와 글자 사이에서 찾기 쉬운 주황색. 펜촉(옅은 동그라미 가운데)이 선이 시작되는 점 */
const PEN_CURSOR = svgCursor(
  28,
  "<circle cx='7' cy='21' r='5' fill='#ffd400' fill-opacity='.25' stroke='#ff6a00' stroke-opacity='.5' stroke-width='1'/>" +
    "<g stroke-linejoin='round'><path d='M7 21l2-6L20 4l4 4L13 19z' fill='#fff' stroke='#fff' stroke-width='3.5'/>" +
    "<path d='M7 21l2-6L20 4l4 4L13 19z' fill='#ff6a00' stroke='#17232d' stroke-width='1.3'/>" +
    "<path d='M7 21l1-3 2 2z' fill='#17232d'/></g>",
  7,
  21,
);
/** 지우개 (가운데가 지워지는 점) */
const ERASER_CURSOR = svgCursor(
  22,
  "<circle cx='11' cy='11' r='7.5' fill='none' stroke='#fff' stroke-width='5'/>" +
    "<circle cx='11' cy='11' r='7.5' fill='#ffd400' fill-opacity='.2' stroke='#17232d' stroke-width='3.4'/>" +
    "<circle cx='11' cy='11' r='7.5' fill='none' stroke='#ff6a00' stroke-width='1.8'/>" +
    "<circle cx='11' cy='11' r='1.4' fill='#17232d'/>",
  11,
  11,
);

export const PEN_TOOLBAR_STYLE_ID = "pentool-compact";
export const PEN_TOOLBAR_CSS = [
  "#pbar.pbar2{gap:1px;padding:3px;border-radius:10px}",
  "#pbar.pbar2 .pt{width:30px;height:30px;border-radius:7px}",
  "#pbar.pbar2 .pt svg{width:16px;height:16px}",
  "#pbar.pbar2 .pt.opt::after{right:2px;bottom:2px;border-width:2px}",
  "#pbar.pbar2 .psep{margin:2px 3px}",
  "#pbar.pbar2 .pdot{width:14px;height:14px}",
  ".fab{gap:6px}",
  ".fab .tab{box-sizing:border-box;width:40px;height:40px;border-radius:10px;font-size:10px;line-height:1.15}",
  ".fab .tab .ic{font-size:15px;line-height:1.05}",
  "/* 그리기·형광펜·지우개 설정 창 (붙여넣기 글상자 설정 창과 같은 크기) */",
  ".ppop:not(.npop){box-sizing:border-box;width:236px;padding:10px 12px;gap:5px;border-radius:14px;font-size:.78rem}",
  ".ppop:not(.npop) .pph{font-size:.72rem;font-weight:600;color:#aeb3bd}",
  ".ppop:not(.npop) .ppr{gap:3px}",
  ".ppop:not(.npop) .ppb{width:36px;height:30px;border-radius:8px}",
  ".ppop:not(.npop) .ppb svg{width:18px;height:18px}",
  ".ppop:not(.npop) .ppb .sw{width:17px;height:17px}",
  ".ppop:not(.npop) .ppb i{width:20px}",
  ".ppop:not(.npop) .pphint{font-size:.7rem;line-height:1.4}",
  ".ppop:not(.npop) .ppbtn{padding:6px 8px;font-size:.78rem}",
  "/* 펜·지우개 마우스 커서: Windows 기본 십자는 흰 종이에서 안 보여서 흰 테두리를 두른 진한 모양으로 바꾼다.",
  "   자료의 코드가 #ink 의 style 에 cursor 를 직접 쓰므로 !important 가 필요하고, 지우개는 그 값이 cell 이다. */",
  `body.pendraw #ink{cursor:${PEN_CURSOR},crosshair!important}`,
  `body.pendraw #ink[style*="cell"]{cursor:${ERASER_CURSOR},cell!important}`,
].join("\n");

/** 펜 툴바가 있는 자료의 크기 스타일을 넣거나 최신 공통 크기로 교체한다 */
export function addPenToolbarStyle(html: string): string {
  if (!/class=["'][^"']*\bpbar2\b/.test(html)) return html;
  const tag = `<style id="${PEN_TOOLBAR_STYLE_ID}">\n${PEN_TOOLBAR_CSS}\n</style>\n`;
  const existing = new RegExp(`<style\\s+id=["']${PEN_TOOLBAR_STYLE_ID}["'][^>]*>[\\s\\S]*?<\\/style>\\s*`, "i");
  if (existing.test(html)) return html.replace(existing, () => tag);
  const at = html.search(/<\/head>/i);
  if (at >= 0) return html.slice(0, at) + tag + html.slice(at);
  const end = html.search(/<\/body>/i);
  return end >= 0 ? html.slice(0, end) + tag + html.slice(end) : html + tag;
}

// ── 3) 펜 모드 두 손가락 스크롤 ─────────────────────────────────────────────
// 자료의 펜 코드는 두 손가락이면 포인터 이벤트로 window.scrollBy 를 부르는데,
//  - 자료에 걸린 scroll-behavior:smooth 때문에 움직일 때마다 앞 동작이 끊겨 거의 움직이지 않았고
//    (Chromium 시험에서 손가락 이동의 40% 정도, 휴대폰에서는 사실상 안 움직임)
//  - 휴대폰 브라우저에서는 손가락 두 개의 포인터 이벤트가 고르게 오지 않는다.
// → 두 손가락은 터치 이벤트로 직접 처리, 스크롤 동안만 부드러운 스크롤을 끄고, 손을 떼면 살짝 미끄러지게.
export const PEN_SCROLL_SCRIPT_ID = "pentool-scroll";
export const PEN_SCROLL_PATCHES: [string, string][] = [
  ["if(lastY!==null) window.scrollBy(0,lastY-a); lastY=a;", "if(lastY!==null) __pnScroll(lastY-a); lastY=a;"],
  ["if(Object.keys(touches).length<2) lastY=null;", "if(Object.keys(touches).length<2){ if(lastY!==null) __pnFling(); lastY=null; }"],
];
export const PEN_SCROLL_SCRIPT = String.raw`(function(){
/* 펜 모드 두 손가락 스크롤 — 손가락을 그대로 따라가고, 손을 떼면 살짝 미끄러짐.
   모바일(특히 iPhone·iPad)은 터치 이벤트로 처리하고, 터치 이벤트가 없는 기기만 펜 코드(포인터)로 처리 */
var root=document.documentElement, saved=null, raf=0, hist=[], total=0, tY=null, tLast=0, d0=0, pinch=false;
function instant(){ if(saved===null){ saved=root.style.scrollBehavior; root.style.scrollBehavior="auto"; } }
function restore(){ if(saved!==null){ root.style.scrollBehavior=saved; saved=null; } }
function move(d){
  cancelAnimationFrame(raf); instant();
  var now=performance.now(); total+=d; hist.push([now,total]);
  while(hist.length>2 && now-hist[0][0]>120) hist.shift();
  window.scrollBy(0,d);
}
function fling(){
  var now=performance.now(), a=hist[0], b=hist[hist.length-1]; hist=[]; total=0;
  if(!a||!b||now-b[0]>80||b[0]-a[0]<16){ restore(); return; }
  var v=Math.max(-3,Math.min(3,(b[1]-a[1])/(b[0]-a[0]))), last=now;
  cancelAnimationFrame(raf);
  function step(t){
    var dt=Math.min(32,Math.max(0,t-last)); last=t;
    v*=Math.pow(0.92,dt/16);
    if(Math.abs(v)<0.03){ restore(); return; }
    window.scrollBy(0,v*dt); raf=requestAnimationFrame(step);
  }
  raf=requestAnimationFrame(step);
}
function avgY(ts){ var s=0; for(var i=0;i<ts.length;i++) s+=ts[i].clientY; return s/ts.length; }
function gap(ts){ return ts.length<2 ? 0 : Math.hypot(ts[0].clientX-ts[1].clientX,ts[0].clientY-ts[1].clientY); }
function drawing(){ return document.body.classList.contains("pendraw"); }
var opt={capture:true,passive:true};
document.addEventListener("touchstart",function(e){
  cancelAnimationFrame(raf); /* 미끄러지는 중에 다시 닿으면 멈춤 */
  if(e.touches.length>=2 && (tY!==null || drawing())){ instant(); tY=avgY(e.touches); tLast=performance.now(); d0=gap(e.touches); pinch=false; }
  else if(tY===null) restore();
},opt);
document.addEventListener("touchmove",function(e){
  if(tY===null || e.touches.length<2) return;
  var y=avgY(e.touches); tLast=performance.now();
  /* 손가락 사이가 벌어지거나 오므라들면 확대(브라우저가 처리) — 그동안은 스크롤하지 않음 */
  if(!pinch && d0 && Math.abs(gap(e.touches)-d0)>Math.max(24,d0*0.15)){ pinch=true; hist=[]; total=0; }
  if(!pinch) move(tY-y);
  tY=y;
},opt);
function tEnd(e){
  if(tY===null) return;
  tLast=performance.now();
  if(e.touches.length>=2){ tY=avgY(e.touches); d0=gap(e.touches); return; }
  tY=null;
  if(pinch){ pinch=false; restore(); return; }
  fling();
}
document.addEventListener("touchend",tEnd,opt);
document.addEventListener("touchcancel",tEnd,opt);
/* 두 손가락으로 움직이는 동안에는 필기 선이 그어지지 않게 */
window.addEventListener("pointermove",function(e){ if(tY!==null && e.pointerType==="touch") e.stopImmediatePropagation(); },true);
/* 펜 코드(포인터 이벤트)가 부르는 함수 — 터치 이벤트로 처리 중이면 건너뜀(두 번 움직이지 않게) */
function byTouch(){ return tY!==null || performance.now()-tLast<500; }
window.__pnScroll=function(d){ if(!byTouch()) move(d); };
window.__pnFling=function(){ if(!byTouch()) fling(); };
})();`;

/** 펜 코드의 두 손가락 스크롤을 고친다 (펜 코드가 알고 있는 모양일 때만, 이미 고쳤으면 그대로) */
const PEN_SCROLL_SCRIPT_PATTERN = /<script\s+id=["']pentool-scroll["'][^>]*>[\s\S]*?<\/script>\s*/i;
export function addPenScrollFix(html: string): string {
  // 이미 고친 파일: 펜 코드는 그대로 두고 스크롤 스크립트만 최신(두 손가락 확대 구분)으로 교체
  if (html.includes("__pnScroll")) {
    return PEN_SCROLL_SCRIPT_PATTERN.test(html)
      ? html.replace(PEN_SCROLL_SCRIPT_PATTERN, () => `<script id="${PEN_SCROLL_SCRIPT_ID}">\n${PEN_SCROLL_SCRIPT}\n</script>\n`)
      : html;
  }
  if (!PEN_SCROLL_PATCHES.every(([from]) => html.split(from).length === 2)) return html;
  let out = html;
  for (const [from, to] of PEN_SCROLL_PATCHES) out = out.replace(from, () => to);
  const tag = `<script id="${PEN_SCROLL_SCRIPT_ID}">\n${PEN_SCROLL_SCRIPT}\n</script>\n`;
  const at = out.search(/<\/head>/i);
  if (at >= 0) return out.slice(0, at) + tag + out.slice(at);
  const end = out.search(/<\/body>/i);
  return end >= 0 ? out.slice(0, end) + tag + out.slice(end) : out + tag;
}

// ── 4) 문제별 필기 + 마지막 문제에서만 '닫기' ────────────────────────────────
// 문제 이동형 자료(QS·Q·strokes 가 있는 TOEIC·독해형 틀)는 펜 선이 화면 하나에 계속 남아
// 다른 문제로 가면 앞 문제의 필기가 섞이거나 사라진 것처럼 보였다.
// → 필기를 위치로 나눠 저장(다시 열어도 유지):
//    지문 영역에 쓴 것 = 세트 공유(149–151 의 지문 밑줄은 세 문제 모두에서 보임), 문제 쪽에 쓴 것 = 문제별.
//    Part 5 처럼 문제마다 문장이 다른 곳은 전부 문제별. 붙여넣기 글상자도 같은 기준(pn:page 알림, __pnKeyAt).
// → 마지막 문제일 때만 플레이어 '닫기'를 보이도록 부모 창에 알림(allmyexam:close).
export const PAGE_SCRIPT_ID = "pentool-pages";
export const PAGE_SCRIPT = String.raw`(function(){
/* pnpage v2 — 필기 위치별 저장(지문 = 세트 공유, 문제 쪽 = 문제별) · 마지막 문제에서만 닫기 (AllMyExam) */
function quiz(){ try{ return typeof QS!=="undefined" && Array.isArray(QS) && QS.length>0 && typeof Q==="number" && !!QS[Q]; }catch(e){ return false; } }
function ink(){ try{ return typeof strokes!=="undefined" && Array.isArray(strokes) && typeof draw==="function"; }catch(e){ return false; } }
function pageKey(){ try{ return quiz() ? "q"+(QS[Q].n!=null ? QS[Q].n : Q) : ""; }catch(e){ return ""; } }
/* 지문 하나를 여러 문제가 함께 쓰는 세트(Part 6·7)는 세트 열쇠, 아니면(Part 5 등) 문제 열쇠와 같음 */
function setKey(){
  try{
    if(!quiz()) return "";
    var q=QS[Q], st=(typeof SETS!=="undefined" && q.si!=null) ? SETS[q.si] : null;
    if(st && st.html && st.qs && st.qs.length>1) return "s"+(st.id!=null ? st.id : q.si);
  }catch(e){}
  return pageKey();
}
function setName(){ try{ return SETS[QS[Q].si].name || ""; }catch(e){ return ""; } }
function passEl(){ var p=document.getElementById("passage"); return p ? (p.closest(".pane") || p) : null; }
/* 화면 좌표가 지문 영역 안인지 */
function inPassage(cx,cy){ var el=passEl(); if(!el) return false; var r=el.getBoundingClientRect(); return cx>=r.left && cx<=r.right && cy>=r.top && cy<=r.bottom; }
/* 펜 선은 처음 댄 곳으로 판단 (캔버스 좌표 → 화면 좌표) */
function zoneOf(s){ try{ var r=document.getElementById("ink").getBoundingClientRect(), p=s.pts[0]; return inPassage(r.left+p[0], r.top+p[1]) ? "p" : "q"; }catch(e){ return "q"; } }
window.__pnPage=pageKey;
window.__pnSet=setKey;
/* 글상자 위치(문서 좌표) → 지문 위면 세트 열쇠, 아니면 문제 열쇠 */
window.__pnKeyAt=function(x,y){ var s=setKey(), q=pageKey(); return s!==q && inPassage(x-window.scrollX, y-window.scrollY) ? s : q; };
var KEY="pnink:"+(/^(blob|about|data):$/.test(location.protocol)?"":location.pathname.split("/").pop())+":"+document.title;
var store={}; try{ store=JSON.parse(localStorage.getItem(KEY)||"{}")||{}; }catch(e){ store={}; }
var cur=null, curSet=null, saveT=0, lastClose=null, mem={}, live={}, ver={};
function persist(){ clearTimeout(saveT); saveT=setTimeout(function(){ try{ localStorage.setItem(KEY,JSON.stringify(store)); }catch(e){} },300); }
function r1(v){ return Math.round(v*10)/10; }
function ser(list){ return list.map(function(s){ return {c:s.c,w:s.w,m:s.m,z:s.z,pts:s.pts.map(function(p){ return [r1(p[0]),r1(p[1])]; })}; }); }
function put(k,list){ if(list.length) store[k]=ser(list); else delete store[k]; }
function fromStore(k){ return (store[k]||[]).map(function(s){ return {c:s.c,w:s.w,m:s.m,z:s.z,pts:s.pts.slice()}; }); }
function listOf(k){ if(!live[k]) live[k]=fromStore(k); return live[k]; }
function same(a,b){ if(a.length!==b.length) return false; for(var i=0;i<a.length;i++) if(a[i]!==b[i]) return false; return true; }
function tagAll(){ if(!ink()) return; strokes.forEach(function(s){ if(s.z===undefined && s.pts && s.pts.length) s.z=zoneOf(s); }); }
/* 지금 화면의 펜 선을 지문 것(세트 공유)과 문제 것(문제별)으로 나눠 저장 */
function keep(){
  if(cur===null || !ink()) return;
  try{
    tagAll();
    if(curSet===cur){ live[cur]=strokes.slice(); put(cur,live[cur]); }
    else {
      var p=strokes.filter(function(s){ return s.z==="p"; }), q=strokes.filter(function(s){ return s.z!=="p"; });
      if(!same(live[curSet]||[],p)) ver[curSet]=(ver[curSet]||0)+1;
      live[curSet]=p; live[cur]=q; put(curSet,p); put(cur,q);
    }
    persist();
  }catch(e){}
}
/* 되돌리기 기록은 문제마다 기억 (그사이 다른 문제에서 지문 필기가 바뀌었으면 새로 시작) */
function stash(){ if(cur===null || !ink()) return; mem[cur]={u:undoS,r:redoS,s:curSet,v:ver[curSet]||0}; }
function load(){
  if(!ink()) return;
  try{
    strokes=curSet===cur ? listOf(cur).slice() : listOf(curSet).concat(listOf(cur));
    var m=mem[cur], ok=m && m.s===curSet && m.v===(ver[curSet]||0);
    undoS=ok ? m.u : []; redoS=ok ? m.r : [];
    curS=null; draw();
    if(typeof pbUI==="function") pbUI();
  }catch(e){}
}
function tellClose(){
  var v=!quiz() || Q===QS.length-1;
  if(v===lastClose) return; lastClose=v;
  try{ if(window.parent && window.parent!==window) window.parent.postMessage({type:"allmyexam:close",visible:v},"*"); }catch(e){}
}
/* 지우기 버튼: 문제 쪽 필기만 지우는 버튼 + (세트 지문이면) 지문 필기 지우기 버튼 */
function relabel(){
  if(!quiz()) return;
  var shared=setKey()!==pageKey(), b=document.querySelector('#ppop [data-act="clear"]');
  if(b){
    var t=shared ? "이 문제 필기 지우기" : "이 문제 필기 모두 지우기";
    if(b.textContent!==t) b.textContent=t;
    var x=document.querySelector('#ppop [data-pnact="passage"]');
    if(shared && !x){ x=document.createElement("button"); x.type="button"; x.className="ppbtn"; x.setAttribute("data-pnact","passage"); b.after(x); }
    if(x){
      if(!shared) x.remove();
      else { var t2="지문 필기 지우기 ("+(setName() || "세트")+" 공통)"; if(x.textContent!==t2) x.textContent=t2; }
    }
  }
  var c=document.querySelector('.npop [data-na="clear"]'); if(c && c.textContent!=="이 문제 글상자 지우기") c.textContent="이 문제 글상자 지우기";
}
document.addEventListener("click",function(e){
  var t=e.target.closest && e.target.closest('#ppop [data-act="clear"], #ppop [data-pnact="passage"]');
  if(!t || !quiz() || !ink()) return;
  e.stopImmediatePropagation(); e.preventDefault();
  tagAll();
  var shared=curSet!==cur, passage=t.hasAttribute("data-pnact");
  var next=!shared ? [] : strokes.filter(function(s){ return passage ? s.z!=="p" : s.z==="p"; });
  if(next.length!==strokes.length){ snap(); strokes=next; curS=null; draw(); if(typeof pbUI==="function") pbUI(); }
  if(typeof closePop==="function") closePop();
  keep();
},true);
function check(){
  var k=pageKey();
  if(k!==cur){
    if(cur!==null){ keep(); stash(); }
    cur=k; curSet=setKey(); if(quiz()) load();
    try{ document.dispatchEvent(new CustomEvent("pn:page",{detail:k})); }catch(e){}
    relabel();
  }
  tellClose();
}
try{
  var mo=new MutationObserver(relabel);
  [document.getElementById("ppop"),document.querySelector(".npop")].forEach(function(el){ if(el) mo.observe(el,{childList:true,subtree:true}); });
}catch(e){}
check(); setInterval(check,250);
/* 필기가 바뀔 때마다 저장: 선 긋기·지우기(손 뗄 때), 되돌리기·모두 지우기(툴바) */
document.addEventListener("pointerup",function(){ setTimeout(keep,0); },true);
document.addEventListener("click",function(e){ if(e.target.closest && e.target.closest("#pbar")) setTimeout(keep,0); },true);
document.addEventListener("keydown",function(){ setTimeout(keep,0); },true);
window.addEventListener("pagehide",keep);
})();`;

/** 문제 이동형 틀: 문제 목록(QS)·현재 문제(Q)·문제 이동(go)·펜 선(strokes)이 모두 있음 */
export function isQuizTemplate(html: string): boolean {
  return [/\blet strokes\s*=\s*\[\]/, /\bconst QS\s*=\s*\[/, /\blet Q\s*=/, /\bfunction go\(/].every((re) => re.test(html));
}

/** 문제 이동형 자료에 문제별 필기 스크립트를 넣는다 (이미 최신이면 그대로, 예전 버전이면 바꿈) */
const OLD_PAGE_SCRIPT = /<script id="pentool-pages">\n\(function\(\)\{\n\/\* pnpage v1 [\s\S]*?<\/script>\n?/;
export function addPageScript(html: string): string {
  if (html.includes("pnpage v2")) return html;
  const tagNow = `<script id="${PAGE_SCRIPT_ID}">\n${PAGE_SCRIPT}\n</script>\n`;
  if (OLD_PAGE_SCRIPT.test(html)) return html.replace(OLD_PAGE_SCRIPT, () => tagNow);
  if (!isQuizTemplate(html)) return html;
  const tag = `<script id="${PAGE_SCRIPT_ID}">\n${PAGE_SCRIPT}\n</script>\n`;
  const end = html.toLowerCase().lastIndexOf("</body>");
  return end >= 0 ? html.slice(0, end) + tag + html.slice(end) : html + tag;
}

// ── 5) 한 페이지 자료의 펜 필기 저장 ─────────────────────────────────────────
// 한 페이지 자료는 펜 코드가 (function(){ … })() 안에 있어 밖에서 펜 선(strokes)에 손댈 수 없다.
// → 펜 선 선언 바로 다음 줄에 저장·복원 코드를 넣는다 (같은 범위라서 strokes 를 그대로 쓸 수 있음).
//   문제 이동형 자료는 4) 가 문제·지문별로 저장하므로 넣지 않는다.
export const PEN_SAVE_ANCHOR = "let strokes=[], curS=null, dpr=1, undoS=[], redoS=[], erasing=false, erased=false;";
export const PEN_SAVE_CODE = String.raw`/* pnsave v3 — 펜 선을 바로 옆 글줄(기준 글)에 붙여 둠: 정답·해설을 열고 닫아도, 모바일에서 다시 열어도 같은 글 옆에 */
const PNSAVE_KEY="pnpen:"+(/^(blob|about|data):$/.test(location.protocol)?"":location.pathname.split("/").pop())+":"+document.title;
try{ const d=JSON.parse(localStorage.getItem(PNSAVE_KEY)||"null"); if(Array.isArray(d)) strokes=d.filter(s=>s&&Array.isArray(s.pts)&&s.pts.length); }catch(e){}
const PN_OLD="main p,main li,main h1,main h2,main h3,main h4,main td,main th,main .question,main .q";
const PN_SEL="p,li,h1,h2,h3,h4,h5,h6,td,th,dt,dd,pre,blockquote,figcaption,img,svg,canvas,summary,.cap,.qnum,.st,.box";
const PN_OFF=1e6; /* 기준 글이 닫혀 안 보이는 동안 선을 화면 밖에 두는 거리 */
const pnRoot=()=>document.querySelector("main")||document.body;
function pnRect(el){ const r=el.getBoundingClientRect(); return {x:r.left+window.scrollX,y:r.top+window.scrollY,w:r.width,h:r.height}; }
function pnList(){ return [...pnRoot().querySelectorAll(PN_SEL)].filter(el=>!el.closest("#ink,.bar,.fab,#pbar,.ppop,.modal,#mmodal,.pnote,#pnpdf-end,#savebox")&&!(el.parentElement&&el.parentElement.closest("svg"))); }
/* 화면에 보이는 글인지: 크롬은 닫힌 해설(details) 속 글도 크기가 있는 것처럼 알려 주므로 직접 확인 */
function pnShown(el,q){
  if(!q.w&&!q.h) return false;
  for(let d=el.closest("details:not([open])");d;d=d.parentElement&&d.parentElement.closest("details:not([open])")){
    const m=el.closest("summary"); if(!m||m.parentElement!==d) return false;
  }
  return true;
}
/* 화면에 고정된 것(도구 창 등)은 스크롤하면 자리가 달라지므로 기준으로 쓰지 않음 */
function pnFixed(el){ for(let e=el;e&&e!==document.body;e=e.parentElement) if(/^(fixed|sticky)$/.test(getComputedStyle(e).position)) return true; return false; }
const pnTag=el=>el.tagName+":"+(el.textContent||"").replace(/\s+/g,"").slice(0,24)+(/^(img|svg)$/i.test(el.tagName)?"|"+(el.getAttribute("aria-label")||el.getAttribute("alt")||el.getAttribute("viewBox")||""):"");
/* 같은 글이 여러 번 나오면 그중 몇 번째인지(n)로 구분 — 도구 창이 늦게 만들어져 순번이 밀려도 안전 */
const pnKey=(el,list)=>{ const f=pnTag(el); let n=0; for(const x of list){ if(x===el) break; if(x.tagName===el.tagName&&pnTag(x)===f) n++; } return {f,n}; };
/* 문서 좌표 (x,y)에 쓴 글이 붙어 있을 기준 글: 그 자리의 가장 작은 칸 → 없으면 가장 가까운 글(위쪽 글 우선, 해설 속 글은 제외) */
function pnPick(x,y,list){
  let inB=null, inA=1e12, nb=null, nd=1e12;
  (list||pnList()).forEach(el=>{
    const r=pnRect(el); if(!r.w||!r.h||!pnShown(el,r)) return;
    const dx=x<r.x?r.x-x:x>r.x+r.w?x-r.x-r.w:0, dy=y<r.y?r.y-y:y>r.y+r.h?y-r.y-r.h:0;
    if(!dx&&!dy){ if(r.w*r.h<inA&&!pnFixed(el)){ inA=r.w*r.h; inB=el; } return; }
    if(el.closest("details")&&!el.closest("summary")) return;
    const d=(y<r.y?dy*2+8:dy)+dx*0.3; if(d<nd&&!pnFixed(el)){ nd=d; nb=el; }
  });
  return inB||nb;
}
/* 저장된 기준 글 찾기 (예전 v2 필기는 순번으로) */
function pnFind(a,list){
  if(!a) return null;
  if(a.f===undefined) return typeof a.i==="number" ? document.querySelectorAll(PN_OLD)[a.i]||null : null;
  const tag=a.f.split(":")[0], same=list.filter(el=>el.tagName===tag&&pnTag(el)===a.f);
  return same[a.n||0]||same[same.length-1]||null;
}
function pnMove(s,f){ s.pts=s.pts.map(p=>{ const q=f(p); return [q[0],q[1],p[2]]; }); s.box=null; }
function pnAttach(s,el){ s.el=el; s.a=el?pnRect(el):null; }
/* 이어서 쓴 획(한 글자·한 낱말)은 앞 획과 같은 기준에 붙여 글자가 갈라지지 않게 */
let pnLast=null;
document.addEventListener("pointerdown",()=>{
  if(!curS||curS.el) return;
  const p=curS.pts[0], L=pnLast; let el=null;
  if(L&&L.s!==curS&&!L.s.hid&&L.s.el&&L.s.el.isConnected&&Date.now()-L.t<1800&&strokes.includes(L.s)){
    const b=strokeBox(L.s), r=pnRect(L.s.el);
    if(r.h&&p[0]>b.x0-90&&p[0]<b.x1+90&&p[1]>b.y0-30&&p[1]<b.y1+30&&p[1]>r.y-60&&p[1]<r.y+r.h+60) el=L.s.el;
  }
  pnAttach(curS,el||pnPick(p[0],p[1])); curS.r=pnRect(pnRoot()); pnLast={s:curS,t:Date.now()};
});
document.addEventListener("pointerup",()=>{ if(pnLast) pnLast.t=Date.now(); },true);
function pnAll(){ const a=new Set(strokes); [undoS,redoS].forEach(h=>h.forEach(l=>l.forEach(s=>a.add(s)))); return a; }
function pnSync(){
  const r=pnRect(pnRoot()); if(!r.w||!r.h) return false;
  const seen=new Map(), rectOf=el=>{ let q=seen.get(el); if(!q){ q=pnRect(el); seen.set(el,q); } return q; };
  let list=null, changed=false;
  pnAll().forEach(s=>{
    if(s===curS) return;
    if(s.el===undefined||(s.el&&!s.el.isConnected)){
      list=list||pnList();
      const el=s.a?pnFind(s.a,list):null;
      if(el) s.el=el;
      else {
        if(s.hid){ s.hid=0; pnMove(s,p=>[p[0]+PN_OFF,p[1]]); }
        /* 기준이 없는 예전 필기: 본문 폭이 달라졌으면 맞춘 뒤, 지금 자리의 글에 붙임 */
        const o=s.r;
        if(o&&o.w&&o.h&&Math.abs(o.w-r.w)>1){ const kx=r.w/o.w, ky=r.h/o.h; pnMove(s,p=>[r.x+(p[0]-o.x)*kx,r.y+(p[1]-o.y)*ky]); changed=true; }
        s.r=r; pnAttach(s,pnPick(s.pts[0][0],s.pts[0][1],list)); return;
      }
    }
    if(!s.el||!s.a){ s.r=r; return; }
    const q=rectOf(s.el), a=s.a;
    if(!pnShown(s.el,q)){
      if(!s.hid){ s.hid=1; pnMove(s,p=>[p[0]-PN_OFF,p[1]]); s.a={...a,x:a.x-PN_OFF}; changed=true; }
      return;
    }
    const reflow=s.r&&s.r.w&&Math.abs(s.r.w-r.w)>1&&a.w&&a.h, kx=reflow?q.w/a.w:1, ky=reflow?q.h/a.h:1;
    if(s.hid||kx!==1||ky!==1||q.x!==a.x||q.y!==a.y){ pnMove(s,p=>[q.x+(p[0]-a.x)*kx,q.y+(p[1]-a.y)*ky]); changed=true; }
    s.hid=0; s.a=q; s.r=r;
  });
  return changed;
}
/* 붙여넣기 글상자도 같은 방법으로 따라가도록 알려 줌 */
window.__pnAnchor={ pick:(x,y)=>pnPick(x,y), save:el=>pnKey(el,pnList()), find:a=>pnFind(a,pnList()), rect:pnRect, shown:pnShown };
function pnReposition(){ try{ if(pnSync()) draw(); document.dispatchEvent(new Event("pn:layout")); }catch(e){} }
let pnposT=0;
function pnRepositionSoon(){ clearTimeout(pnposT); pnposT=setTimeout(pnReposition,80); }
window.addEventListener("load",pnReposition);
window.addEventListener("resize",pnRepositionSoon);
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(pnReposition);
setTimeout(()=>{
  pnReposition();
  /* 해설을 열고 닫아 본문 높이가 바뀌면 화면에 그려지기 전에 바로 맞춤 */
  if(window.ResizeObserver) new ResizeObserver(pnReposition).observe(pnRoot());
},0);
document.addEventListener("toggle",pnReposition,true);
document.addEventListener("click",()=>requestAnimationFrame(pnReposition));
let pnsaveT=0;
function pnsaveNow(){
  clearTimeout(pnsaveT);
  try{
    if(pnSync()) draw();
    if(strokes.length){
      const list=pnList(), keys=new Map(), r1=v=>Math.round(v*10)/10;
      strokes.forEach(s=>{ if(s.el&&s.a&&!keys.has(s.el)&&s.el.isConnected) keys.set(s.el,pnKey(s.el,list)); });
      localStorage.setItem(PNSAVE_KEY,JSON.stringify(strokes.map(s=>({c:s.c,w:s.w,m:s.m,r:s.r,hid:s.hid||undefined,a:keys.has(s.el)?{...s.a,...keys.get(s.el)}:undefined,pts:s.pts.map(p=>[r1(p[0]),r1(p[1]),Math.round((p[2]==null?0.5:p[2])*100)/100])}))));
    }
    else localStorage.removeItem(PNSAVE_KEY);
  }catch(e){}
}
function pnsaveSoon(){ clearTimeout(pnsaveT); pnsaveT=setTimeout(pnsaveNow,300); }
document.addEventListener("pointerup",()=>setTimeout(pnsaveSoon,0),true);
document.addEventListener("click",e=>{ if(e.target.closest&&e.target.closest("#pbar")) setTimeout(pnsaveSoon,0); },true);
document.addEventListener("keydown",()=>setTimeout(pnsaveSoon,0),true);
window.addEventListener("pagehide",pnsaveNow);
document.addEventListener("visibilitychange",()=>{ if(document.visibilityState==="hidden") pnsaveNow(); });`;

/** 한 페이지 자료에 펜 필기 저장 코드를 넣는다. 예전 v1·v2는 글줄에 붙여 두는 v3로 교체한다. */
const OLD_PEN_SAVE_CODE = /\/\* pnsave v[12] [\s\S]*?document\.addEventListener\("visibilitychange",\(\)=>\{ if\(document\.visibilityState==="hidden"\) pnsaveNow\(\); \}\);/;
export function addPenSave(html: string): string {
  if (isQuizTemplate(html) || html.includes("pnsave v3")) return html;
  if (OLD_PEN_SAVE_CODE.test(html)) return html.replace(OLD_PEN_SAVE_CODE, () => PEN_SAVE_CODE);
  if (html.split(PEN_SAVE_ANCHOR).length !== 2) return html;
  return html.replace(PEN_SAVE_ANCHOR, () => PEN_SAVE_ANCHOR + "\n" + PEN_SAVE_CODE);
}

// ── 6) 문제 번호 칸을 Part 탭으로 ────────────────────────────────────────────
// 문제 번호(칩)가 60개 넘게 한꺼번에 보여 위쪽이 복잡했다.
// → 'Part 5 · 9/16 | Part 6 · 0/16 | Part 7 · 0/28' 탭 한 줄 + 고른 Part 의 번호만.
//   탭을 누르면 그 Part 의 안 푼 첫 문제로 이동, 이전/다음으로 Part 가 바뀌면 탭도 따라감.
//   본 문서의 renderChips(전역 함수)를 바꿔 끼우는 방식이라 원래 코드는 건드리지 않는다.
export const PART_TABS_SCRIPT_ID = "pentool-parts";
export const PART_TABS_SCRIPT = String.raw`(function(){
/* pnparts v1 — 문제 번호 칸을 Part 탭으로 (AllMyExam) */
if(typeof renderChips!=="function" || typeof QS==="undefined" || typeof SETS==="undefined" || typeof go!=="function") return;
var parts=[]; SETS.forEach(function(s){ if(s.gl && parts.indexOf(s.gl)<0) parts.push(s.gl); });
if(parts.length<2) return;
var css=document.createElement("style"); css.id="pnparts-css";
css.textContent=[
"#chips.pparts{display:block}",
".ptabs{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px}",
".ptab{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:999px;border:1px solid var(--line,#d0d7de);background:var(--surface,#fff);font-weight:700;font-size:.88rem;color:var(--ink,#1f2328)}",
".ptab small{font-family:var(--mono,monospace);font-weight:500;font-size:.75rem;color:var(--muted,#6b7280)}",
".ptab[aria-current='true']{background:var(--ink,#1f2328);border-color:var(--ink,#1f2328);color:#fff}",
".ptab[aria-current='true'] small{color:rgb(255 255 255/.75)}",
".ptab.done:not([aria-current='true']){border-color:var(--ok,#1a7f37);color:var(--ok,#1a7f37)}",
".ptab:focus-visible{outline:2px solid var(--accent,#0969da);outline-offset:2px}",
".pchips{display:flex;flex-wrap:wrap;gap:6px 12px}"
].join("\n");
document.head.append(css);
function label(gl){ var m=/^P(\d+)$/.exec(gl); return m ? "Part "+m[1] : gl; }
function idxOf(gl){ var a=[]; QS.forEach(function(q,i){ if(SETS[q.si] && SETS[q.si].gl===gl) a.push(i); }); return a; }
function solved(i){ var st=store[qk(i)]; return !!(st && st.pick!=null); }
var view=null, lastQ=-1;
renderChips=function(){
  var box=document.getElementById("chips"); if(!box) return;
  var cur=SETS[QS[Q].si].gl;
  if(Q!==lastQ){ view=cur; lastQ=Q; }
  var tabs=parts.map(function(gl){
    var idx=idxOf(gl), done=idx.filter(solved).length;
    return '<button type="button" class="ptab'+(done===idx.length?" done":"")+'" data-gl="'+gl+'" aria-current="'+(gl===view)+'">'+label(gl)+' <small>'+done+'/'+idx.length+'</small></button>';
  }).join("");
  var html="", lastS=-1;
  QS.forEach(function(q,i){
    if(SETS[q.si].gl!==view) return;
    if(q.si!==lastS){ if(lastS>=0) html+="</span>"; html+='<span class="cgrp" title="'+(SETS[q.si].domain||"")+'">'; lastS=q.si; }
    var st=store[qk(i)], c=""; if(st && st.pick!=null) c=st.pick===q.a ? "ok" : "bad";
    html+='<button class="chip '+c+'" type="button" data-q="'+i+'" aria-current="'+(i===Q)+'" aria-label="'+q.n+'번">'+q.n+'</button>';
  });
  if(lastS>=0) html+="</span>";
  box.classList.add("pparts");
  box.innerHTML='<div class="ptabs">'+tabs+'</div><div class="pchips">'+html+'</div>';
  box.querySelectorAll(".chip").forEach(function(b){ b.onclick=function(){ go(+b.dataset.q); }; });
  box.querySelectorAll(".ptab").forEach(function(b){ b.onclick=function(){
    var gl=b.dataset.gl;
    if(gl===SETS[QS[Q].si].gl){ view=gl; renderChips(); return; }
    var idx=idxOf(gl), t=idx.filter(function(i){ return !solved(i); })[0];
    go(t!=null ? t : idx[0]);
  }; });
};
try{ renderChips(); }catch(e){}
})();`;

/** Part 가 둘 이상인 문제 이동형 자료에 Part 탭 스크립트를 넣는다 (이미 있으면 그대로) */
export function addPartTabs(html: string): string {
  if (html.includes("pnparts v1") || !isQuizTemplate(html) || !/function renderChips\(/.test(html)) return html;
  const gls = new Set([...html.matchAll(/["']?\bgl["']?\s*:\s*["'](P\d+)["']/g)].map((m) => m[1]));
  if (gls.size < 2) return html;
  const tag = `<script id="${PART_TABS_SCRIPT_ID}">\n${PART_TABS_SCRIPT}\n</script>\n`;
  const end = html.toLowerCase().lastIndexOf("</body>");
  return end >= 0 ? html.slice(0, end) + tag + html.slice(end) : html + tag;
}

// ── 7) 맨 마지막 페이지 끝의 필기 포함 PDF 저장 칸 ──────────────────────────
// 모든 HTML 자료의 맨 마지막 페이지, 마지막 글 바로 뒤에 점선 칸 + 둥근 '💾 필기 저장' 버튼 하나 (PC·모바일 같음).
// 누르면 필기(펜 선·붙여넣기 글상자)를 포함해 PDF 로 저장.
//   · 문제 이동형은 마지막 문제에서만 표시 (한 페이지 자료는 항상 표시)
//   · 자료 속에 '필기 포함 PDF로 저장' 칸(#savepdf, 화학 #savebox)이 이미 있으면 새로 만들지 않고 그 칸을 쓰며,
//     그 칸 뒤에 다른 글이 있으면(중간에 있으면) 마지막 글 뒤로 옮김. 마무리 패널 안에는 넣지 않음
//   · 뒤늦게 글이 덧붙어도(스크립트로 채우는 자료) 칸이 늘 마지막 글 뒤에 오도록 계속 확인
//   · 문제 이동형(TOEIC·독해형): 필기한 문제만 골라 문제마다 한 쪽씩 (지문에만 쓴 세트는 첫 문제 쪽)
//   · 한 페이지 자료: 본문 전체를 A4 비율로 나눠 여러 쪽
//   · 자료 속에 이미 '필기 포함 PDF로 저장'이 있으면(화학) 그 기능을 그대로 쓰고 이름만 바꿈
//   저장 이름은 올린 HTML 파일 이름(.html → .pdf, 끝의 ' (1)' 같은 번호는 뺌). 직접 연 파일이면 그 파일 이름.
//   캡처 도구(html2canvas 1.4.1, MIT)는 사이트의 /vendor 파일 → 안 되면 cdnjs 에서 불러온다.
//   필기 도구가 없는 자료에도 넣는다 (그때는 본문 그대로 PDF 로 저장).
export const PDF_SCRIPT_ID = "pentool-pdf";
export const PDF_CONFIG_ID = "pentool-pdfcfg";
export const HTML2CANVAS_PATH = "/vendor/html2canvas-1.4.1.min.js";
export const PDF_SCRIPT = String.raw`(function(){
/* pnpdf v5 — 맨 마지막 페이지의 마지막 글 뒤 '필기 저장' 칸 (AllMyExam) */
/* 오른쪽 학습 도구(위젯)에 PDF·필기 저장 탭이 있으면 지움 — 저장 버튼은 자료 맨 끝 칸 하나뿐 */
function dropFabPdf(){
  document.querySelectorAll(".fab>*").forEach(function(el){
    if(el.id==="pbar" || el.getAttribute("data-t")==="pen" || el.hasAttribute("data-keep")) return;
    if(/^pnpdf/.test(el.id||"") || /PDF|필기\s*저장/i.test(el.textContent||"") || /PDF|필기\s*저장/i.test(el.getAttribute("title")||"")) el.remove();
  });
}
dropFabPdf();
if(document.getElementById("pnpdf-tab")) return;
var CFG=window.__pnPdf||{};
var H2C_CDN="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
var TKEY=(/^(blob|about|data):$/.test(location.protocol)?"":location.pathname.split("/").pop())+":"+document.title;

/* 저장 이름: 사이트가 알려 준 HTML 파일 이름 → 직접 연 파일 이름 → 제목 (확장자만 .pdf 로) */
function pdfName(){
  var n=CFG.name||"";
  if(!n){ try{ var f=decodeURIComponent(location.pathname.split("/").pop()||""); if(/^(file|https?):$/.test(location.protocol) && /\.html?$/i.test(f)) n=f; }catch(e){} }
  if(!n) n=document.title||"필기";
  n=String(n).replace(/\.html?$/i,"").replace(/\s*\(\d+\)$/,"").replace(/[\\\/:*?"<>|\u0000-\u001f]+/g," ").replace(/\s+/g," ").trim()||"필기";
  return n+".pdf";
}

/* ---- 모든 자료: 맨 마지막 페이지의 마지막 글 뒤에 '필기 저장' 칸 하나 ---- */
var css=document.createElement("style"); css.id="pnpdf-css";
css.textContent=[
"#pnpdf-end{box-sizing:border-box;width:calc(100% - 32px);max-width:760px;margin:36px auto 120px;padding:18px 16px 14px;border:2px dashed #9ccfd8;border-radius:16px;background:#f2fafb;text-align:center;font:14px/1.5 system-ui,-apple-system,'Malgun Gothic',sans-serif;color:#4b5a66}",
"#pnpdf-end p{margin:10px 0 0}",
"#pnpdf-tab.pnpdf-endbtn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-width:190px;padding:13px 24px;border:0;border-radius:999px;background:#0e7490;color:#fff;font:700 17px/1 system-ui,-apple-system,'Malgun Gothic',sans-serif;cursor:pointer;box-shadow:0 4px 12px rgb(14 116 144/.28)}",
"#pnpdf-tab[hidden]{display:none!important}",
"#pnpdf-tab[disabled]{opacity:.5;cursor:progress}",
"#pnpdf-toast{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9999;max-width:90vw;background:#25272c;color:#fff;padding:9px 16px;border-radius:999px;font:600 13px/1.4 system-ui,-apple-system,'Malgun Gothic',sans-serif;box-shadow:0 6px 20px rgb(0 0 0/.25);text-align:center}",
"#pnpdf-toast[hidden]{display:none}",
"@media print{#pnpdf-tab,#pnpdf-toast,#pnpdf-end{display:none!important}}"
].join("\n");
document.head.append(css);
var tab=document.createElement("button"), endBox=null;
/* 자료에 이미 있는 '필기 저장' 칸(화학 #savebox) — 있으면 그 버튼을 그대로 쓰고 새 버튼은 만들지 않음 */
var ownSave=document.getElementById("savepdf"), ownBox=ownSave ? (ownSave.closest("#savebox,.savebox")||ownSave) : null;
tab.type="button"; tab.id="pnpdf-tab"; tab.className="pnpdf-endbtn"; tab.textContent="💾 필기 저장";
tab.title="지금까지 필기한 내용을 PDF로 저장 · "+pdfName(); tab.setAttribute("aria-label","지금까지 필기한 내용을 PDF로 저장");
/* 본문 글인지: 화면에 보이고 떠 있지 않은 요소 (저장 칸 자신·스크립트 등은 뺌) */
function isText(k){
  if(k===endBox || k===ownBox || /^(SCRIPT|STYLE|TEMPLATE|NOSCRIPT|LINK|META)$/.test(k.tagName) || k.hidden) return false;
  var cs=getComputedStyle(k);
  return cs.display!=="none" && cs.position!=="fixed" && cs.position!=="absolute" && cs.visibility!=="hidden" && k.getBoundingClientRect().height>0;
}
/* 본문 마지막 글(body 바로 아래에서 마지막으로 보이는 요소) */
function lastFlow(){
  for(var k=document.body.lastElementChild;k;k=k.previousElementSibling) if(isText(k)) return k;
  return null;
}
/* el 뒤에 보이는 글이 더 없는지 (부모를 따라 body 까지 확인) */
function atEnd(el){
  for(var n=el;n && n!==document.body;n=n.parentElement){
    if(!n.parentElement) return false;
    for(var s=n.nextElementSibling;s;s=s.nextElementSibling) if(isText(s)) return false;
  }
  return !!el.isConnected;
}
/* 저장 칸을 맨 마지막 페이지의 마지막 글 바로 뒤로 */
function putLast(box){ var last=lastFlow(); if(last) last.after(box); else document.body.append(box); }
function syncPdfVisibility(){
  dropFabPdf();
  if(ownBox){ if(!atEnd(ownBox)) putLast(ownBox); return; } /* 이미 있는 칸이 중간에 있으면 맨 끝으로 옮김 */
  var visible=true;
  try{ if(typeof QS!=="undefined" && Array.isArray(QS) && QS.length && typeof Q==="number") visible=Q===QS.length-1; }catch(e){}
  tab.hidden=!visible; tab.setAttribute("aria-hidden",visible?"false":"true");
  if(!visible){ if(endBox) endBox.remove(); return; }
  if(!endBox){ endBox=document.createElement("div"); endBox.id="pnpdf-end"; var cap=document.createElement("p"); cap.textContent="펜·붙여넣기로 쓴 필기를 포함해 PDF로 저장합니다"; endBox.append(tab,cap); }
  if(!atEnd(endBox)) putLast(endBox);
}
syncPdfVisibility();
document.addEventListener("pn:page",syncPdfVisibility);
document.addEventListener("click",function(){ setTimeout(syncPdfVisibility,0); },true);
setInterval(syncPdfVisibility,200);

var toast=null, toastT=0;
function say(t,stay){
  if(!toast){ toast=document.createElement("div"); toast.id="pnpdf-toast"; toast.setAttribute("role","status"); document.body.append(toast); }
  toast.textContent=t; toast.hidden=false; clearTimeout(toastT);
  if(!stay) toastT=setTimeout(function(){ toast.hidden=true; },3500);
}
function wait(ms){ return new Promise(function(r){ setTimeout(r,ms); }); }

/* ---- html2canvas: 이미 있으면 그것, 자료 속에 들어 있으면(화학) 그것, 아니면 사이트 → CDN ---- */
function loadScript(src){ return new Promise(function(res,rej){ var s=document.createElement("script"); s.src=src; s.onload=res; s.onerror=rej; document.head.append(s); }); }
function getH2C(){
  if(typeof window.html2canvas==="function") return Promise.resolve(window.html2canvas);
  var emb=document.getElementById("h2csrc");
  if(emb){ try{ (0,eval)(emb.textContent); }catch(e){} if(typeof window.html2canvas==="function") return Promise.resolve(window.html2canvas); }
  return (CFG.h2c ? loadScript(CFG.h2c) : Promise.reject()).catch(function(){ return loadScript(H2C_CDN); }).then(function(){
    if(typeof window.html2canvas!=="function") throw new Error("저장 도구를 불러오지 못했습니다");
    return window.html2canvas;
  }, function(){ throw new Error("저장 도구를 불러오지 못했습니다 (인터넷 연결 확인)"); });
}

/* ---- PDF 만들기: 그림 한 장 = 한 쪽 (가로는 A4 폭) ---- */
function jpeg(canvas){ var d=canvas.toDataURL("image/jpeg",0.88), b=atob(d.split(",")[1]), u=new Uint8Array(b.length); for(var i=0;i<b.length;i++) u[i]=b.charCodeAt(i); return u; }
function makePdf(pages){
  var enc=new TextEncoder(), parts=[], off=0, offs=[], W=595.28;
  function add(x){ var u=typeof x==="string"?enc.encode(x):x; parts.push(u); off+=u.length; }
  function obj(id,body){ offs[id]=off; add(id+" 0 obj\n"); if(typeof body==="function") body(); else add(body); add("\nendobj\n"); }
  add("%PDF-1.4\n");
  obj(1,"<< /Type /Catalog /Pages 2 0 R >>");
  obj(2,"<< /Type /Pages /Kids ["+pages.map(function(_,k){ return (3+3*k)+" 0 R"; }).join(" ")+"] /Count "+pages.length+" >>");
  pages.forEach(function(p,k){
    var H=W*p.h/p.w, cs="q "+W.toFixed(2)+" 0 0 "+H.toFixed(2)+" 0 0 cm /Im"+k+" Do Q";
    obj(3+3*k,"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+W.toFixed(2)+" "+H.toFixed(2)+"] /Resources << /XObject << /Im"+k+" "+(4+3*k)+" 0 R >> >> /Contents "+(5+3*k)+" 0 R >>");
    obj(4+3*k,function(){ add("<< /Type /XObject /Subtype /Image /Width "+p.w+" /Height "+p.h+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+p.img.length+" >>\nstream\n"); add(p.img); add("\nendstream"); });
    obj(5+3*k,"<< /Length "+cs.length+" >>\nstream\n"+cs+"\nendstream");
  });
  var total=3+3*pages.length, xref=off;
  add("xref\n0 "+total+"\n0000000000 65535 f \n");
  for(var i=1;i<total;i++) add(String(offs[i]).padStart(10,"0")+" 00000 n \n");
  add("trailer\n<< /Size "+total+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF");
  return new Blob(parts,{type:"application/pdf"});
}
function download(blob,name){
  var a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=name;
  document.body.append(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(a.href); },30000);
}
/* 긴 그림은 A4 비율로 잘라 여러 쪽으로 */
function slice(c){
  var ph=Math.round(c.width*297/210), out=[];
  for(var y=0;y<c.height;y+=ph){
    var h=Math.min(ph,c.height-y); if(h<24 && out.length) break;
    var p=document.createElement("canvas"); p.width=c.width; p.height=h;
    var g=p.getContext("2d"); g.fillStyle="#fff"; g.fillRect(0,0,p.width,h); g.drawImage(c,0,y,c.width,h,0,0,c.width,h);
    out.push({img:jpeg(p),w:p.width,h:h});
  }
  return out;
}
/* 펜 선(문서 좌표)을 그림 위에 다시 그림 — 자료의 펜과 같은 모양(부드러운 곡선·필압 굵기) */
function mid(a,b){ return [(a[0]+b[0])/2,(a[1]+b[1])/2,((a[2]||0.5)+(b[2]||0.5))/2]; }
function segW(s,a,b){ return s.m ? s.w : s.w*(0.55+0.9*(((a[2]||0.5)+(b[2]||0.5))/2)); }
function drawStrokes(g,list,ox,oy,sc){
  g.save(); g.setTransform(sc,0,0,sc,-ox*sc,-oy*sc); g.lineCap="round"; g.lineJoin="round";
  list.forEach(function(s){
    var P=s&&s.pts; if(!P||!P.length) return;
    g.strokeStyle=s.c; g.fillStyle=s.c;
    if(P.length===1){ g.globalAlpha=s.m?0.35:1; g.beginPath(); g.arc(P[0][0],P[0][1],segW(s,P[0],P[0])/2,0,Math.PI*2); g.fill(); g.globalAlpha=1; return; }
    if(s.m){ g.globalAlpha=0.35; g.lineWidth=s.w; g.beginPath(); g.moveTo(P[0][0],P[0][1]); for(var i=1;i<P.length-1;i++){ var m=mid(P[i],P[i+1]); g.quadraticCurveTo(P[i][0],P[i][1],m[0],m[1]); } g.lineTo(P[P.length-1][0],P[P.length-1][1]); g.stroke(); g.globalAlpha=1; return; }
    g.globalAlpha=1; var a=P[0];
    for(var j=1;j<P.length;j++){ var b=j<P.length-1 ? mid(P[j],P[j+1]) : P[j]; g.lineWidth=segW(s,P[j-1],P[j]); g.beginPath(); g.moveTo(a[0],a[1]); g.quadraticCurveTo(P[j][0],P[j][1],b[0],b[1]); g.stroke(); a=b; }
  });
  g.restore();
}
function readJSON(k,d){ try{ return JSON.parse(localStorage.getItem(k)||"null")||d; }catch(e){ return d; } }
function globalStrokes(){ try{ return (typeof strokes!=="undefined" && Array.isArray(strokes)) ? strokes : null; }catch(e){ return null; } }

/* 찍을 범위(문서 좌표): 본문 + 그 밖에 쓴 펜 선·글상자까지 */
function area(list,padX){
  var el=document.querySelector("main")||document.body, r=el.getBoundingClientRect(), X=window.scrollX, Y=window.scrollY;
  var b={x0:r.left+X-padX,y0:r.top+Y-8,x1:r.right+X+padX,y1:r.bottom+Y+8};
  if(endBox && endBox.isConnected && el.contains(endBox)){ var er=endBox.getBoundingClientRect(); if(er.height) b.y1=Math.min(b.y1,er.top+Y-8); }
  (list||[]).forEach(function(s){ (s.pts||[]).forEach(function(p){ var m=(s.w||2)+6; b.x0=Math.min(b.x0,p[0]-m); b.y0=Math.min(b.y0,p[1]-m); b.x1=Math.max(b.x1,p[0]+m); b.y1=Math.max(b.y1,p[1]+m); }); });
  document.querySelectorAll(".pnote").forEach(function(n){ var q=n.getBoundingClientRect(); if(!q.width||!q.height) return; b.x0=Math.min(b.x0,q.left+X-6); b.y0=Math.min(b.y0,q.top+Y-6); b.x1=Math.max(b.x1,q.right+X+6); b.y1=Math.max(b.y1,q.bottom+Y+6); });
  var W=document.documentElement.scrollWidth, H=Math.max(document.documentElement.scrollHeight,document.body.scrollHeight);
  var x=Math.max(0,Math.floor(b.x0)), y=Math.max(0,Math.floor(b.y0));
  return {x:x,y:y,w:Math.min(W,Math.ceil(b.x1))-x,h:Math.min(H,Math.ceil(b.y1))-y};
}
var HIDE=".fab,#pbar,.npop,.pnframe,.modal,.hlpop,.dmenu,#ink,#pnpdf-toast,#pnpdf-tab,#pnpdf-end";
/* 캡처용 복사본 손보기: 도구 숨기기 · 접힌 <details> 속 내용 숨기기 · 가운데 정렬 그림(SVG)이 밀리지 않게 */
function fixClone(d){
  d.querySelectorAll(HIDE).forEach(function(el){ el.style.visibility="hidden"; });
  d.querySelectorAll("#pnpdf-end").forEach(function(el){ el.style.display="none"; });
  d.querySelectorAll(".pnote.sel,.pnote.edit").forEach(function(el){ el.classList.remove("sel","edit"); });
  d.querySelectorAll("details:not([open])").forEach(function(det){ Array.prototype.forEach.call(det.children,function(ch){ if(ch.tagName!=="SUMMARY") ch.style.display="none"; }); });
  var o=document.querySelectorAll("svg"), c=d.querySelectorAll("svg");
  if(o.length!==c.length) return;
  Array.prototype.forEach.call(c,function(sv,i){
    var ov=o[i], par=ov.parentElement; if(!par || !sv.parentElement) return;
    var r=ov.getBoundingClientRect(); if(!r.width) return;
    var pr=par.getBoundingClientRect(), L=r.left-pr.left, R=pr.right-r.right;
    if(getComputedStyle(ov).display==="block" && getComputedStyle(par).display==="block" && L>2 && Math.abs(L-R)<3){
      var cp=sv.parentElement; cp.style.display="flex"; cp.style.flexDirection="column"; cp.style.alignItems="center";
      sv.style.margin="0"; sv.style.width=r.width+"px"; sv.style.height=r.height+"px"; sv.style.maxWidth="none";
    }
  });
}
function shoot(h2c,x,y,w,h,sc){
  /* 창 크기는 실제 화면 그대로 (vh 단위 높이가 달라져 내용이 밀리지 않게) */
  return h2c(document.body,{backgroundColor:"#ffffff",scale:sc,x:x,y:y,width:w,height:h,scrollX:0,scrollY:0,
    windowWidth:window.innerWidth,windowHeight:window.innerHeight,useCORS:true,logging:false,onclone:fixClone});
}
/* 아주 길어도 메모리가 넘치지 않게 한 번에 찍는 높이를 나눔 */
async function shootArea(h2c,A,list,label,layer){
  var sc=1.5, ph=Math.round(A.w*297/210), per=Math.max(1,Math.floor(12e6/(A.w*sc*A.w*sc*297/210))), step=per*ph, out=[], total=Math.max(1,Math.ceil(A.h/ph));
  for(var y=A.y;y<A.y+A.h;y+=step){
    if(label) say(label(Math.min(total,Math.round((y-A.y)/ph)+per),total),true);
    await wait(30);
    var h=Math.min(step,A.y+A.h-y), c=await shoot(h2c,A.x,y,A.w,h,sc);
    if(list && list.length) drawStrokes(c.getContext("2d"),list,A.x,y,sc);
    else if(layer) copyLayer(c.getContext("2d"),layer,A.x,y,A.w,h,c.width,c.height);
    out=out.concat(slice(c));
  }
  return out;
}

/* 문제 이동형(TOEIC·독해 등): 펜·글상자로 필기한 문제만 골라 문제마다 한 쪽씩 */
function qKey(i){ var q=QS[i]; return "q"+(q && q.n!=null ? q.n : i); }
function sKey(i){
  try{ var q=QS[i], st=(typeof SETS!=="undefined" && q.si!=null) ? SETS[q.si] : null; if(st && st.html && st.qs && st.qs.length>1) return "s"+(st.id!=null ? st.id : q.si); }catch(e){}
  return qKey(i);
}
async function quizPages(h2c){
  try{ window.dispatchEvent(new Event("pagehide")); }catch(e){}
  await wait(450);
  var ink=readJSON("pnink:"+TKEY,{}), nd=readJSON("pnotes:"+TKEY,{}), notes=(nd && nd.notes)||[], want={}, keys={};
  Object.keys(ink).forEach(function(k){ if((ink[k]||[]).length) keys[k]=1; });
  notes.forEach(function(n){ if(!("pg" in n)) want[Q]=1; else if(n.pg) keys[n.pg]=1; });
  var cur=globalStrokes(); if(cur && cur.length) want[Q]=1;
  QS.forEach(function(_,i){ if(keys[qKey(i)]) want[i]=1; });
  /* 지문(세트 공통)에만 쓴 경우: 그 세트의 첫 문제 쪽으로 */
  Object.keys(keys).forEach(function(k){
    if(k[0]!=="s") return;
    var idx=[]; QS.forEach(function(_,i){ if(sKey(i)===k) idx.push(i); });
    if(idx.length && !idx.some(function(i){ return want[i]; })) want[idx[0]]=1;
  });
  var list=Object.keys(want).map(Number).sort(function(a,b){ return a-b; });
  if(!list.length) return null;
  var back=Q, pages=[];
  try{
    for(var n=0;n<list.length;n++){
      say("PDF 만드는 중… "+(n+1)+" / "+list.length+" 문제",true);
      if(Q!==list[n]){ go(list[n]); await wait(600); }
      window.scrollTo(0,0); await wait(60);
      var sl=globalStrokes()||[];
      pages=pages.concat(await shootArea(h2c,area(sl,8),sl,null));
    }
  }finally{ if(Q!==back) go(back); }
  return pages;
}
/* 펜 선을 저장하지 않는 예전 펜(문서 전체 크기 캔버스): 캔버스 그림을 그대로 옮겨 그림 */
function docLayer(){
  var cv=document.getElementById("ink");
  if(!cv || cv.tagName!=="CANVAS" || !cv.width || getComputedStyle(cv).position==="fixed") return null;
  var r=cv.getBoundingClientRect();
  return r.width ? {cv:cv,x:r.left+window.scrollX,y:r.top+window.scrollY,kx:cv.width/r.width,ky:cv.height/r.height} : null;
}
function copyLayer(g,L,x,y,w,h,cw,ch){
  try{ g.drawImage(L.cv,(x-L.x)*L.kx,(y-L.y)*L.ky,w*L.kx,h*L.ky,0,0,cw,ch); }catch(e){}
}
/* 한 페이지 자료: 본문 전체 + 저장된 펜 선 */
async function wholePage(h2c){
  try{ window.dispatchEvent(new Event("pagehide")); }catch(e){}
  var list=readJSON("pnpen:"+TKEY,[]);
  if(!Array.isArray(list)) list=[];
  list=list.filter(function(s){ return !s.hid; }); /* 닫힌 해설에 쓴 필기는 해설과 함께 숨김 */
  window.scrollTo(0,0); await wait(60);
  return shootArea(h2c,area(list,16),list,function(a,b){ return "PDF 만드는 중… "+a+" / "+b+" 쪽"; },list.length ? null : docLayer());
}

/* 화학처럼 자료에 '필기 포함 PDF로 저장'이 이미 있으면 그것을 쓰고, 파일 이름만 바꿈 */
var own=document.getElementById("savepdf"), watching=false;
if(own){
  var click0=HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click=function(){ try{ if(this.download && /\.pdf$/i.test(this.download)) this.download=pdfName(); }catch(e){} return click0.apply(this,arguments); };
  var st=document.getElementById("savest"), fin=/✓|실패|못했/;
  if(st && window.MutationObserver) new MutationObserver(function(){ var t=st.textContent||""; if(!watching || !t) return; say(t,!fin.test(t)); if(fin.test(t)) watching=false; }).observe(st,{childList:true,characterData:true,subtree:true});
}
var busy=false;
tab.addEventListener("click",async function(e){
  e.preventDefault(); e.stopPropagation();
  if(busy) return;
  if(document.activeElement && document.activeElement.blur) document.activeElement.blur();
  if(own){ watching=true; say("PDF 준비 중…",true); own.click(); return; }
  busy=true; tab.disabled=true;
  var panel=document.getElementById("mmodal"), reopen=panel&&!panel.hidden;
  if(reopen) panel.hidden=true;
  var sx=window.scrollX, sy=window.scrollY;
  try{
    say("PDF 준비 중…",true);
    var h2c=await getH2C();
    var quiz=false; try{ quiz=typeof QS!=="undefined" && Array.isArray(QS) && QS.length>0 && typeof go==="function" && typeof Q==="number"; }catch(e2){}
    var pages=quiz ? await quizPages(h2c) : await wholePage(h2c);
    if(!pages || !pages.length){ say("아직 필기한 문제가 없습니다. 펜이나 붙여넣기로 쓴 뒤 다시 눌러 주세요."); return; }
    say("PDF 만드는 중… 거의 다 됐어요",true);
    await wait(30);
    download(makePdf(pages),pdfName());
    say("✓ 저장했습니다 · "+pdfName()+" ("+pages.length+"쪽)");
  }catch(err){
    console.error(err); say("저장하지 못했습니다: "+(err&&err.message?err.message:err));
  }finally{
    busy=false; tab.disabled=false; if(reopen) panel.hidden=false; window.scrollTo(sx,sy);
  }
},true);
})();`;

/** 필기 도구가 있는 자료인지 (펜 툴바 · 붙여넣기 글상자 · 자료 속 PDF 저장 버튼) */
export function hasNoteTools(html: string): boolean {
  return /id=["']pbar["']/.test(html) || html.includes(TOOL_MARKER) || /id=["']savepdf["']/.test(html);
}

/** <script> 안에 넣을 JSON (</script> 로 끝나지 않게) */
function scriptJson(v: unknown): string {
  return JSON.stringify(v).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}

/** 필기 저장 칸 스크립트를 모든 HTML 에 넣거나 최신 버전으로 교체한다. 파일 이름·도구 주소는 설정 스크립트로 전달한다 */
const PDF_SCRIPT_PATTERN = /<script\s+id=["']pentool-pdf["'][^>]*>[\s\S]*?<\/script>\s*/i;
export function addPdfTool(html: string, opts: HtmlToolOptions = {}): string {
  const cfg: Record<string, string> = {};
  if (opts.fileName) cfg.name = opts.fileName;
  if (opts.html2canvasUrl) cfg.h2c = opts.html2canvasUrl;
  const pre = Object.keys(cfg).length ? `<script id="${PDF_CONFIG_ID}">window.__pnPdf=${scriptJson(cfg)};</script>\n` : "";
  const tag = `<script id="${PDF_SCRIPT_ID}">\n${PDF_SCRIPT}\n</script>\n`;
  let out = html;
  if (PDF_SCRIPT_PATTERN.test(out)) out = out.replace(PDF_SCRIPT_PATTERN, () => tag);
  else {
    // 모든 HTML 자료에 넣는다 (필기 도구가 없어도 맨 끝 '필기 저장' 칸)
    const end = out.toLowerCase().lastIndexOf("</body>");
    out = end >= 0 ? out.slice(0, end) + tag + out.slice(end) : out + tag;
  }
  if (pre && !out.includes(`id="${PDF_CONFIG_ID}"`)) {
    const at = out.indexOf(`<script id="${PDF_SCRIPT_ID}">`);
    out = at >= 0 ? out.slice(0, at) + pre + out.slice(at) : pre + out;
  }
  return out;
}

// ── 2) 붙여넣기 글상자 도구 교체 ──────────────────────────────────────────
/** 붙여넣기 도구 스크립트의 표식 */
const TOOL_MARKER = 'const KEY="pnotes:"';
/**
 * 바꿔 끼울 예전 버전들 — 스크립트 본문 `(function(){ … })();` 의 FNV-1a 해시
 *  v1: 처음 자료에 들어 있던 버전 / v2: 2026-11-27 안내 문서(손잡이·작은 설정 창) 버전
 *  v3: 2026-11-28 안내 문서(긴 글 접기·펼치기) 버전 / v4: 2026-11-28 문제별 글상자 버전
 *  v5: 2026-11-28 위치별(지문·문제) 글상자 버전
 */
const OLD_TOOL_HASHES = [0x1350815c, 0xede57128, 0xfe242bb1, 0xfc5047f4, 0xde8b8899, 0x9c120ebc];

export function fnv1a(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** 예전 붙여넣기 도구가 들어 있으면 새 버전으로 바꾼 HTML, 아니면 그대로 */
export function upgradePasteNoteTool(html: string): string {
  const marker = html.indexOf(TOOL_MARKER);
  if (marker < 0) return html;
  const start = html.lastIndexOf("(function(){", marker);
  const endTag = html.indexOf("})();", marker);
  if (start < 0 || endTag < 0) return html;
  const end = endTag + "})();".length;
  if (!OLD_TOOL_HASHES.includes(fnv1a(html.slice(start, end).replace(/\r\n/g, "\n")))) return html;
  return html.slice(0, start) + PASTE_NOTE_TOOL + html.slice(end);
}

// ─────────────────────────────────────────────────────────────────────────
// 새 도구 (HTML 안의 <script> 에 그대로 들어가는 코드 — 백틱·${ 를 쓰지 말 것)
//  - 글상자를 누르면 손잡이 2개: 오른쪽 아래 ⤡ = 크기, 오른쪽 가운데 ↔ = 줄 길이(폭)
//  - 설정 창은 작게, 글상자와 겹치지 않는 자리(아래 → 위 → 오른쪽 → 왼쪽 → 화면 구석)에
//  - 옮기거나 크기를 바꾸는 동안에는 설정 창을 잠시 숨김, 글상자를 한 번 더 누르면 창 닫힘
//  - 붙여 넣은 글의 앞뒤 빈 줄·공백 정리
//  - 사이트(blob 주소)에서도 다시 열면 붙여 넣은 글이 남아 있도록 제목 기준으로 저장
//  - 긴 글(3줄 이상 또는 60자 넘음)은 접혀서 첫 줄만: ▸ 누르면 펼침, ▾ 누르면 다시 접힘
//  - 펼친 긴 글은 연한 크림색 메모 카드로 (밑의 문제 글씨가 비쳐 겹치지 않게)
//  - 문제 이동형 자료: 지문 위 글상자는 세트 공유, 문제 쪽 글상자는 그 문제에서만 (문제별 필기 스크립트 알림)
export const PASTE_NOTE_TOOL = String.raw`(function(){
"use strict";
/* pnote v7 — 붙여넣기 글상자 (AllMyExam START 플레이어가 예전 버전을 이 코드로 바꿔 실행) */
const bar=document.getElementById("pbar"), main=document.querySelector("main");
if(!bar||!main) return;
const FONTS=[["'Nanum Pen Script',cursive","펜글씨",1.25],["'Gaegu',cursive","개구",1],["'Gamja Flower',cursive","감자꽃",1],["'Hi Melody',cursive","멜로디",1.1],["'Nanum Brush Script',cursive","붓글씨",1.25],["'Caveat','Nanum Pen Script',cursive","Caveat",1.15]];
const SIZES=[[12,"가장 작게"],[15,"아주 작게"],[18,"작게"],[24,"보통"],[32,"크게"],[44,"아주 크게"]];
const WEIGHTS=[[1,"보통"],[2,"굵게"],[3,"아주 굵게"]];
const COLS=[["#111111","검정"],["#1565C0","파랑"],["#D32F2F","빨강"],["#2E7D32","초록"],["#F9A825","노랑"]];
const MIN_S=10, MAX_S=120, MIN_W=40;
/* 이만큼 길면 접어서 첫 줄만 보여 줌 */
const FOLD_LINES=3, FOLD_CHARS=60;
/* 사이트 미리보기(blob 주소)는 열 때마다 주소가 바뀌므로 제목으로만 저장 */
const KEY="pnotes:"+(/^(blob|about|data):$/.test(location.protocol)?"":location.pathname.split("/").pop())+":"+document.title;
let style={f:0,s:24,w:1,c:"#D32F2F"}, notes=[], selId=null, editId=null, popOpen=false, last=null;
/* 문제가 여러 개인 자료: 지문 위 글상자는 세트(sg) 공유, 문제 쪽 글상자는 그 문제(pg)에서만.
   예전 글상자처럼 pg 가 없으면 모든 문제에서 보임 */
let pg=window.__pnPage?String(window.__pnPage()||""):"";
let sg=window.__pnSet?String(window.__pnSet()||""):pg;
const onPage=n=>!("pg" in n)||n.pg===pg||n.pg===sg;
const keyAt=(x,y)=>window.__pnKeyAt?String(window.__pnKeyAt(x,y)||""):pg;
const here=()=>notes.filter(onPage);

/* ---- 추가 스타일 (기존 pnote-css 뒤에 덮어씀) ---- */
const css=document.createElement("style"); css.id="pnote-css2";
css.textContent=[
".pnote{box-sizing:border-box}",
".pnote .pnfold{display:inline-block;margin-left:6px;padding:0 7px;border-radius:9px;background:rgb(26 115 232/.1);color:#1a73e8;font:600 12px/19px system-ui,-apple-system,'Malgun Gothic',sans-serif;-webkit-text-stroke:0;vertical-align:middle;white-space:nowrap;cursor:pointer}",
".pnote.fold{display:flex;align-items:center;white-space:nowrap;background:rgb(255 255 255/.85);box-shadow:0 0 0 1px rgb(0 0 0/.08)}",
/* 펼친 긴 글: 밑의 글씨가 비치지 않는 크림색 메모 카드 */
".pnote.open{background:#fffbeb;box-shadow:0 0 0 1px #e8d79c,0 6px 18px rgb(0 0 0/.14);padding:6px 10px 8px;border-radius:10px}",
".pnote.fold .pnt{overflow:hidden;text-overflow:ellipsis;min-width:0}",
".pnote.fold .pnfold{flex:none}",
".pnote.edit .pnfold{display:none}",
".pnframe{position:absolute;z-index:7;pointer-events:none}",
".pnframe[hidden]{display:none}",
".pnh{position:absolute;pointer-events:auto;touch-action:none;box-sizing:border-box;background:#fff;border:2px solid #1a73e8;box-shadow:0 1px 4px rgb(0 0 0/.3)}",
".pnh::after{content:'';position:absolute;inset:-9px}",
".pnh-w{right:-14px;top:50%;width:11px;height:28px;margin-top:-14px;border-radius:6px;cursor:ew-resize}",
".pnh-s{right:-16px;bottom:-16px;width:20px;height:20px;border-radius:50%;cursor:nwse-resize}",
".pnh-s::before{content:'';position:absolute;right:4px;bottom:4px;width:6px;height:6px;border-right:2px solid #1a73e8;border-bottom:2px solid #1a73e8}",
"body.pendraw .pnframe{display:none}",
".ppop.npop{width:264px;padding:10px 12px;gap:5px;border-radius:14px}",
".ppop.npop .pph{display:flex;justify-content:space-between;font-size:.72rem;font-weight:600;color:#aeb3bd}",
".ppop.npop .ppr{gap:3px}",
".ppop.npop .ppb{width:38px;height:30px;border-radius:8px}",
".ppop.npop .nfont{flex:1 1 30%;width:auto;min-width:0;padding:0 2px;height:32px;font-size:17px;color:#e9ebef}",
".ppop.npop .nsz{width:36px}",
".ppop.npop .nw,.ppop.npop .ncol{width:25px}",
".ppop.npop .nw b{font-size:15px;color:#e9ebef}",
".ppop.npop .ppb .sw{width:17px;height:17px}",
".ppop.npop .nsep{width:1px;align-self:stretch;margin:4px 3px;background:rgb(255 255 255/.16)}",
".ppop.npop .nrow2{display:flex;gap:5px;margin-top:3px}",
".ppop.npop .nrow2 .ppbtn{flex:1;padding:6px 4px;font-size:.78rem}",
".ppop.npop .pphint{font-size:.7rem;line-height:1.4}",
".ppop.npop .nlinks{display:flex;justify-content:center;gap:14px}",
".ppop.npop .nclear{background:none;padding:2px;font-size:.72rem;font-weight:500;color:#aeb3bd;text-decoration:underline}",
"@media print{.pnframe{display:none!important}}"
].join("\n");
document.body.append(css);

/* ---- 저장/불러오기 ---- */
function save(){ hookAll(); try{ localStorage.setItem(KEY,JSON.stringify({style,notes})); }catch(e){} }
try{ const d=JSON.parse(localStorage.getItem(KEY)||"null"); if(d){ notes=d.notes||[]; Object.assign(style,d.style||{}); } }catch(e){}

/* ---- 좌표: 본문(main) 왼쪽 기준이라 창 크기가 바뀌어도 따라감 ---- */
const mLeft=()=>main.getBoundingClientRect().left+window.scrollX;
const mRight=()=>main.getBoundingClientRect().right+window.scrollX;
const pageRight=()=>Math.max(document.documentElement.scrollWidth,window.innerWidth+window.scrollX)-6;
const elOf=id=>document.querySelector('.pnote[data-id="'+id+'"]');
const noteOf=id=>notes.find(n=>n.id===id);
const clamp=(v,a,b)=>Math.min(Math.max(v,a),Math.max(a,b));
/* 붙여 넣은 글 다듬기: 앞뒤 빈 줄·공백 제거, 빈 줄 여러 개는 하나로 */
const tidy=t=>String(t||"").replace(/\r\n?/g,"\n").replace(/[ \t ]+\n/g,"\n").replace(/\n{3,}/g,"\n\n").trim();

/* ---- 글상자도 펜 선처럼 바로 옆 글줄을 따라감: 정답·해설을 열고 닫아도 같은 글 옆에 (펜 저장 코드의 __pnAnchor 사용) ---- */
const at=new Map();
function hook(n){
  const A=window.__pnAnchor, el=A&&A.pick(mLeft()+n.x+4,n.y+8);
  if(!el){ at.delete(n.id); delete n.a; return; }
  const y=A.rect(el).y; at.set(n.id,{el,y,ny:n.y}); n.a={...A.save(el),y};
}
function hookAll(){ if(window.__pnAnchor) notes.forEach(n=>{ const h=at.get(n.id); if(!h||h.ny!==n.y) hook(n); else if(n.a) n.a.y=h.y; }); }
function follow(){
  const A=window.__pnAnchor; if(!A) return;
  notes.forEach(n=>{
    if(drag&&drag.n===n) return;
    let h=at.get(n.id);
    if(!h||!h.el.isConnected){
      const el=n.a&&A.find(n.a); if(!el){ hook(n); return; }
      h={el,y:n.a.y,ny:n.y}; at.set(n.id,h);
    }
    if(h.ny!==n.y){ hook(n); return; }
    const q=A.rect(h.el), box=elOf(n.id), gone=!A.shown(h.el,q);
    if(box) box.style.display=onPage(n)&&!gone?"":"none";
    if(gone||q.y===h.y) return;
    n.y+=q.y-h.y; h.y=q.y; h.ny=n.y; paint(n,box);
  });
  syncFrame();
}
document.addEventListener("pn:layout",follow);

/* ---- 선택한 글상자의 손잡이: 오른쪽 가운데 = 줄 길이, 오른쪽 아래 = 크기 ---- */
const frame=document.createElement("div"); frame.className="pnframe"; frame.hidden=true;
frame.innerHTML='<span class="pnh pnh-w" data-h="w" title="좌우로 끌어서 줄 길이 조절"></span><span class="pnh pnh-s" data-h="s" title="끌어서 크기 조절"></span>';
document.body.append(frame);
function syncFrame(){
  const el=selId&&!editId&&elOf(selId);
  if(!el){ frame.hidden=true; return; }
  const h=el.offsetHeight, fh=Math.max(h,52);
  frame.hidden=false;
  frame.style.left=(parseFloat(el.style.left)||0)+"px";
  frame.style.top=((parseFloat(el.style.top)||0)-(fh-h)/2)+"px";
  frame.style.width=el.offsetWidth+"px"; frame.style.height=fh+"px";
}
const ro=window.ResizeObserver?new ResizeObserver(()=>{ syncFrame(); if(popOpen) place(); }):null;

/* ---- 접기·펼치기: 긴 글은 첫 줄 + ▸ 버튼, 펼치면 끝에 ▾ 접기 ---- */
const foldable=n=>n.t.split("\n").length>=FOLD_LINES || n.t.length>FOLD_CHARS;
const folded=n=>!!n.fold && editId!==n.id && foldable(n);
function render(n,el){
  el=el||elOf(n.id); if(!el||editId===n.id) return;
  el.textContent="";
  const f=folded(n); el.classList.toggle("fold",f); el.classList.toggle("open",!f&&foldable(n));
  const chip=document.createElement("span"); chip.className="pnfold";
  if(f){
    const L=n.t.split("\n"), rest=L.length-1;
    const s=document.createElement("span"); s.className="pnt"; s.textContent=L[0];
    chip.textContent="▸ "+(rest>0?"+"+rest+"줄":"더보기"); chip.title="펼치기";
    el.append(s,chip);
  } else {
    el.append(document.createTextNode(n.t));
    if(foldable(n)){ chip.textContent="▾ 접기"; chip.title="접기"; el.append(chip); }
  }
}
function setFold(n,v){ n.fold=v; render(n); paint(n); save(); refreshPop(); }

function paint(n,el){
  el=el||elOf(n.id); if(!el) return;
  const F=FONTS[n.f]||FONTS[0], left=mLeft()+n.x, px=Math.round(n.s*F[2]);
  el.style.left=left+"px"; el.style.top=n.y+"px";
  el.style.fontFamily=F[0]; el.style.fontSize=px+"px"; el.style.color=n.c;
  el.style.fontWeight=n.w>1?"700":"400";
  el.style.webkitTextStroke=n.w>2?"0.7px "+n.c:"0";
  const maxW=Math.max(160,mRight()-left-4);
  if(n.wd){ el.style.width=n.wd+"px"; el.style.maxWidth="none"; }
  else { el.style.width=""; el.style.maxWidth=(folded(n)?Math.min(maxW,px*16):maxW)+"px"; }
  if(n.id===selId) syncFrame();
}
function build(n){
  const el=document.createElement("div"); el.className="pnote"; el.dataset.id=n.id;
  document.body.append(el); render(n,el); paint(n,el); el.style.display=onPage(n)?"":"none"; return el;
}
function relayout(){ notes.forEach(n=>paint(n)); syncFrame(); if(popOpen) place(); }
notes.forEach(build);
function applyPage(){
  notes.forEach(n=>{ const el=elOf(n.id); if(el) el.style.display=onPage(n)?"":"none"; });
  const s=selId&&noteOf(selId); if(s&&!onPage(s)){ select(null); closePop(); }
}
document.addEventListener("pn:page",e=>{ if(editId) endEdit(); pg=String(e.detail||""); sg=window.__pnSet?String(window.__pnSet()||""):pg; applyPage(); });
window.addEventListener("resize",relayout);
if(window.visualViewport) window.visualViewport.addEventListener("resize",relayout);
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(()=>{ syncFrame(); if(popOpen) place(); });

/* 붙여 넣은 뒤 바로 옮기고 크기를 바꿀 수 있게 그리기·지우개 모드를 끔 (툴바의 '선택') */
function stopDrawing(){
  if(!document.body.classList.contains("pendraw")) return;
  const b=bar.querySelector('[data-tool="none"]'); if(b) b.click();
}
function add(text,px,py,edit){
  text=tidy(text);
  stopDrawing();
  const n={id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),t:text,x:px-mLeft(),y:py,f:style.f,s:style.s,w:style.w,c:style.c,pg:keyAt(px,py)};
  if(text) n.fold=foldable(n);
  notes.push(n); build(n); select(n.id);
  if(edit||!text) startEdit(n.id); else save();
  return n;
}
function remove(id){
  const el=elOf(id); if(el) el.remove();
  notes=notes.filter(n=>n.id!==id);
  if(selId===id) selId=null; if(editId===id) editId=null;
  syncFrame(); save();
  if(!selId) closePop(); else refreshPop();
}
function select(id){
  if(editId&&editId!==id) endEdit();
  document.querySelectorAll(".pnote.sel").forEach(e=>e.classList.remove("sel"));
  selId=id; const el=id&&elOf(id); if(el) el.classList.add("sel");
  if(id){ const n=noteOf(id); if(n) style={f:n.f,s:n.s,w:n.w,c:n.c}; }
  if(ro){ ro.disconnect(); if(el) ro.observe(el); }
  syncFrame(); refreshPop();
}
function startEdit(id){
  const el=elOf(id), n=noteOf(id); if(!el||!n) return; editId=id;
  el.classList.remove("fold","open"); el.textContent=n.t; paint(n,el);
  el.classList.add("edit"); el.contentEditable="true"; el.focus();
  const r=document.createRange(); r.selectNodeContents(el); r.collapse(false); const s=getSelection(); s.removeAllRanges(); s.addRange(r);
  syncFrame();
}
function endEdit(){
  const id=editId; if(!id) return; editId=null;
  const el=elOf(id), n=noteOf(id); if(!el||!n) return;
  el.contentEditable="false"; el.classList.remove("edit");
  n.t=el.innerText.replace(/\n$/,"");
  if(!n.t.trim()){ remove(id); return; }
  if(n.fold===undefined) n.fold=foldable(n);
  render(n,el); paint(n,el); save(); syncFrame();
}

/* ---- 툴바 버튼 (형광펜 다음 칸) ---- */
const btn=document.createElement("button");
btn.className="pt"; btn.type="button"; btn.title="복사한 글 붙여넣기 (PC는 화면에서 Ctrl+V)"; btn.setAttribute("aria-label","복사한 글 붙여넣기");
btn.innerHTML='<svg viewBox="0 0 24 24"><path d="M5 6V4h14v2"/><path d="M12 4v16"/><path d="M9 20h6"/></svg>';
const hlBtn=bar.querySelector('[data-tool="hl"]'); (hlBtn||bar.firstChild).after(btn);
const pop=document.createElement("div"); pop.className="ppop npop"; pop.hidden=true; document.body.append(pop);
btn.addEventListener("click",e=>{ e.stopPropagation(); pasteBtn(); });

/* ---- 설정 창: 글상자(+손잡이)와 겹치지 않는 자리 — 아래 → 위 → 오른쪽 → 왼쪽 → 화면 구석 ---- */
function place(){
  const el=selId&&elOf(selId); if(!el||pop.hidden) return;
  const r=el.getBoundingClientRect(), pw=pop.offsetWidth, ph=pop.offsetHeight, W=innerWidth, H=innerHeight, m=8, g=24;
  const L=r.left-g, T=r.top-g, R=r.right+g, B=r.bottom+g;
  const cands=[[r.left,B],[r.left,T-ph],[R,r.top],[L-pw,r.top],[W-pw-m,H-ph-m],[m,H-ph-m],[W-pw-m,m],[m,m]];
  let best=null, cost=Infinity;
  cands.forEach((c,i)=>{
    const x=clamp(c[0],m,W-pw-m), y=clamp(c[1],m,H-ph-m);
    const ox=Math.max(0,Math.min(x+pw,R)-Math.max(x,L)), oy=Math.max(0,Math.min(y+ph,B)-Math.max(y,T));
    const k=ox*oy*100+i;
    if(k<cost){ cost=k; best=[x,y]; }
  });
  pop.style.left=best[0]+"px"; pop.style.top=best[1]+"px";
}
function openPop(){ popOpen=true; pop.hidden=false; refreshPop(); }
function closePop(){ popOpen=false; pop.hidden=true; }
window.addEventListener("scroll",()=>{ if(popOpen) place(); },{passive:true});
function refreshPop(){
  if(!popOpen) return;
  const cur=selId&&noteOf(selId), long=here().filter(foldable), allFolded=long.length>0&&long.every(x=>x.fold);
  pop.innerHTML=
    '<div class="pph">글씨체</div><div class="ppr">'+FONTS.map((F,i)=>'<button class="ppb nfont '+(style.f===i?"on":"")+'" type="button" data-nf="'+i+'" style="font-family:'+F[0].replace(/"/g,"")+'" title="'+F[1]+'">'+(i===5?"Abc":"가나다")+'</button>').join("")+'</div>'+
    '<div class="pph"><span>크기</span><span>'+style.s+'</span></div><div class="ppr">'+SIZES.map(([s,nm])=>'<button class="ppb nsz '+(style.s===s?"on":"")+'" type="button" data-ns="'+s+'" title="'+nm+'" aria-label="'+nm+'"><b style="font-size:'+(9+s/3)+'px;color:#e9ebef">가</b></button>').join("")+'</div>'+
    '<div class="pph">두께 · 색상</div><div class="ppr">'+WEIGHTS.map(([w,nm])=>'<button class="ppb nw '+(style.w===w?"on":"")+'" type="button" data-nw="'+w+'" title="'+nm+'" aria-label="'+nm+'"><b style="font-weight:'+(w>1?700:400)+';-webkit-text-stroke:'+(w>2?".8px #e9ebef":"0")+'">가</b></button>').join("")+'<span class="nsep"></span>'+COLS.map(([c,nm])=>'<button class="ppb ncol '+(style.c===c?"on":"")+'" type="button" data-nc="'+c+'" title="'+nm+'" aria-label="'+nm+'"><span class="sw" style="background:'+c+'"></span></button>').join("")+'</div>'+
    '<div class="nrow2"><button class="ppbtn" type="button" data-na="edit">✏️ 고치기</button>'+(cur&&foldable(cur)?'<button class="ppbtn" type="button" data-na="fold">'+(cur.fold?"▸ 펼치기":"▾ 접기")+'</button>':'')+'<button class="ppbtn" type="button" data-na="del">🗑 삭제</button></div>'+
    '<p class="pphint">⤡ 모서리: 크기 · ↔ 옆: 줄 길이<br>끌어서 옮기기 · 두 번 누르면 글 고치기</p>'+
    '<div class="nlinks">'+(long.length?'<button class="ppbtn nclear" type="button" data-na="foldall">'+(allFolded?"모두 펼치기":"긴 글 모두 접기")+'</button>':'')+'<button class="ppbtn nclear" type="button" data-na="clear">모두 지우기</button></div>';
  place();
}
pop.addEventListener("click",e=>{
  e.stopPropagation();
  const b=e.target.closest("button"); if(!b) return;
  const d=b.dataset, n=selId&&noteOf(selId);
  if(d.nf!==undefined) style.f=+d.nf;
  else if(d.ns){ if(n&&n.wd) n.wd=Math.max(MIN_W,Math.round(n.wd*(+d.ns)/n.s)); style.s=+d.ns; }
  else if(d.nw) style.w=+d.nw;
  else if(d.nc) style.c=d.nc;
  else if(d.na==="edit"){ const id=selId; closePop(); if(id) startEdit(id); return; }
  else if(d.na==="fold"){ if(n) setFold(n,!n.fold); return; }
  else if(d.na==="foldall"){ const long=here().filter(foldable), v=!(long.length&&long.every(x=>x.fold)); long.forEach(x=>{ x.fold=v; render(x); paint(x); }); save(); refreshPop(); return; }
  else if(d.na==="del"){ if(selId) remove(selId); closePop(); return; }
  else if(d.na==="clear"){ const hs=notes.filter(x=>x.pg===pg); if(hs.length && confirm(sg!==pg?"이 문제에 붙여 넣은 글을 지울까요? (지문 위 글상자는 그대로 둡니다)":"이 화면에 붙여 넣은 글을 모두 지울까요?")){ hs.forEach(x=>{ const el=elOf(x.id); if(el) el.remove(); }); notes=notes.filter(x=>!hs.includes(x)); selId=editId=null; syncFrame(); save(); } closePop(); return; }
  else return;
  if(n){ Object.assign(n,{f:style.f,s:style.s,w:style.w,c:style.c}); paint(n); }
  save(); refreshPop();
});
document.addEventListener("pointerdown",e=>{ if(e.target.closest(".npop,.pnote,.pnframe")) return; if(popOpen) closePop(); if(selId&&!editId) select(null); },true);

/* ---- 붙여넣을 위치: 마지막으로 누른 곳, 없으면 화면 가운데 ---- */
function spot(){
  const vx=window.scrollX, vy=window.scrollY, ml=mLeft();
  if(last && last.y>vy+40 && last.y<vy+innerHeight-40) return last;
  return {x:Math.max(ml+20,vx+innerWidth*0.15),y:vy+innerHeight*0.35};
}
async function pasteBtn(){
  closePop(); const p=spot(); let t="";
  try{ t=await navigator.clipboard.readText(); }catch(e){}
  add(t,p.x,p.y,!tidy(t));
}

document.addEventListener("pointerdown",e=>{ if(!e.target.closest("#pbar,.fab,.npop,.pnframe")) last={x:e.pageX,y:e.pageY}; },true);

/* ---- Ctrl+V: 어디서든 복사한 글을 글상자로 ----
   (Safari·미리보기 창 등은 입력칸이 아니면 붙여넣기 신호를 안 보내므로, 숨은 입력칸으로 받는다) */
const catcher=document.createElement("textarea");
catcher.setAttribute("aria-hidden","true"); catcher.tabIndex=-1;
catcher.style.cssText="position:fixed;left:0;top:0;width:2px;height:2px;opacity:0;pointer-events:none;border:0;padding:0;resize:none;z-index:-1";
document.body.append(catcher);
let catchT=0;
function fromCatcher(t){
  clearTimeout(catchT); catcher.value=""; catcher.blur();
  if(tidy(t)){ const p=spot(); add(t,p.x,p.y,false); }
}
document.addEventListener("keydown",e=>{
  if(!(e.ctrlKey||e.metaKey) || e.altKey || e.key.toLowerCase()!=="v") return;
  const a=document.activeElement;
  if(editId || (a&&a!==catcher&&a.closest&&a.closest("input,textarea,select,[contenteditable='true']"))) return;
  catcher.value=""; catcher.focus({preventScroll:true});
  /* 붙여넣기 신호가 안 와도 입력칸에 들어온 글로 처리 */
  catchT=setTimeout(()=>{ if(catcher.value) fromCatcher(catcher.value); else catcher.blur(); },400);
},true);
catcher.addEventListener("input",()=>{ clearTimeout(catchT); catchT=setTimeout(()=>{ if(catcher.value) fromCatcher(catcher.value); },30); });
document.addEventListener("paste",e=>{
  const t=(e.clipboardData||window.clipboardData).getData("text");
  if(e.target===catcher){ e.preventDefault(); fromCatcher(t); return; }
  const ed=e.target.closest&&e.target.closest(".pnote.edit");
  if(ed){ e.preventDefault(); document.execCommand("insertText",false,tidy(t)); return; }
  if(e.target.closest&&e.target.closest("input,textarea,[contenteditable='true']")) return;
  if(!tidy(t)) return;
  e.preventDefault(); const p=spot(); add(t,p.x,p.y,false);
});

/* ---- 끌어서 옮기기 · 손잡이로 크기/줄 길이 · 누르면 선택(한 번 더 누르면 창 닫기) · 두 번 누르면 고치기 ---- */
let drag=null, lastTap={id:null,t:0};
document.addEventListener("pointerdown",e=>{
  const h=e.target.closest&&e.target.closest(".pnh");
  if(h){
    const n=selId&&noteOf(selId), el=n&&elOf(n.id); if(!n||!el) return;
    e.preventDefault(); e.stopPropagation();
    drag={kind:h.dataset.h,n,el,sx:e.pageX,sy:e.pageY,w0:el.offsetWidth,h0:el.offsetHeight,s0:n.s,wd0:n.wd||el.offsetWidth,hadWd:!!n.wd,moved:false,id:e.pointerId};
    try{ h.setPointerCapture(e.pointerId); }catch(_){}
    return;
  }
  const el=e.target.closest(".pnote"); if(!el||el.classList.contains("edit")) return;
  e.preventDefault(); e.stopPropagation();
  const n=noteOf(el.dataset.id); drag={kind:"m",n,el,sx:e.pageX,sy:e.pageY,x0:n.x,y0:n.y,moved:false,id:e.pointerId,chip:!!e.target.closest(".pnfold")};
  try{ el.setPointerCapture(e.pointerId); }catch(_){}
},true);
document.addEventListener("pointermove",e=>{
  if(!drag||e.pointerId!==drag.id) return;
  const dx=e.pageX-drag.sx, dy=e.pageY-drag.sy;
  if(!drag.moved){
    if(Math.hypot(dx,dy)<(drag.kind==="m"?5:2)) return;
    drag.moved=true; drag.el.classList.add("drag"); pop.style.visibility="hidden";
  }
  const n=drag.n;
  if(drag.kind==="m"){ n.x=drag.x0+dx; n.y=drag.y0+dy; }
  else if(drag.kind==="w"){ n.wd=Math.round(clamp(drag.w0+dx,MIN_W,pageRight()-(mLeft()+n.x))); }
  else {
    /* 오른쪽 아래로 끌면 커지고, 왼쪽 위로 끌면 작아짐 */
    const k=1+(dx*drag.w0+dy*drag.h0)/(drag.w0*drag.w0+drag.h0*drag.h0);
    n.s=Math.round(clamp(drag.s0*k,MIN_S,MAX_S)); style.s=n.s;
    if(drag.hadWd) n.wd=Math.max(MIN_W,Math.round(drag.wd0*n.s/drag.s0));
  }
  paint(n,drag.el);
  e.preventDefault();
},{passive:false});
function dragEnd(e){
  if(!drag||e.pointerId!==drag.id) return;
  const {n,el,moved,kind,chip}=drag; drag=null; el.classList.remove("drag"); pop.style.visibility="";
  if(kind!=="m"){ if(moved) save(); syncFrame(); refreshPop(); return; }
  if(moved){ n.pg=keyAt(mLeft()+n.x+4,n.y+4); select(n.id); save(); return; }
  if(chip){ lastTap={id:null,t:0}; setFold(n,!folded(n)); return; }
  const now=Date.now(), dbl=lastTap.id===n.id && now-lastTap.t<400;
  lastTap={id:n.id,t:now};
  if(dbl){ closePop(); startEdit(n.id); }
  else if(selId===n.id && popOpen) closePop();
  else { select(n.id); openPop(); }
}
document.addEventListener("pointerup",dragEnd); document.addEventListener("pointercancel",dragEnd);
document.addEventListener("click",e=>{ if(e.target.closest(".pnote,.pnframe")) e.stopPropagation(); },true);

document.addEventListener("focusout",e=>{ if(e.target.classList&&e.target.classList.contains("pnote")) setTimeout(()=>{ if(editId===e.target.dataset.id && document.activeElement!==e.target) endEdit(); },0); });
document.addEventListener("keydown",e=>{
  if(editId){ if(e.key==="Escape"){ e.preventDefault(); endEdit(); } e.stopPropagation(); return; }
  if(selId && (e.key==="Delete"||e.key==="Backspace") && !e.target.closest("input,textarea")){ e.preventDefault(); remove(selId); }
  else if(e.key==="Escape" && selId){ select(null); closePop(); }
},true);

/* PDF 저장 직전: 선택·편집 표시 지우기 */
const sv=document.getElementById("savepdf");
if(sv) sv.addEventListener("click",()=>{ endEdit(); select(null); closePop(); },true);
})();`;
