// 인터랙티브 HTML 보조자료 — 판별 · 로딩 · 전체화면 유틸
//
// 보조자료 탭에 올리는 .html 자료는 다운로드/PDF 뷰어가 아니라
// 사이트 안 전체화면 플레이어(InteractiveHtmlPlayer)에서 그대로 실행된다.

import { HTML2CANVAS_PATH, upgradeHtmlTools } from "./htmlPenTools";
import type { ExamToolsMode } from "./examTools";

/** START 버튼만 보여 줄 탭 (원래 탭 이름 기준) */
export const START_ONLY_TAB = "보조자료";
/** HTML(CSS·JS 포함) 자료 전용 탭 — 한국학교·국제학교 공통, 항상 START 로 실행 */
export const INTERACTIVE_TAB = "인터랙티브";
/** 보조자료 탭을 START 전용으로 바꾼 과목 (한국학교) — 넓히려면 여기에 과목을 추가 */
export const START_ONLY_SUBJECTS = ["영어"];
/** CMS 업로드 허용 크기 — 자료 목록이 한 덩어리로 저장되므로 너무 큰 파일은 막는다 */
export const MAX_HTML_BYTES = 4 * 1024 * 1024;

type FileLike = { fileName?: string; fileType?: string; fileData?: string } | null | undefined;

export function isHtmlFile(file: FileLike): boolean {
  if (!file) return false;
  return /^text\/html\b/i.test(file.fileType || "") || /\.html?$/i.test(file.fileName || "");
}

/** 실행 가능한 HTML 파일이 붙은 자료인지 */
export function isInteractiveMaterial(material: any): boolean {
  return !!material?.uploadData?.fileData && isHtmlFile(material.uploadData);
}

/** 모의고사 탭 자료 — START 할 때 시험지 위젯(✏️ 펜 · 🖨️ PDF)을 넣음 */
export const MOCK_EXAM_TYPE = "모의고사";
export function isMockExamMaterial(material: any): boolean {
  return !!material && (material.contentType === MOCK_EXAM_TYPE || material.examTools === true);
}

/**
 * START 할 때 넣을 오른쪽 위젯 — 모의고사 시험지는 exam(SGR · 펜 · PDF), 국제학교 HTML 은 study(펜 · PDF).
 * SGR 자료(단어 카드 앱 등)는 같은 자리에서 화면이 계속 바뀌어 필기가 겹치므로 넣지 않는다.
 */
export function htmlToolsMode(material: any): ExamToolsMode | undefined {
  if (isMockExamMaterial(material)) return "exam";
  if (material?.schoolType === "international" && !/^SGR\b/.test(material.contentType || "")) return "study";
  return undefined;
}

/**
 * PDF 저장 이름(확장자 없이) = 올린 HTML 파일 이름 — 예) "Unit10A_모의고사_Set1_중"
 * 💾 필기 저장과 인쇄 창의 'PDF로 저장'이 같은 이름을 쓴다. 파일 이름이 없으면 자료 제목.
 */
export function materialPdfName(material: any): string {
  const clean = (s: any) => String(s || "").replace(/\.(html?|pdf)$/i, "").replace(/\s*\(\d+\)$/, "").replace(/[\\/:*?"<>|\u0000-\u001f]+/g, " ").replace(/\s+/g, " ").trim();
  return clean(material?.uploadData?.fileName) || clean(material?.title) || "AllMyExam";
}

/** 저장된 fileData(data URL 또는 일반 URL) → 실행용 HTML Blob */
export async function loadHtmlBlob(fileData: string): Promise<Blob> {
  const res = await fetch(fileData);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const raw = await res.blob();
  // 저장 시 MIME 이 비어 있거나 달라도 항상 UTF-8 HTML 로 실행
  return new Blob([raw], { type: "text/html;charset=utf-8" });
}

/**
 * START 플레이어용 HTML — 펜·오른쪽 학습 도구 크기와 붙여넣기 글상자를 공통 개선판으로 적용한다.
 * 저장된 파일은 그대로 두고, 해당 도구가 없으면 원본 그대로 실행한다.
 * fileName: 올린 HTML 파일 이름 — 마무리 패널의 '필기 저장' 버튼이 이 이름(.pdf)으로 저장한다.
 */
export async function loadHtmlForPlayer(fileData: string, fileName?: string, opts: { examTools?: ExamToolsMode } = {}): Promise<Blob> {
  const blob = await loadHtmlBlob(fileData);
  const html = await blob.text();
  const upgraded = upgradeHtmlTools(html, {
    fileName: fileName || undefined,
    html2canvasUrl: new URL(HTML2CANVAS_PATH, window.location.origin).href,
    examTools: opts.examTools,
  });
  return upgraded === html ? blob : new Blob([upgraded], { type: "text/html;charset=utf-8" });
}

/** HTML 문자열에서 <title> 추출 (CMS 제목 자동 채우기용) */
export function extractHtmlTitle(html: string): string {
  const m = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html);
  if (!m) return "";
  const el = document.createElement("textarea");
  el.innerHTML = m[1];
  return el.value.replace(/\s+/g, " ").trim();
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

// ── 전체화면 (Safari 접두사 포함) ─────────────────────────────────
// 버튼 클릭 핸들러 안에서 바로 호출해야 브라우저가 허용한다.

export function getFullscreenElement(): Element | null {
  const d = document as any;
  return document.fullscreenElement ?? d.webkitFullscreenElement ?? null;
}

/**
 * 휴대폰·태블릿(터치가 주 입력)인지.
 * 이런 기기의 브라우저(안드로이드 크롬 등)는 전체화면 동안 두 손가락 확대를 막는다 →
 * 자료를 두 손가락으로 확대할 수 있도록 전체화면을 쓰지 않고 화면 전체를 덮는 창으로만 연다.
 */
export function isTouchPrimary(): boolean {
  try {
    return window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  } catch {
    return false;
  }
}

export function canFullscreen(): boolean {
  if (isTouchPrimary()) return false;
  const el = document.documentElement as any;
  return !!(el.requestFullscreen || el.webkitRequestFullscreen);
}

export function enterFullscreen(): void {
  if (getFullscreenElement() || !canFullscreen()) return;
  const el = document.documentElement as any;
  const request = el.requestFullscreen ?? el.webkitRequestFullscreen;
  try {
    request?.call(el)?.catch?.(() => {});
  } catch {
    /* iPhone Safari 등 미지원 — 화면 전체 오버레이로 대신한다 */
  }
}

export function exitFullscreen(): void {
  if (!getFullscreenElement()) return;
  const d = document as any;
  const exit = d.exitFullscreen ?? d.webkitExitFullscreen;
  try {
    exit?.call(d)?.catch?.(() => {});
  } catch {
    /* noop */
  }
}
