import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { AlertTriangle, FileCode2, FileText, HardDriveUpload, Upload, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { getSubjectStructure, saveMaterialsStrict } from "../utils/dataManager";
import { KOREAN_SCHOOL_TABS, INTERNATIONAL_SCHOOL_TABS, CERTIFICATION_TABS } from "../constants/defaultContent";
import { MAX_HTML_BYTES, extractHtmlTitle, isHtmlFile } from "../utils/interactiveHtml";
import { HTML_BUCKET, checkHtmlStorage, newHtmlMaterialId, removeHtmlFile, uploadHtmlFile } from "../../utils/htmlMaterialStorage";
import {
  MAX_TEACHER_FILE_BYTES,
  TEACHER_BUCKET,
  checkTeacherStorage,
  isPdfName,
  removeTeacherFiles,
  uploadTeacherFile,
} from "../../utils/teacherFileStorage";

type SchoolType = "korean" | "international" | "certification";
type StorageStatus = "ready" | "missing" | "unknown" | "checking";

interface PickedFile {
  file: File;
  kind: "html" | "pdf";
  title: string;
}

interface LMSFileMaterialUploadProps {
  /** 카드 제목 */
  heading: string;
  /** 카드 설명 */
  hint: string;
  /** 처음 선택될 콘텐츠 타입 (있으면) */
  defaultContentType?: string;
  /** 업로드 후 목록 새로고침 */
  onUploaded: () => void | Promise<void>;
}

const formatSize = (bytes: number) =>
  bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(2)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

const baseName = (name: string) => name.replace(/\.(html?|pdf)$/i, "");

/**
 * CMS > 콘텐츠 관리 > 시험지 작성 · 대용량 업로드
 * 완성된 HTML·PDF 파일을 그대로 자료로 올린다 (여러 개 한번에 가능, 파일 하나 = 자료 하나).
 * 파일은 Supabase 파일 저장소에 따로 저장하고 자료 목록에는 주소만 남긴다.
 * - HTML: html-materials 저장소 → 사이트에서 START 로 전체화면 실행
 * - PDF : teacher-materials 저장소 → 사이트에서 시험보기(PDF 뷰어)·다운로드
 */
export default function LMSFileMaterialUpload({ heading, hint, defaultContentType, onUploaded }: LMSFileMaterialUploadProps) {
  const [schoolType, setSchoolType] = useState<SchoolType>("korean");
  const [subject, setSubject] = useState("");
  const [level, setLevel] = useState("");
  const [category, setCategory] = useState("");
  const [contentType, setContentType] = useState(defaultContentType || "");
  const [password, setPassword] = useState("");
  const [files, setFiles] = useState<PickedFile[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [saving, setSaving] = useState(false);
  const [progress, setProgress] = useState("");
  const [htmlStorage, setHtmlStorage] = useState<StorageStatus>("checking");
  const [pdfStorage, setPdfStorage] = useState<StorageStatus>("checking");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    Promise.all([checkHtmlStorage(), checkTeacherStorage()]).then(([h, p]) => {
      setHtmlStorage(h);
      setPdfStorage(p);
    });
  }, []);

  const hierarchy: Record<string, Record<string, string[]>> = getSubjectStructure(schoolType) as any;
  const levels = hierarchy[subject] || {};
  const categories = levels[level] || [];
  const contentTypes = schoolType === "international" ? INTERNATIONAL_SCHOOL_TABS : schoolType === "certification" ? CERTIFICATION_TABS : KOREAN_SCHOOL_TABS;

  const addFiles = async (list: FileList | File[] | null) => {
    if (!list) return;
    const next: PickedFile[] = [];
    for (const f of Array.from(list)) {
      if (isHtmlFile({ fileName: f.name, fileType: f.type })) {
        if (f.size > MAX_HTML_BYTES) {
          toast.error(`${f.name}: HTML 은 ${formatSize(MAX_HTML_BYTES)} 이하만 올릴 수 있습니다 (${formatSize(f.size)}).`);
          continue;
        }
        let title = "";
        try { title = extractHtmlTitle(await f.text()); } catch { /* 제목 추출 실패는 무시 */ }
        next.push({ file: f, kind: "html", title: title || baseName(f.name) });
      } else if (isPdfName(f.name)) {
        if (f.size > MAX_TEACHER_FILE_BYTES) {
          toast.error(`${f.name}: PDF 는 ${formatSize(MAX_TEACHER_FILE_BYTES)} 이하만 올릴 수 있습니다 (${formatSize(f.size)}).`);
          continue;
        }
        next.push({ file: f, kind: "pdf", title: baseName(f.name) });
      } else {
        toast.error(`${f.name}: HTML(.html) 또는 PDF(.pdf) 파일만 올릴 수 있습니다.`);
      }
    }
    if (next.length) setFiles((prev) => [...prev, ...next]);
    if (inputRef.current) inputRef.current.value = "";
  };

  const missingFor = (kind: "html" | "pdf") => (kind === "html" ? htmlStorage : pdfStorage) === "missing";
  const blocked = files.some((f) => missingFor(f.kind));

  const handleUpload = async () => {
    if (!subject || !level || !category || !contentType) {
      toast.error("학교 타입 · 과목 · 학습 단계 · 세부 과목 · 콘텐츠 타입을 모두 선택해 주세요.");
      return;
    }
    if (files.length === 0) {
      toast.error("올릴 HTML 또는 PDF 파일을 선택해 주세요.");
      return;
    }
    setSaving(true);
    const uploaded: { bucket: string; path: string }[] = [];
    try {
      const records: any[] = [];
      for (let i = 0; i < files.length; i++) {
        const { file, kind, title } = files[i];
        setProgress(`${i + 1}/${files.length} 올리는 중…`);
        const now = new Date().toISOString();
        let id: string;
        let uploadData: any;
        // ① 파일은 파일 저장소에 따로
        if (kind === "html") {
          id = newHtmlMaterialId();
          const { url, path } = await uploadHtmlFile(id, file);
          uploaded.push({ bucket: HTML_BUCKET, path });
          uploadData = { fileName: file.name, fileType: "text/html", fileData: url, fileSize: file.size, storageBucket: HTML_BUCKET, storagePath: path, uploadDate: now };
        } else {
          id = `pdf-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
          const { url, path } = await uploadTeacherFile(id, file);
          uploaded.push({ bucket: TEACHER_BUCKET, path });
          uploadData = { fileName: file.name, fileType: "application/pdf", fileData: url, fileSize: file.size, storageBucket: TEACHER_BUCKET, storagePath: path, uploadDate: now };
        }
        records.push({
          id,
          title: title.trim() || baseName(file.name),
          description: kind === "html" ? "HTML 자료 (사이트에서 START 로 실행)" : `PDF 자료 (${new Date().toLocaleDateString()})`,
          subject,
          level,
          category,
          schoolType,
          contentType,
          uploadDate: now,
          password,
          downloadCount: 0,
          fileSize: formatSize(file.size),
          isUploaded: true,
          source: "content-management",
          uploadData,
        });
      }
      // ② 자료 목록에는 정보와 주소만 — 한 번에 저장
      setProgress("자료 목록 저장 중…");
      await saveMaterialsStrict((list) => [...list, ...records]);
      toast.success(`${records.length}개 자료를 올렸습니다.`, { description: `${subject} › ${category} › ${contentType}` });
      setFiles([]);
      await onUploaded();
    } catch (err: any) {
      console.error(err);
      // 목록 저장 실패 시 올린 파일 정리
      for (const f of uploaded) {
        if (f.bucket === HTML_BUCKET) removeHtmlFile(f.path);
        else removeTeacherFiles([f.path]);
      }
      toast.error("업로드하지 못했습니다", { description: err?.message || String(err), duration: 10000 });
    } finally {
      setSaving(false);
      setProgress("");
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center text-base">
          <HardDriveUpload className="w-5 h-5 mr-2" style={{ color: "#00bcd4" }} />
          {heading}
        </CardTitle>
        <p className="text-sm text-gray-500">{hint}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {(htmlStorage === "missing" || pdfStorage === "missing") && (
          <div className="flex gap-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-800">
            <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
            <div>
              {htmlStorage === "missing" && <div>HTML 파일 저장소가 아직 없습니다. <b>HTML 보조자료</b> 탭의 안내대로 Supabase 설정(SQL)을 먼저 실행해 주세요.</div>}
              {pdfStorage === "missing" && <div>PDF 파일 저장소가 아직 없습니다. <b>교사·강사 자료</b> 메뉴의 안내대로 Supabase 설정(SQL)을 먼저 실행해 주세요.</div>}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm text-gray-600 mb-1">학교 타입</label>
            <Select value={schoolType} onValueChange={(v) => { setSchoolType(v as SchoolType); setSubject(""); setLevel(""); setCategory(""); setContentType(defaultContentType || ""); }}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="korean">한국학교</SelectItem>
                <SelectItem value="international">국제학교</SelectItem>
                <SelectItem value="certification">인증시험</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">과목</label>
            <Select value={subject} onValueChange={(v) => { setSubject(v); setLevel(""); setCategory(""); }}>
              <SelectTrigger><SelectValue placeholder="선택" /></SelectTrigger>
              <SelectContent>
                {Object.keys(hierarchy).map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">학습 단계</label>
            <Select value={level} onValueChange={(v) => { setLevel(v); setCategory(""); }}>
              <SelectTrigger><SelectValue placeholder="선택" /></SelectTrigger>
              <SelectContent>
                {Object.keys(levels).map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">세부 과목</label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger><SelectValue placeholder="선택" /></SelectTrigger>
              <SelectContent>
                {categories.map((c: string) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">콘텐츠 타입</label>
            <Select value={contentType} onValueChange={setContentType}>
              <SelectTrigger><SelectValue placeholder="선택" /></SelectTrigger>
              <SelectContent>
                {contentTypes.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">비밀번호 (선택)</label>
            <Input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="다운로드 비밀번호" />
          </div>
        </div>

        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); addFiles(e.dataTransfer.files); }}
          onClick={() => inputRef.current?.click()}
          className={`cursor-pointer rounded-lg border-2 border-dashed p-6 text-center transition-colors ${dragOver ? "border-cyan-500 bg-cyan-50" : "border-gray-300 hover:border-cyan-400"}`}
        >
          <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
          <p className="text-sm text-gray-700">HTML · PDF 파일을 끌어다 놓거나 클릭해서 선택하세요</p>
          <p className="text-xs text-gray-500 mt-1">여러 개 한번에 가능 · 파일 하나가 자료 하나 · HTML 최대 {formatSize(MAX_HTML_BYTES)}, PDF 최대 {formatSize(MAX_TEACHER_FILE_BYTES)}</p>
          <input
            ref={inputRef}
            type="file"
            multiple
            accept=".html,.htm,.pdf,text/html,application/pdf"
            className="hidden"
            onChange={(e) => addFiles(e.target.files)}
          />
        </div>

        {files.length > 0 && (
          <div className="space-y-2">
            {files.map((f, i) => (
              <div key={`${f.file.name}-${i}`} className="flex items-center gap-2 rounded border p-2">
                {f.kind === "html"
                  ? <FileCode2 className="w-4 h-4 shrink-0 text-purple-600" />
                  : <FileText className="w-4 h-4 shrink-0 text-red-600" />}
                <Input
                  value={f.title}
                  onChange={(e) => setFiles((prev) => prev.map((p, j) => (j === i ? { ...p, title: e.target.value } : p)))}
                  className="h-8 text-sm"
                  placeholder="자료 제목"
                />
                <span className="shrink-0 text-xs text-gray-500">{f.kind.toUpperCase()} · {formatSize(f.file.size)}</span>
                {missingFor(f.kind) && <span className="shrink-0 text-xs text-amber-700">저장소 없음</span>}
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => setFiles((prev) => prev.filter((_, j) => j !== i))}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        )}

        <Button
          onClick={handleUpload}
          disabled={saving || files.length === 0 || blocked}
          className="w-full"
          style={{ backgroundColor: "#00bcd4", color: "white" }}
        >
          <Upload className="w-4 h-4 mr-2" />
          {saving ? progress || "올리는 중…" : `파일 ${files.length}개 업로드`}
        </Button>
      </CardContent>
    </Card>
  );
}
