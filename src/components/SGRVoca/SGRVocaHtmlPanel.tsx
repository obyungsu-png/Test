import { useCallback, useEffect, useRef, useState } from "react";
import { FileCode2, Loader2, Play, Trash2, Upload } from "lucide-react";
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

  return (
    <section className="rounded-2xl border border-rose-200 bg-white/90 p-4 sm:p-5 shadow-sm" aria-label="SGR Voca HTML 자료">
      <div className="flex items-center justify-between gap-2 flex-wrap mb-3">
        <h2 className="flex items-center gap-2 text-base sm:text-lg font-bold text-gray-800">
          <FileCode2 className="w-5 h-5 text-rose-600" aria-hidden="true" /> HTML 단어 학습
          <span className="text-xs font-medium text-gray-400">단어 목록 · 연습 · 클릭 시험</span>
        </h2>
        {manage && (
          <>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={busy}
              className="flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg bg-rose-600 text-white hover:bg-rose-700 font-bold disabled:opacity-50"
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
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {items.map((m) => (
            <li key={m.id} className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2.5">
              <span className="min-w-0 flex-1 text-sm font-semibold text-gray-800 break-words">{m.title}</span>
              <button
                type="button"
                onClick={() => setPlaying(m)}
                className="shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold"
              >
                <Play className="w-4 h-4" aria-hidden="true" /> START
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
          ))}
        </ul>
      )}

      {playing && <InteractiveHtmlPlayer key={playing.id} material={playing} onClose={() => setPlaying(null)} />}
    </section>
  );
}
