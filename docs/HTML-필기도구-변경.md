# HTML 자료 필기 도구 변경 안내

펜 툴바와 오른쪽 학습 도구 탭의 크기, 펜 모드의 두 손가락 스크롤, 붙여넣기 글상자(툴바의 **T** 버튼), 문제별 필기, 한 페이지 자료의 펜 필기 저장, Part 탭(문제 번호 칸 정리), 자료 맨 끝(마지막 페이지의 마지막 글 뒤)의 필기 저장 칸, 변형 문제 보기 상자 고정, 모바일 화면(메뉴 한 줄 · 두 손가락 확대 · 제목 한 줄 · 세로 글씨 없애기), CMS HTML 다운로드를 고치거나 더했습니다.
**사이트(START)와 CMS HTML 다운로드에는 자동으로 적용**됩니다. 저장소의 원본 파일은 그대로 두고, 열거나 다운로드할 때 최신 공통 도구를 넣습니다.
아래 내용은 **파일 자체를 고칠 때** 쓰세요. 새 자료를 만들 때나, 사이트 밖에서 파일을 열 때도 똑같이 동작하게 하려면 필요합니다.

> **예전 안내대로 이미 고친 파일이 있다면:** 1단계(크기)와 2단계(붙여넣기 글상자) 코드를 이 문서의 새 코드로 다시 바꾸고, 3~7단계 중 그 파일에 해당하는데 아직 없는 것을 추가해 주세요. 기존 PDF 코드(`pnpdf v1`~`pnpdf v4`)는 7단계의 `pnpdf v5`로 교체해야 자료 맨 끝의 필기 저장 칸이 적용됩니다. 3단계 스크립트(`id="pentool-scroll"`)도 새 코드로 바꾸면 펜 모드에서 두 손가락 확대와 스크롤이 구분됩니다.

## 무엇이 바뀌었나

