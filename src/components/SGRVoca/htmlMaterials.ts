// SGR Voca HTML 자료 — 단어 학습 HTML(단어 목록 · 연습 · 클릭 시험)을 SGR Voca 에서 START 로 실행한다.
//
// 단원 자료(SGRVocaLesson)는 이 기기 localStorage 에만 있지만, HTML 자료는 다른 보조자료처럼
// 서버 자료 목록(lms/materials)과 html-materials 저장소에 올려 모든 학생에게 보이게 한다.
// contentType 을 "SGR Voca" 로 두어 다른 탭(보조자료·모의고사 등) 목록에는 섞이지 않는다.

import { fetchMaterials, invalidateCache } from "../../utils/lmsApi";
import { newHtmlMaterialId, removeHtmlFile, uploadHtmlFile } from "../../utils/htmlMaterialStorage";
import { saveMaterialsStrict, type UploadedMaterial } from "../utils/dataManager";
import { isInteractiveMaterial } from "../utils/interactiveHtml";
import type { SGRSchool } from "../../utils/sgrSchool";

export const SGR_VOCA_HTML_TYPE = "SGR Voca";

/** 이 학교 SGR Voca 의 HTML 자료인지 */
export function isSgrVocaHtml(m: any, school: SGRSchool): boolean {
  return m?.contentType === SGR_VOCA_HTML_TYPE && (m.schoolType === "international" ? "international" : "korean") === school && isInteractiveMaterial(m);
}

/** 서버 목록에서 이 학교 SGR Voca HTML 자료만 (목록 순서 유지) */
export async function loadSgrVocaHtml(school: SGRSchool, fresh = false): Promise<UploadedMaterial[]> {
  if (fresh) invalidateCache("materials");
  const all = await fetchMaterials();
  return all.filter((m) => isSgrVocaHtml(m, school));
}

/** HTML 파일 업로드 → 목록 끝에 SGR Voca 자료로 추가 */
export async function addSgrVocaHtml(file: File, title: string, school: SGRSchool): Promise<void> {
  const id = newHtmlMaterialId();
  const { url, path } = await uploadHtmlFile(id, file);
  const date = new Date().toISOString();
  const entry = {
    id,
    title,
    level: "All",
    subject: "SGR",
    category: SGR_VOCA_HTML_TYPE,
    schoolType: school,
    contentType: SGR_VOCA_HTML_TYPE,
    source: "content-management",
    isUploaded: true,
    password: "",
    fileSize: file.size,
    uploadDate: date,
    description: "SGR Voca HTML (START 로 실행)",
    downloadCount: 0,
    uploadData: { fileData: url, fileName: file.name, fileSize: file.size, fileType: "text/html", uploadDate: date, storagePath: path, storageBucket: "html-materials" },
  } as unknown as UploadedMaterial;
  try {
    await saveMaterialsStrict((list) => [...list, entry]);
  } catch (e) {
    await removeHtmlFile(path);
    throw e;
  }
}

/** 목록에서 빼고 저장소 파일도 지운다 */
export async function deleteSgrVocaHtml(id: string): Promise<void> {
  let path: string | undefined;
  await saveMaterialsStrict((list) => {
    const m: any = list.find((x) => x.id === id);
    path = m?.uploadData?.storagePath;
    return list.filter((x) => x.id !== id);
  });
  if (path) await removeHtmlFile(path);
}
