import { toast } from "sonner";
import { ArrowDown, ArrowUp, Download, FileCode2, FileText, Play, X } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { loadHtmlForPlayer, readFileAsDataUrl } from "../utils/interactiveHtml";

export interface PendingFile {
  file: File;
  kind: "html" | "pdf";
  title: string;
}

const formatSize = (bytes: number) =>
  bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(2)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

const saveBlob = (blob: Blob, name: string) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
};

interface PendingFileListProps {
  files: PendingFile[];
  onChange: (next: PendingFile[]) => void;
  disabled?: boolean;
  /** HTML 미리 실행 (없으면 버튼 숨김) */
  onPreview?: (material: any) => void;
  /** 파일 종류별 경고 문구 (예: 저장소 없음) */
  warnFor?: (f: PendingFile) => string | null;
}

/**
 * 업로드 전에 고른 파일 목록 — 제목 고치기, 순서 바꾸기, 미리 실행, 내려받기, 빼기.
 * 목록 순서대로 올라가므로 사이트에 보이는 순서도 이 순서다.
 */
export function PendingFileList({ files, onChange, disabled, onPreview, warnFor }: PendingFileListProps) {
  if (files.length === 0) return null;

  const update = (i: number, patch: Partial<PendingFile>) => onChange(files.map((p, j) => (j === i ? { ...p, ...patch } : p)));
  const move = (i: number, dir: -1 | 1) => {
    const to = i + dir;
    if (to < 0 || to >= files.length) return;
    const next = [...files];
    [next[i], next[to]] = [next[to], next[i]];
    onChange(next);
  };

  const download = async (f: PendingFile) => {
    try {
      if (f.kind === "html") {
        // 사이트에서 실행될 때와 같은 최신 공통 도구 적용본
        saveBlob(await loadHtmlForPlayer(await readFileAsDataUrl(f.file), f.file.name), f.file.name);
      } else {
        saveBlob(f.file, f.file.name);
      }
    } catch (err: any) {
      console.error(err);
      toast.error("내려받지 못했습니다", { description: err?.message || String(err) });
    }
  };

  const preview = async (f: PendingFile) => {
    if (!onPreview) return;
    try {
      const fileData = await readFileAsDataUrl(f.file);
      onPreview({ title: f.title || f.file.name, uploadData: { fileName: f.file.name, fileType: "text/html", fileData } });
    } catch {
      toast.error("파일을 읽지 못했습니다.");
    }
  };

  return (
    <div className="space-y-2">
      <p className="text-xs text-gray-500">위에서부터 이 순서대로 올라가며, 사이트에도 이 순서로 보입니다.</p>
      {files.map((f, i) => {
        const warn = warnFor?.(f);
        return (
          <div key={`${f.file.name}-${f.file.size}-${f.file.lastModified}`} className="flex items-center gap-1.5 rounded border p-2">
            <span className="w-4 shrink-0 text-right text-[11px] text-gray-400">{i + 1}</span>
            {f.kind === "html"
              ? <FileCode2 className="w-4 h-4 shrink-0 text-purple-600" />
              : <FileText className="w-4 h-4 shrink-0 text-red-600" />}
            <Input
              value={f.title}
              onChange={(e) => update(i, { title: e.target.value })}
              className="h-8 text-sm min-w-0"
              placeholder="자료 제목"
              aria-label={`${f.file.name} 제목`}
              title={f.file.name}
              disabled={disabled}
            />
            <span className="hidden sm:block shrink-0 text-xs text-gray-500">{f.kind.toUpperCase()} · {formatSize(f.file.size)}</span>
            {warn && <span className="shrink-0 text-xs text-amber-700">{warn}</span>}
            <div className="flex shrink-0 items-center">
              <Button variant="ghost" size="sm" className="h-8 px-1.5" onClick={() => move(i, -1)} disabled={disabled || i === 0} title="위로 이동" aria-label={`${f.title} 위로 이동`}>
                <ArrowUp className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 px-1.5" onClick={() => move(i, 1)} disabled={disabled || i === files.length - 1} title="아래로 이동" aria-label={`${f.title} 아래로 이동`}>
                <ArrowDown className="w-4 h-4" />
              </Button>
              {onPreview && f.kind === "html" && (
                <Button variant="ghost" size="sm" className="h-8 px-1.5" onClick={() => preview(f)} title="미리 실행" aria-label={`${f.title} 미리 실행`}>
                  <Play className="w-4 h-4 text-cyan-600" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                className="h-8 px-1.5"
                onClick={() => download(f)}
                title={f.kind === "html" ? "HTML 내려받기 (필기 저장·모바일 화면 등 최신 기능 포함)" : "PDF 내려받기"}
                aria-label={`${f.title} 내려받기`}
              >
                <Download className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 px-1.5" onClick={() => onChange(files.filter((_, j) => j !== i))} disabled={disabled} title="빼기" aria-label={`${f.title} 빼기`}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