| 부분 | 바뀐 점 |
|---|---|
| 펜 툴바 | 버튼 36px → 30px, 아이콘 19px → 16px. 기존 개선판(32px)에서도 2px 더 줄여 모든 자료에 같은 크기 적용 |
| 펜 툴 바 화살표 | **한 번 클릭하면 선택(필기 끄기), 두 번 연속 클릭하면 툴 바 닫기**. 기존 X도 계속 즉시 닫기로 동작하며, 마우스를 올리면 두 동작을 안내함 |
| 오른쪽 학습 도구 탭 | 펜·해설·분석·단어·마무리 탭을 44px → 40px, 아이콘 17px → 15px, 글자 11px → 10px, 탭 간격 8px → 6px로 통일. 시험마다 다른 크기도 실행 시 같은 공통 스타일로 교체 |
| 그리기·형광펜·지우개 설정 창 | 폭 272px → 236px. 글자·버튼을 붙여넣기 설정 창과 같은 크기로 맞춤 |
| 펜 모드 두 손가락 스크롤 | 예전에는 휴대폰에서 거의 움직이지 않았음(부드러운 스크롤 설정과 충돌). 이제 손가락을 그대로 따라가고, 손을 떼면 살짝 미끄러짐. 두 손가락으로 움직이는 동안에는 선이 그어지지 않음. 손가락 사이를 벌리거나 오므리면(확대) 그동안은 스크롤하지 않음 |
| 붙여넣기 – 긴 글 접기 | 3줄 이상이거나 60자가 넘는 글은 **접혀서 첫 줄만** 보임. **▸ +N줄**을 누르면 펼쳐지고, **▾ 접기**를 누르면 다시 접힘. 접힘 상태는 저장됨. **펼치면 연한 크림색 메모 카드**로 보여서 밑의 문제 글씨와 겹치지 않음 |
| 붙여넣기 – 설정 창 | 버튼: 고치기 · 접기/펼치기 · 삭제. 아래에 **긴 글 모두 접기/모두 펼치기 · 모두 지우기** |
| 붙여넣기 – 크기 | 가장 작게 · 아주 작게 · 작게 · 보통 · 크게 · 아주 크게 (6단계) |
| 붙여넣기 – 손잡이 | 글상자를 누르면 손잡이 2개: 모서리 **⤡** = 크기, 오른쪽 **↔** = 줄 길이(폭) |
| 붙여넣기 – 설정 창 자리 | 글상자를 가리지 않는 자리(아래 → 위 → 오른쪽 → 왼쪽 → 화면 구석)에 뜸. 끌거나 크기를 바꾸는 동안에는 잠시 숨겨지고, 글상자를 한 번 더 누르면 닫힘 |
| 붙여넣기 후 | 그리기 모드를 자동으로 꺼서 바로 옮기거나 크기를 바꿀 수 있음. 붙여 넣은 글의 앞뒤 빈 줄은 자동 정리 |
| 저장 | 사이트에서 다시 열어도 붙여 넣은 글(접힘 상태 포함)이 남아 있음 |
| 필기 저장 (문제 이동형 자료) | **쓴 위치로 나눠 저장**: 지문 영역에 쓴 것(밑줄·동그라미·지문 위 글상자)은 **세트 공유**(예: 149–151 세 문제 모두에서 보임), 문제·선택지 쪽에 쓴 것은 **문제별**. Part 5처럼 문제마다 문장이 다른 곳은 전부 문제별. 다른 문제에 갔다 와도, 다시 열어도 그대로 |
| 필기 지우기 (문제 이동형 자료) | 지우개 설정 창의 **이 문제 필기 지우기**는 그 문제의 문제 쪽 필기만 지움. 세트 지문이면 **지문 필기 지우기 (149–151 공통)** 버튼이 따로 있음. 글상자의 **이 문제 글상자 지우기**도 그 문제 것만 |
| 펜 필기 저장 (한 페이지 자료) | 펜으로 쓴 것이 저장되어 닫았다가 다시 열어도 남음. **모바일 위치 보정**: 문서 좌표(pageX/Y)로 저장하고, 각 선이 시작된 문단·제목·표 칸의 위치를 함께 기억해 다시 열거나 문단이 움직여도 같은 자리에 맞춤. 기존 필기는 현재 위치에서 새 방식으로 이어서 저장 |
| 문제 번호 칸 (Part 가 여럿인 자료) | 위쪽에 번호가 60개 넘게 한꺼번에 보이던 것을 **Part 5 · 9/16 · Part 6 · 0/16 · Part 7 · 0/28** 탭 한 줄 + 고른 Part 의 번호만 보이게. 탭을 누르면 그 Part 의 안 푼 첫 문제로 이동, 이전/다음으로 Part 가 바뀌면 탭도 따라감. 다 푼 Part 탭은 초록색 |
| 자료 맨 끝의 필기 저장 (모든 HTML 자료) | **맨 마지막 페이지의 마지막 글 바로 뒤에 점선 칸 + 둥근 💾 필기 저장 버튼** 하나와 "펜·붙여넣기로 쓴 필기를 포함해 PDF로 저장합니다" 안내문(PC·모바일 같음). 필기 도구가 없는 자료에도 넣음. 마무리 패널 안이나 화면 오른쪽 아래에는 두지 않음. **문제 이동형은 마지막 문제에서만** 보이고, 한 페이지 자료는 항상 보임. 화학처럼 자료에 '필기 저장' 칸(`#savepdf`)이 이미 있으면 새로 만들지 않고 그 칸을 쓰며, 그 칸이 중간에 있으면 마지막 글 뒤로 옮김. 누르면 펜 선·붙여 넣은 글을 포함해 PDF 로 저장. 파일 이름은 **올린 HTML 파일 이름**(예: `TOEIC_Test05_P5-7_101-185.html` → `TOEIC_Test05_P5-7_101-185.pdf`, 끝의 ` (1)` 같은 번호는 뺌). 문제 이동형은 **필기한 문제만** 문제마다 한 쪽씩(지문에만 쓴 세트는 그 세트 첫 문제 쪽), 한 페이지 자료는 본문 전체를 A4 비율로 나눠 저장. 자료 안의 '필기 포함 PDF로 저장' 버튼은 그 기능을 그대로 쓰고 이름만 바꿈 |
| 모바일 – 위쪽 메뉴 한 줄 | 화학 틀의 위쪽 메뉴(PDF 저장·인쇄 · 모든 정답·해설 열기 · 단원 링크)가 좁은 화면에서 두 줄로 꺾이던 것을 **한 줄**로. 넘치면 옆으로 밀어서 보고, 더 있는 쪽 가장자리에 옅은 그림자. PC 화면은 그대로 |
| 모바일 – 두 손가락 확대 | 휴대폰·태블릿에서는 START 를 눌러도 전체화면으로 바꾸지 않음(안드로이드 크롬 등은 전체화면 동안 확대를 막음) → 모든 HTML 자료를 두 손가락으로 벌려 확대할 수 있음. 펜(그리기) 모드에서도 벌리면 확대(안드로이드 크롬 등 · iPhone Safari 는 펜을 끄고 확대). PC 는 지금처럼 전체화면 |
| 모바일 – 화면 최적화 (모든 HTML) | 폭 760px 이하에서만: **맨 처음 제목을 한 줄로**(글자 크기 자동으로 줄임, 원래의 55%·15px 아래로는 안 줄임) · **표·좁은 칸의 한글이 한 글자씩 세로로 쌓이지 않게** 단어 단위 줄바꿈(그래서 넓어진 표는 표 안에서 옆으로 밀기) · 위쪽 버튼 줄이 두 줄 이상이면 **한 줄 + 옆으로 밀기**(문제 번호 칸·보기 칸은 그대로) · 페이지가 옆으로 흔들리지 않게 · 그림은 화면 폭에 맞춤 · 입력칸 글자 16px 이상(iPhone 에서 입력칸 누를 때 확대 안 됨) · viewport 가 없는 자료는 넣어 줌 · **'※ 번호·보기 누르면 해설' 같은 사용 안내 줄 숨김**(※ 로 시작하고 '누르면' 이 든 안내만) · **오른쪽 학습 도구(위젯)는 본문이 잘 보이도록 반투명, 누르면 원래 색**(본문을 누르면 다시 반투명, 켜 둔 펜 등은 원래 색 유지). PC 화면은 그대로 |
| 오른쪽 위젯의 PDF 탭 | 오른쪽 학습 도구(`.fab`)에 PDF·필기 저장 탭이 남아 있으면 지움 — 필기 저장은 자료 맨 끝 칸 하나뿐 |
| 변형 문제 보기 상자 | 인쇄용 `.ws .bank`와 페이지 풀이용 `.wsp .wsbank`를 모두 `position: sticky`로 바꿔 보기가 있는 문제 세트를 푸는 동안 메뉴 아래에 계속 표시. 고1뿐 아니라 같은 변형 문제 형식의 모든 HTML에 적용되며, 인쇄할 때는 원래 위치로 출력 |
| 모의고사 시험지 (사이트에서 START) | 한국학교 '모의고사' 탭의 HTML 시험지(펜 도구가 없는 인쇄용 시험지)를 열면 오른쪽 아래에 **🔑 SGR · ✏️ 펜 · 🖨️ PDF** 위젯 3개 — **✏️ 펜**(보조자료 펜과 같은 툴바·필기 저장·두 손가락 스크롤/확대) · **🖨️ PDF**(📄 순수 시험지 = 정답·해설 빼고 / 📝 시험지 + 정답·해설 → 인쇄, 인쇄 창에서 'PDF로 저장'). PC 는 그 자리에서 인쇄, 휴대폰·태블릿은 시험지만 담은 새 창에서 인쇄. 저장된 파일은 바꾸지 않음(사이트 코드 `src/components/utils/examTools.ts`). 위젯 탭·메뉴에 `data-keep` 이 있으면 7단계 코드가 지우지 않음 |
| 모의고사 SGR · Teachers | 시험지 위젯 맨 위 **🔑 SGR** 탭 → **👩‍🏫 Teachers** → 비밀번호를 넣은 사람만 보기(①~⑤)를 눌러 정답(초록)·오답(빨강)과 **정답·오답 모두의 해설**을 바로 봄. 정답이 여러 개인 문제는 보기를 여러 개 고를 수 있고, 고른 정답은 초록·고른 오답은 빨강으로 표시. 서술형은 '정답 보기' 버튼. 정답은 시험지 뒤 정답표(`.key` 자체가 표인 경우 포함, 번호·정답·해설 3열 표 및 번호 줄·정답 줄 표, `.op`·`.opts` 선택지)에서 읽음. 한 번 넣으면 그 기기에서 유지되고 메뉴의 'Teachers 끄기'로 잠금. 비밀번호는 `examTools.ts` 의 `SGR_PASSWORD` (페이지에는 해시값만 들어감). 인쇄에는 표시가 나오지 않음 |
| 모의고사 텍스트 형광펜 | 펜 툴 바의 **그리기 아래에 항상** 텍스트 형광펜 버튼이 있음(학생·Teachers 모두 · 예전에는 Teachers 전용). 여러 문단을 드래그해 노랑·파랑·빨강으로 칠하고, 칠한 곳을 클릭하면 해제하며, 모두 지우기도 가능. 선택한 글과 색상은 저장되어 다시 열어도 유지. |
| 펜 기본 선 두께 | 펜을 처음 켜면 선 두께가 **가장 가는 것**(`PWID` 첫 값, 보통 2)으로 바로 그려짐. 예전 기본값은 '보통'(4). 굵기는 그리기 설정 창에서 바꿀 수 있음 |
| 인쇄·PDF 모양 | 인쇄·PDF 는 항상 PC 모양(머리글 가로 3칸·문제 2단). A4 인쇄 폭이 약 700px 이라 휴대폰용 `@media (max-width:…)` 규칙이 인쇄 때도 켜지던 것을, START·CMS 다운로드 때 `<style>` 안의 그 규칙을 `@media screen and (max-width:…)` 로 바꿔 화면에서만 쓰이게 함. 휴대폰 화면은 그대로 |
| CMS HTML 다운로드 | 일반 자료 다운로드, HTML 자료 관리, 콘텐츠 관리에서 다운로드하는 HTML에도 START와 같은 최신 공통 도구를 모두 적용. 저장소 원본은 바꾸지 않고 다운로드용 Blob을 만들어 저장 |
| 닫기 버튼 (문제 이동형 자료) | 사이트 플레이어의 **닫기**는 **마지막 문제에서만** 보임. 문제 이동이 없는 자료는 지금처럼 항상 보임 |

