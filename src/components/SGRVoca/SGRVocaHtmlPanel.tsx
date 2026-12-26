import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, Play, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { InteractiveHtmlPlayer } from "../InteractiveHtmlPlayer";
import { MAX_HTML_BYTES, extractHtmlTitle, isHtmlFile } from "../utils/interactiveHtml";
import { addSgrVocaHtml, deleteSgrVocaHtml, loadSgrVocaHtml } from "./htmlMaterials";
import type { SGRSchool } from "../../utils/sgrSchool";

interface Props {
  school: SGRSchool;
  /** 선생님 관리 화면: 업로드 · 삭제 버튼 표시 */
  manage?: boolean;
  /** 자료 수가 바뀌면 알려 줌 (학생 화면에서 빈 화면 판단용) */
  onCount?: (n: number) => void;
}

/** "교재 · Chapter 01 — 제목" 을 나눔. 형식이 다르면 제목 그대로 */
function splitTitle(title: string) {
  const m = /^(.+?) · (Chapter \d+) — (.+)$/.exec(title || "");
  return m ? { book: m[1], chapter: m[2], name: m[3] } : { book: "", chapter: "", name: title };
}

/** SGR Voca HTML 자료 목록 — 누르면 사이트 안 전체화면 플레이어로 실행 */
export function SGRVocaHtmlPanel({ school, manage = false, onCount }: Props) {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [playing, setPlaying] = useState<any | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const onCountRef = useRef(onCount);
  onCountRef.current = onCount;

  const reload = useCallback(async (fresh = false) => {
    try {
      const list = await loadSgrVocaHtml(school, fresh);
      setItems(list);
      onCountRef.current?.(list.length);
    } catch {
      if (manage) toast.error("HTML 자료 목록을 불러오지 못했습니다.");
      onCountRef.current?.(0);
    } finally {
      setLoading(false);
    }
  }, [school, manage]);

  useEffect(() => { reload(); }, [reload]);

  const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (!files.length) return;
    setBusy(true);
    let ok = 0;
    for (const f of files) {
      if (!isHtmlFile({ fileName: f.name, fileType: f.type })) { toast.error(`${f.name}: HTML 파일만 올릴 수 있습니다.`); continue; }
      if (f.size > MAX_HTML_BYTES) { toast.error(`${f.name}: 파일이 너무 큽니다.`); continue; }
      try {
        const title = extractHtmlTitle(await f.text()) || f.name.replace(/\.html?$/i, "");
        await addSgrVocaHtml(f, title, school);
        ok++;
      } catch (err: any) {
        toast.error(`${f.name}: 업로드 실패 — ${err?.message || err}`);
      }
    }
    if (ok) toast.success(`HTML 자료 ${ok}개를 올렸습니다.`);
    await reload(true);
    setBusy(false);
  };

  const handleDelete = async (m: any) => {
    if (!confirm(`"${m.title}" 자료를 삭제할까요? 되돌릴 수 없습니다.`)) return;
    setBusy(true);
    try {
      await deleteSgrVocaHtml(m.id);
      toast.success("삭제했습니다.");
    } catch (err: any) {
      toast.error(`삭제 실패 — ${err?.message || err}`);
    }
    await reload(true);
    setBusy(false);
  };

  if (!manage && !loading && items.length === 0) return null;

  // 모두 같은 교재면 교재 이름은 맨 위 제목으로 한 번만
  const books = new Set(items.map((m) => splitTitle(m.title).book));
  const book = books.size === 1 ? [...books][0] : "";

  return (
    <section aria-label="단어 학습 자료" style={{ fontFamily: '"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif' }}>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />
      <div className="flex items-center justify-between gap-2 flex-wrap mt-2 sm:mt-4 mb-4 sm:mb-6">
        <h2 className="flex items-baseline gap-2.5 text-2xl sm:text-[28px] font-bold tracking-tight text-gray-900">
          {book || "단어 학습"}
          {items.length > 0 && <span className="text-sm font-normal text-gray-500">{book ? `${items.length} Chapters` : `총 ${items.length}개`}</span>}
        </h2>
        {manage && (
          <>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={busy}
              className="flex items-center gap-1.5 px-3 py-2 text-sm rounded-full bg-cyan-700 text-white hover:bg-cyan-800 font-medium disabled:opacity-50"
            >
              {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />} HTML 올리기
            </button>
            <input ref={fileRef} type="file" accept=".html,.htm,text/html" multiple className="hidden" onChange={handleFiles} />
          </>
        )}
      </div>

      {loading ? (
        <p className="text-sm text-gray-400 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> 불러오는 중…</p>
      ) : items.length === 0 ? (
        <p className="text-sm text-gray-500">아직 올린 HTML 자료가 없습니다. ‘HTML 올리기’로 단어 학습 HTML 파일을 추가하세요.</p>
      ) : (
        <ul className="border-t-2 border-gray-900">
          {items.map((m) => {
            const t = splitTitle(m.title);
            return (
            <li key={m.id} className="group flex items-center gap-4 border-b border-gray-200 py-4 sm:py-5 sm:px-2 hover:bg-gray-50 transition-colors">
              {t.chapter && (
                <span className="shrink-0 w-9 sm:w-16 text-2xl sm:text-3xl font-light tracking-tight text-cyan-700 tabular-nums" aria-label={t.chapter}>
                  {t.chapter.replace("Chapter ", "")}
                </span>
              )}
              <span className="min-w-0 flex-1 text-[15px] sm:text-[17px] font-medium tracking-tight text-gray-900 break-words">
                {!book && t.book && <span className="block text-xs font-normal text-gray-500">{t.book}</span>}
                {t.name}
              </span>
              <button
                type="button"
                onClick={() => setPlaying(m)}
                aria-label={`${m.title} START`}
                className="shrink-0 flex items-center justify-center gap-1.5 rounded-full border border-cyan-700 px-4 sm:px-6 py-2 text-xs sm:text-[13px] font-semibold tracking-wide text-cyan-700 group-hover:bg-cyan-700 group-hover:text-white transition-colors"
              >
                <Play className="w-3 h-3 fill-current" aria-hidden="true" /> START
              </button>
              {manage && (
                <button
                  type="button"
                  onClick={() => handleDelete(m)}
                  disabled={busy}
                  title="삭제"
                  aria-label={`${m.title} 삭제`}
                  className="shrink-0 p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-50"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </li>
            );
          })}
        </ul>
      )}

      {playing && <InteractiveHtmlPlayer key={playing.id} material={playing} onClose={() => setPlaying(null)} />}
    </section>
  );
}
