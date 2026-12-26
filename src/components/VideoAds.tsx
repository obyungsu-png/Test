import { useState } from "react";
import { ExternalLink, Play } from "lucide-react";

// 자체 서비스 홍보 영상. 파일은 public/ads 에 있고, 재생을 눌렀을 때만 내려받는다.
const VIDEO_ADS = [
  { id: "toefl", name: "TOEFL", title: "AllMyExam TOEFL", desc: "TPO · 스피킹 자료", length: "0:39", link: "https://toefl.allmyexam.com" },
  { id: "sat", name: "SAT", title: "AllMyExam SAT", desc: "실전 문제 · 한국어 해설", length: "0:52", link: "https://sat.allmyexam.com" },
  { id: "hsk", name: "HSK", title: "AllMyExam HSK", desc: "급수별 무료 모의고사", length: "0:57", link: "https://hsk.allmyexam.com" },
];

type VideoAd = (typeof VIDEO_ADS)[number];

/** 홈·인증시험 공용: 영상 하나를 크게 보여 주고, 같은 틀 안의 목록에서 시험을 고른다. */
export function VideoAdPlayer() {
  const [ad, setAd] = useState<VideoAd>(VIDEO_ADS[0]);
  const [playing, setPlaying] = useState(false);

  return (
    <section aria-label="시험별 소개 영상">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-gray-900 sm:text-xl">영상으로 보는 AllMyExam</h2>
        <a
          href={ad.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-shrink-0 items-center gap-1 text-sm font-medium text-cyan-600 hover:text-cyan-700 hover:underline"
        >
          {ad.name} 바로가기
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        {playing ? (
          <video
            key={ad.id}
            ref={(el) => { el?.play().catch(() => { /* 자동 재생이 막히면 재생 버튼으로 */ }); }}
            src={`/ads/${ad.id}.mp4`}
            poster={`/ads/${ad.id}.jpg`}
            controls
            playsInline
            preload="none"
            aria-label={`${ad.title} 소개 영상`}
            className="block aspect-video w-full bg-black"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`${ad.title} 소개 영상 재생`}
            className="group relative block aspect-video w-full overflow-hidden bg-gray-100"
          >
            <img src={`/ads/${ad.id}.jpg`} alt="" className="h-full w-full object-cover" />
            {/* 재생 버튼은 영상 글씨를 가리지 않게 왼쪽 아래에 둔다 */}
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-black/75 py-2 pl-3 pr-4 text-sm font-medium text-white transition-colors group-hover:bg-cyan-600">
              <Play className="h-4 w-4 fill-current" />
              영상 보기 {ad.length}
            </span>
          </button>
        )}

        <div className="grid grid-cols-3 divide-x divide-gray-200 border-t border-gray-200">
          {VIDEO_ADS.map((v) => {
            const on = v.id === ad.id;
            return (
              <button
                key={v.id}
                type="button"
                aria-pressed={on}
                onClick={() => { if (!on) { setAd(v); setPlaying(false); } }}
                className={`min-w-0 px-3 py-3 text-left transition-colors sm:px-4 ${on ? "bg-cyan-50" : "hover:bg-gray-50"}`}
              >
                <span className={`block text-sm font-bold sm:text-base ${on ? "text-cyan-700" : "text-gray-900"}`}>{v.name}</span>
                <span className="mt-0.5 hidden truncate text-xs text-gray-600 sm:block">{v.desc}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