> 팁: 접히면 첫 줄이 제목처럼 보입니다. 해설을 붙여 넣을 때는 첫 줄에 "3번 해설"처럼 짧은 제목이 오게 하면 깔끔합니다.

## CMS에서 최신 HTML 다운로드

일반 자료 다운로드, **HTML 자료 관리**, **콘텐츠 관리**에서 HTML을 다운로드하면 저장소 원본이 아니라 `loadHtmlForPlayer`로 만든 최신 적용본을 저장합니다. 따라서 위의 크기 통일, 붙여넣기, 필기 저장 칸 및 기타 현재 공통 개선 사항이 다운로드한 파일에도 모두 포함됩니다. PDF·Word·이미지 등 HTML이 아닌 파일은 기존처럼 원본 그대로 다운로드합니다.

## 파일 고치는 방법

### 1단계 — 펜 툴바·오른쪽 학습 도구 탭·설정 창 작게 (펜 툴바가 있는 모든 파일)

`</head>` 바로 앞에 아래 코드를 그대로 붙여 넣습니다.

```html
<style id="pentool-compact">
#pbar.pbar2{gap:1px;padding:3px;border-radius:10px}
#pbar.pbar2 .pt{width:30px;height:30px;border-radius:7px}
#pbar.pbar2 .pt svg{width:16px;height:16px}
#pbar.pbar2 .pt.opt::after{right:2px;bottom:2px;border-width:2px}
#pbar.pbar2 .psep{margin:2px 3px}
#pbar.pbar2 .pdot{width:14px;height:14px}
.fab{gap:6px}
.fab .tab{box-sizing:border-box;width:40px;height:40px;border-radius:10px;font-size:10px;line-height:1.15}
.fab .tab .ic{font-size:15px;line-height:1.05}
/* 그리기·형광펜·지우개 설정 창 (붙여넣기 글상자 설정 창과 같은 크기) */
.ppop:not(.npop){box-sizing:border-box;width:236px;padding:10px 12px;gap:5px;border-radius:14px;font-size:.78rem}
.ppop:not(.npop) .pph{font-size:.72rem;font-weight:600;color:#aeb3bd}
.ppop:not(.npop) .ppr{gap:3px}
.ppop:not(.npop) .ppb{width:36px;height:30px;border-radius:8px}
.ppop:not(.npop) .ppb svg{width:18px;height:18px}
.ppop:not(.npop) .ppb .sw{width:17px;height:17px}
.ppop:not(.npop) .ppb i{width:20px}
.ppop:not(.npop) .pphint{font-size:.7rem;line-height:1.4}
.ppop:not(.npop) .ppbtn{padding:6px 8px;font-size:.78rem}
</style>
```

### 2단계 — 붙여넣기 글상자 교체 (붙여넣기 버튼이 이미 있는 파일)

1. 파일에서 `const KEY="pnotes:"` 를 검색합니다.
2. 그 줄이 들어 있는 `<script>` 안에서 **`(function(){` 부터 맨 끝 `})();` 까지** 전부 지웁니다.
   (`<script>` 와 `</script>` 태그는 남겨 둡니다.)
3. 그 자리에 아래 코드를 그대로 붙여 넣습니다.

`<style id="pnote-css">` 와 펜 툴바 코드는 **바꾸지 않아도 됩니다.**

```js
(function(){
"use strict";
/* pnote v6 — 붙여넣기 글상자 (AllMyExam START 플레이어가 예전 버전을 이 코드로 바꿔 실행) */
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
function save(){ try{ localStorage.setItem(KEY,JSON.stringify({style,notes})); }catch(e){} }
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
})();
```

### 3단계 — 펜 모드 두 손가락 스크롤 (펜 툴바가 있는 모든 파일)

**(1)** `</head>` 바로 앞(1단계 스타일 다음)에 아래 코드를 그대로 붙여 넣습니다.

```html
<script id="pentool-scroll">
(function(){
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
})();
</script>
```

**(2)** 펜 코드에서 아래 두 곳을 찾아 바꿉니다. 파일마다 한 번씩만 나옵니다.

1. 찾기

   ```js
   if(lastY!==null) window.scrollBy(0,lastY-a); lastY=a;
   ```

   바꾸기

   ```js
   if(lastY!==null) __pnScroll(lastY-a); lastY=a;
   ```

2. 찾기

   ```js
   if(Object.keys(touches).length<2) lastY=null;
   ```

   바꾸기

   ```js
   if(Object.keys(touches).length<2){ if(lastY!==null) __pnFling(); lastY=null; }
   ```

### 4단계 — 위치별 필기 저장 · 마지막 문제에서만 닫기 (문제 이동형 자료만)

문제 번호 칩과 **이전/다음** 버튼으로 문제를 넘기는 자료(TOEIC·독해형 틀)에만 넣습니다. 파일 안에 `const QS = [`, `let Q =`, `function go(`, `let strokes=[]` 가 모두 있으면 이 틀입니다.

`</body>` 바로 앞(다른 스크립트들 뒤)에 아래 코드를 그대로 붙여 넣습니다.

```html
<script id="pentool-pages">
(function(){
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
})();
</script>
```

### 5단계 — 펜 필기 저장 (문제 이동이 없는 한 페이지 자료만)

화학·독해처럼 문제 번호 칩·이전/다음 버튼이 **없는** 자료에 넣습니다. 4단계를 넣은 파일에는 넣지 않습니다(4단계가 대신 저장합니다).

1. 파일에서 아래 줄을 찾습니다. (펜 코드 안에 한 번만 나옵니다)

```js
let strokes=[], curS=null, dpr=1, undoS=[], redoS=[], erasing=false, erased=false;
```

2. 그 줄 **바로 다음 줄**에 아래 코드를 그대로 붙여 넣습니다. (새 `<script>`를 만들지 말고, 같은 스크립트 안에 넣어야 합니다)

```js
/* pnsave v2 — 문서 좌표 + 본문 기준 위치 보정: 모바일에서 다시 열어도 같은 자리 */
const PNSAVE_KEY="pnpen:"+(/^(blob|about|data):$/.test(location.protocol)?"":location.pathname.split("/").pop())+":"+document.title;
try{ const d=JSON.parse(localStorage.getItem(PNSAVE_KEY)||"null"); if(Array.isArray(d)) strokes=d.filter(s=>s&&Array.isArray(s.pts)&&s.pts.length); }catch(e){}
const PN_BLOCKS="main p,main li,main h1,main h2,main h3,main h4,main td,main th,main .question,main .q";
function pnRect(el){ const r=el.getBoundingClientRect(); return {x:r.left+window.scrollX,y:r.top+window.scrollY,w:r.width,h:r.height}; }
function pnRef(){ return pnRect(document.querySelector("main")||document.body); }
function pnAnchorAt(cx,cy){
  const els=document.elementsFromPoint?document.elementsFromPoint(cx,cy):[document.elementFromPoint(cx,cy)], list=[...document.querySelectorAll(PN_BLOCKS)];
  for(const el of els){
    if(!el||el.id==="ink"||el.closest("#pbar,.fab,.ppop")) continue;
    const b=el.closest(PN_BLOCKS), i=b?list.indexOf(b):-1;
    if(i>=0) return {i,...pnRect(b)};
  }
  return null;
}
document.addEventListener("pointerdown",e=>{ if(curS&&!curS.a) curS.a=pnAnchorAt(e.clientX,e.clientY); });
function pnSync(){
  const r=pnRef(); if(!r.w||!r.h) return false;
  const blocks=[...document.querySelectorAll(PN_BLOCKS)];
  let changed=false;
  strokes.forEach(s=>{
    const a=s.a, b=a&&blocks[a.i];
    if(b&&a.w&&a.h){
      const q=pnRect(b);
      if(q.x!==a.x||q.y!==a.y||q.w!==a.w||q.h!==a.h){
        const kx=q.w/a.w, ky=q.h/a.h;
        s.pts=s.pts.map(p=>[q.x+(p[0]-a.x)*kx,q.y+(p[1]-a.y)*ky,p[2]]);
        s.a=q; changed=true;
      }
      s.r=r; s.box=null; return;
    }
    const o=s.r;
    if(!o||!o.w||!o.h){ s.r=r; return; }
    if(o.x===r.x&&o.y===r.y&&o.w===r.w&&o.h===r.h) return;
    const kx=r.w/o.w, ky=r.h/o.h;
    s.pts=s.pts.map(p=>[r.x+(p[0]-o.x)*kx,r.y+(p[1]-o.y)*ky,p[2]]);
    s.r=r; s.box=null; changed=true;
  });
  return changed;
}
function pnReposition(){ try{ pnSync(); draw(); }catch(e){} }
let pnposT=0;
function pnRepositionSoon(){ clearTimeout(pnposT); pnposT=setTimeout(pnReposition,80); }
window.addEventListener("load",pnReposition);
window.addEventListener("resize",pnRepositionSoon);
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(pnReposition);
setTimeout(pnReposition,0);
let pnsaveT=0;
function pnsaveNow(){
  clearTimeout(pnsaveT);
  try{
    pnSync();
    if(strokes.length) localStorage.setItem(PNSAVE_KEY,JSON.stringify(strokes.map(s=>({c:s.c,w:s.w,m:s.m,r:s.r,a:s.a,pts:s.pts.map(p=>[Math.round(p[0]*10)/10,Math.round(p[1]*10)/10,Math.round((p[2]==null?0.5:p[2])*100)/100])}))));
    else localStorage.removeItem(PNSAVE_KEY);
  }catch(e){}
}
function pnsaveSoon(){ clearTimeout(pnsaveT); pnsaveT=setTimeout(pnsaveNow,300); }
document.addEventListener("pointerup",()=>setTimeout(pnsaveSoon,0),true);
document.addEventListener("click",e=>{ if(e.target.closest&&e.target.closest("#pbar")) setTimeout(pnsaveSoon,0); },true);
document.addEventListener("keydown",()=>setTimeout(pnsaveSoon,0),true);
window.addEventListener("pagehide",pnsaveNow);
document.addEventListener("visibilitychange",()=>{ if(document.visibilityState==="hidden") pnsaveNow(); });
```

### 6단계 — 문제 번호 칸을 Part 탭으로 (Part 가 둘 이상인 문제 이동형 자료만)

TOEIC처럼 문제 번호 칸 앞에 **P5 · P6 · P7** 같은 Part 표시가 두 개 이상 있는 자료에 넣습니다. (Part 가 하나뿐인 자료에는 넣지 않습니다)

`</body>` 바로 앞(4단계 스크립트 다음)에 아래 코드를 그대로 붙여 넣습니다.

```html
<script id="pentool-parts">
(function(){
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
})();
</script>
```

### 7단계 — 자료 맨 끝의 필기 저장 칸 (모든 HTML 파일)

모든 HTML 파일에 넣습니다(필기 도구가 없어도). **맨 마지막 페이지의 마지막 글 바로 뒤**(body 안에서 화면에 보이고 떠 있지 않은 마지막 요소 뒤)에 **'필기 저장' 칸**(`#pnpdf-end`, 점선 칸 + 둥근 **💾 필기 저장** 버튼 + 안내문)을 만듭니다(PC·모바일 같음). 마무리 패널 안에는 넣지 않습니다. 화학처럼 자료 안에 '필기 포함 PDF로 저장'(`id="savepdf"`, 칸은 `#savebox`) 버튼이 이미 있으면 새로 만들지 않고 그 칸을 쓰며, 그 칸 뒤에 다른 글이 있으면 마지막 글 뒤로 옮깁니다. 스크립트가 나중에 글을 덧붙여도 칸이 늘 맨 끝에 오도록 계속 확인합니다. 문제 이동형 자료는 **마지막 문제에서만** 칸이 보이고, 다른 문제에서는 칸을 DOM에서 제거합니다. 한 페이지 자료는 항상 보입니다. 버튼을 누르면 편집 중인 글상자까지 저장한 뒤, 그동안 작성한 펜 선과 붙여 넣은 글을 포함한 PDF를 만듭니다(마무리 패널이 열려 있으면 잠시 닫았다가 다시 엶).

`</body>` 바로 앞(다른 스크립트들 맨 뒤)에 아래 코드를 그대로 붙여 넣습니다.

```html
<script id="pentool-pdf">
(function(){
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
})();
</script>
```

- 저장 이름: 사이트에서 열면 **올린 HTML 파일 이름**, 파일을 직접 열면 **그 파일 이름**(.html → .pdf).
- 화면을 그림으로 바꾸는 도구(html2canvas)는 사이트에서는 사이트에 올려 둔 것을 쓰고, 파일을 직접 열었을 때는 인터넷(cdnjs)에서 불러옵니다. 화학 자료처럼 파일 안에 이미 들어 있으면 그것을 씁니다.

### 8단계 — 변형 문제 보기 상자를 문제 세트 동안 화면에 고정

`class="ws"`가 있는 내신 변형 문제의 인쇄용 보기(`.bank`)와 페이지 풀이용 보기(`.wsbank`)를 화면 위 메뉴 아래에 고정합니다. 문제와 선택지를 스크롤하는 동안에도 해당 세트의 보기가 사라지지 않으므로, 보기를 다시 찾아 위로 올라갈 필요가 없습니다. 페이지 풀이에서는 `display: contents`도 함께 적용해 보기가 A 섹션 안에서만 고정되고 끝나지 않도록 합니다. `</head>` 바로 앞에 다음 코드를 넣습니다.

```html
<style id="variant-bank-sticky">
.wsp .wsAsec{display:contents}
.ws .bank,.wsp .wsbank{position:sticky;top:calc(var(--barh,52px) + 4px);z-index:6;background:var(--surface,var(--bg,#fff));box-shadow:0 4px 10px -6px rgb(0 0 0/.25)}
@media print{.ws .bank,.wsp .wsbank{position:static;box-shadow:none}}
</style>
```

### 9단계 — 모바일 화면: 위쪽 메뉴 한 줄 · 펜 모드 두 손가락 확대

위쪽 메뉴 줄(`class="bar-in"`, 화학 틀)이나 펜(`id="ink"`)이 있는 파일에 넣습니다. `</head>` 바로 앞에 다음 코드를 넣습니다.

```html
<style id="mobile-view">
/* 펜 모드에서도 두 손가락으로 벌리면 확대 (한 손가락은 그대로 필기 · 지원하지 않는 브라우저는 예전처럼) */
body.pendraw #ink{touch-action:pinch-zoom}
/* 위쪽 메뉴: 좁은 화면에서 두 줄로 꺾이지 않고 한 줄 — 넘치면 옆으로 밀어서 봄 (더 있는 쪽 가장자리에 옅은 그림자) */
@media (max-width:760px){
.bar>.bar-in{flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;scrollbar-width:none;gap:6px;padding:7px 12px;background:linear-gradient(to right,#fff 40%,rgb(255 255 255/0)) left center/22px 100% no-repeat local,linear-gradient(to left,#fff 40%,rgb(255 255 255/0)) right center/22px 100% no-repeat local,radial-gradient(farthest-side at 0 50%,rgb(23 63 95/.25),rgb(23 63 95/0)) left center/12px 100% no-repeat scroll,radial-gradient(farthest-side at 100% 50%,rgb(23 63 95/.25),rgb(23 63 95/0)) right center/12px 100% no-repeat scroll}
.bar>.bar-in::-webkit-scrollbar{display:none}
.bar>.bar-in>*{flex:0 0 auto;white-space:nowrap}
.bar>.bar-in>button{font-size:13px;padding:5px 9px}
.bar>.bar-in>a{font-size:13px}
.bar>.bar-in>.hint{display:none}
}
</style>
```

- 펜이 꺼져 있을 때는 브라우저의 두 손가락 확대가 원래대로 됩니다. 사이트에서는 휴대폰·태블릿이면 START 때 전체화면으로 바꾸지 않아서(전체화면 동안에는 브라우저가 확대를 막음) 확대가 됩니다.
- `touch-action:pinch-zoom` 을 모르는 브라우저(iPhone Safari 등)는 이 줄을 무시하고 예전처럼 펜 모드에서 확대가 안 됩니다. 펜을 끄면 확대됩니다.

### 10단계 — 모바일 최적화: 제목 한 줄 · 세로 글씨 없애기 · 버튼 줄 한 줄 (모든 HTML 파일)

`</head>` 바로 앞에 스타일을, `</body>` 바로 앞에 스크립트를 붙여 넣습니다. `<meta name="viewport" content="width=device-width,initial-scale=1">` 가 없는 파일은 그것도 `<head>` 안에 넣습니다. 폭 760px 이하에서만 동작하고 PC 화면은 바뀌지 않습니다.

```html
<style id="mobile-fit">
@media (max-width:760px){
html{-webkit-text-size-adjust:100%;text-size-adjust:100%}
body{overflow-x:clip;word-break:keep-all;overflow-wrap:break-word}
td,th{word-break:keep-all!important;overflow-wrap:break-word!important}
img,video{max-width:100%;height:auto}
input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]),textarea,select{font-size:max(16px,1em)}
table.mfit-tbl{display:block;max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}
.mfit-row{min-width:0;flex-wrap:nowrap!important;overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;scrollbar-width:none}
.mfit-row::-webkit-scrollbar{display:none}
.mfit-row>*{flex:0 0 auto!important;white-space:nowrap}
.mfit-row>.hint,.bar>.hint{display:none}
h1.mfit-h1{white-space:normal}
/* '※ … 누르면 …' 사용 안내 줄은 휴대폰에서 숨김 */
.mfit-hide{display:none!important}
/* 오른쪽 학습 도구: 본문을 가리지 않게 반투명, 누르면(또는 켜진 도구는) 원래 색 */
.fab>.tab{opacity:.45;transition:opacity .2s}
.fab.mfit-on>.tab,.fab>.tab[aria-pressed=true],.fab>.tab.on,.fab>.tab:focus-visible{opacity:1}
}
</style>
```

```html
<script id="mobile-fit-js">
(function(){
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
})();
</script>
```

### 11단계 — 펜 기본 선 두께를 가장 가는 것으로 (펜 툴바가 있는 모든 파일)

펜 코드의 처음 값 `pw` 를 `PWID` 목록의 가장 작은 두께로 바꿉니다. 예:

```js
// 바꾸기 전
let penOn=false, pc="#D32F2F", pw=4, pmode="pen", …
// 바꾼 뒤 (PWID=[[2,"가늘게"],[4,"보통"],[8,"굵게"]] 이면 2)
let penOn=false, pc="#D32F2F", pw=2, pmode="pen", …
```

### (선택) 붙여넣기 버튼이 없는 파일에 새로 넣기

펜 툴바(`id="pbar"`)와 본문 `<main>` 이 있는 파일이면 됩니다. `</body>` 바로 앞에 아래 두 가지를 순서대로 넣습니다.

1. 기본 스타일

```html
<style id="pnote-css">
.pnote{position:absolute;z-index:6;white-space:pre-wrap;word-break:keep-all;overflow-wrap:anywhere;line-height:1.25;padding:2px 5px;border-radius:6px;cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none;min-width:24px}
.pnote.sel{outline:2px dashed #1a73e8;outline-offset:2px}
.pnote.edit{outline:2px solid #1a73e8;outline-offset:2px;background:rgb(255 255 255/.88);cursor:text;-webkit-user-select:text;user-select:text;touch-action:auto}
.pnote.edit:empty::before{content:"여기에 붙여넣기 (길게 누르기 · Ctrl+V)";color:#9aa0aa;font:14px/1.4 system-ui,sans-serif}
.pnote.drag{cursor:grabbing;opacity:.85}
body.pendraw .pnote{pointer-events:none}
.npop{position:fixed!important;right:auto!important;bottom:auto!important;z-index:40;max-height:calc(100vh - 24px);overflow:auto}
.ppop .nfont{width:auto;min-width:76px;padding:0 8px;height:38px;font-size:19px;color:#e9ebef}
.ppop .nw b{font-size:17px;color:#e9ebef}
.ppop .nrow2{display:flex;gap:6px}
.ppop .nrow2 .ppbtn{flex:1}
@media print{.pnote{display:none!important}}
</style>
```

2. 2단계 코드를 `<script>` 와 `</script>` 사이에 넣어서 붙여 넣기

## 고친 뒤 확인

- [ ] 펜 툴바 버튼이 모든 자료에서 30px로 같고, 오른쪽 학습 도구 탭도 40px로 일관되게 작아졌다
- [ ] 휴대폰·태블릿에서 펜(그리기) 모드일 때 두 손가락으로 화면이 위아래로 움직이고, 그동안 선이 그어지지 않는다
- [ ] 한 손가락으로는 그대로 필기가 된다
- [ ] 툴바의 **T** 버튼(또는 PC에서 Ctrl+V)으로 붙여 넣으면 글상자가 생기고, 바로 끌어서 옮길 수 있다
- [ ] 긴 글을 붙여 넣으면 첫 줄만 보이고 **▸ +N줄**을 누르면 펼쳐진다. **▾ 접기**를 누르면 다시 접힌다
- [ ] 글상자를 누르면 손잡이 2개(↔, ⤡)와 설정 창이 뜨고, 설정 창이 글상자를 가리지 않는다
- [ ] 크기에 6단계가 있다(맨 앞이 가장 작게)
- [ ] 닫았다가 다시 열어도 붙여 넣은 글과 접힘 상태가 그대로다
- [ ] (문제 이동형) 101번에 쓰고 다음 문제로 가면 101번 필기는 안 보이고, 다시 101번으로 오면 그대로 있다
- [ ] (문제 이동형) 149번 지문에 그은 밑줄은 150·151번에서도 보이고, 149번 선택지 쪽 메모는 149번에서만 보인다
- [ ] (문제 이동형) 지우개 설정 창에 '이 문제 필기 지우기'와 '지문 필기 지우기 (… 공통)'가 따로 있다
- [ ] (문제 이동형) 사이트에서 열면 마지막 문제에서만 **닫기**가 보인다
- [ ] (한 페이지 자료) 펜으로 쓰고 닫았다가 다시 열어도 그대로 있다
- [ ] (Part 가 여럿인 자료) 위쪽에 Part 탭이 있고, 고른 Part 의 번호만 보인다. 탭을 누르면 그 Part 로 이동한다
- [ ] (문제 이동형) 처음·중간 문제에는 **💾 필기 저장** 칸이 없고, 마지막 문제에서 본문 마지막 글 뒤에 나타난다 (마무리 패널 안에는 없음)
- [ ] 오른쪽 위젯에는 별도 PDF 탭이 없어서 탭 위치가 바뀌지 않는다
- [ ] (한 페이지 자료) 본문 마지막 글 뒤에 **💾 필기 저장** 칸이 하나만 있다. 화학처럼 원래 '필기 저장' 칸이 있는 자료는 그 칸 하나만 있고 맨 끝에 있다. 화면 오른쪽 아래에 떠 있는 버튼은 없다
- [ ] (휴대폰) 화학 틀의 위쪽 메뉴가 한 줄이고, 옆으로 밀면 나머지 링크가 보인다
- [ ] (휴대폰) 맨 처음 제목이 한 줄이고, 표의 한글이 한 글자씩 세로로 쌓이지 않으며, 페이지가 옆으로 흔들리지 않는다
- [ ] (휴대폰) '※ … 누르면 …' 안내 줄이 보이지 않고, 오른쪽 학습 도구가 반투명했다가 누르면 원래 색이 된다
- [ ] 오른쪽 위젯에 PDF·필기 저장 탭이 없다
- [ ] (휴대폰) 사이트에서 START 를 눌러도 전체화면이 되지 않고, 두 손가락으로 벌리면 확대된다. 펜 모드에서도 벌리면 확대되고(안드로이드), 나란히 움직이면 스크롤된다
- [ ] (모의고사) Teachers 잠금 상태에서도 그리기 아래에 형광펜이 보인다. 여러 문단을 선택해 칠하고 다시 열어도 유지된다
- [ ] (모바일) 필기 후 닫았다가 다시 열어도 같은 문단에 그대로 있고, 위 문단 높이가 바뀌어도 필기가 자기 문단을 따라간다
- [ ] 펜 툴 바 화살표를 한 번 클릭하면 필기가 꺼지고, 두 번 연속 클릭하면 툴 바가 닫힌다. X도 즉시 닫기로 동작한다
- [ ] 펜을 누르고 바로 그리면 가장 가는 선으로 그려진다 (그리기 설정 창에서 '가늘게'가 선택되어 있다)
- [ ] **필기 저장**을 누르면 '파일 이름.pdf' 로 저장되며 펜 선·붙여 넣은 글이 함께 나온다

- [ ] (변형 문제) 보기가 있는 세트에서 문제와 선택지를 스크롤할 때도 보기 상자가 메뉴 아래에 남아 있다

## 참고

- 사이트는 이미 고친 부분은 다시 바꾸지 않습니다. 고친 파일을 올려도 겹치지 않습니다.
  - 1단계: 파일에 `id="pentool-compact"` 가 이미 있어도 새 공통 크기 스타일로 교체함
  - 2단계: 붙여넣기 코드가 이 문서의 새 버전(코드 안에 `pnote v6`)이면 건너뜀
  - 3단계: 파일에 `id="pentool-scroll"` 스크립트가 이미 있으면 그 스크립트만 새 코드로 교체함
  - 4단계: 파일에 `pnpage v2` 가 있으면 건너뜀 (`pnpage v1` 이 있으면 새 버전으로 바꿔 실행)
  - 5단계: 파일에 `pnsave v2` 가 있으면 건터뜀 (`pnsave v1` 은 문서 좌표·문단 위치 보정 v2로 교체)
  - 6단계: 파일에 `pnparts v1` 이 있거나 Part 가 하나뿐이면 건너뜀
  - 7단계: 파일에 기존 PDF 스크립트(`pnpdf v1`~`pnpdf v4`)가 있으면 `pnpdf v5`로 교체하고, 저장 이름은 올린 파일 이름으로 알려 줌. 필기 도구가 없는 파일에도 넣음
  - 8단계: `class="ws"`인 변형 문제에만 적용하며, 기존 `id="variant-bank-sticky"` 스타일은 최신 고정 규칙으로 교체함
  - 9단계: 메뉴 줄(`bar-in`)이나 펜(`#ink`)이 있는 파일에만 넣으며, 기존 `id="mobile-view"` 스타일은 최신 코드로 교체함
  - 11단계: `PWID` 목록과 `pc=…, pw=…` 처음 값이 있는 파일에만 적용
- 이 안내의 코드는 사이트 코드 `src/components/utils/htmlPenTools.ts` 와 같습니다.
