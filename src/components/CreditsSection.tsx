import React from 'react';
import { ExternalLink } from 'lucide-react';
import {
  CREDIT_SECTIONS,
  AI_GENERATED_MEDIA_LIST,
  EXTERNAL_SOURCES_LIST,
} from '../data/creditsData.ts';

/**
 * [Credits 섹션 컴포넌트]
 * 과제 제출용 4개 항목(내가 한 일, AI가 한 일, AI로 만든 이미지 및 미디어 표시, 남의 것의 출처)을
 * 한눈에 읽을 수 있도록 구성했습니다.
 * 실제 파일명, 링크, 출처 URL 수정은 `src/data/creditsData.ts` 파일에서 바로 변경할 수 있습니다.
 */
export const CreditsSection: React.FC = () => {
  return (
    <section
      id="credits"
      className="scroll-mt-14 bg-white text-[#1d1d1f] py-20 border-t border-[#e0e0e0]"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        {/* Section Title & Editorial Intro */}
        <div className="max-w-2xl mb-12">
          <p className="text-[14px] font-semibold tracking-[-0.224px] text-[#0066cc] mb-1.5">
            제작 기여도 및 출처 안내
          </p>
          <h2 className="font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] tracking-[0] text-[#1d1d1f] mb-3">
            Credits
          </h2>
          <p className="text-[16px] leading-[1.5] text-[#555558] break-keep">
            밥고리즘 웹 프로토타입 제작 과정에서 직접 수행한 기획·디자인·검수 내역과
            생성형 AI 활용 범위, AI 생성 미디어 표기 및 외부 출처를 투명하게 구분해 기록합니다.
          </p>
        </div>

        {/* 4 Core Credit Blocks: 1. 내가 한 일 / 2. AI가 한 일 / 3. AI 생성물 / 4. 남의 것의 출처 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {CREDIT_SECTIONS.map((block) => (
            <div
              key={block.id}
              className="bg-[#f5f5f7] rounded-[18px] border border-[#e0e0e0] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <span className="text-[12px] font-semibold text-[#0066cc] tabular-nums">
                    {block.number}. {block.englishTitle}
                  </span>
                </div>

                <h3 className="font-display text-[22px] font-semibold text-[#1d1d1f] mb-2">
                  {block.title}
                </h3>

                <p className="text-[14px] leading-[1.47] text-[#333333] mb-5 break-keep">
                  {block.summary}
                </p>

                <div className="space-y-3 pt-4 border-t border-[#e0e0e0]">
                  {block.items.map((item, idx) => (
                    <div key={idx}>
                      <div className="text-[13px] font-semibold text-[#1d1d1f]">
                        {item.label}
                      </div>
                      <div className="text-[13px] leading-[1.45] text-[#555558] mt-0.5 break-keep">
                        {item.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Tables: AI-Generated Media Inventory + External Sources */}
        <div className="space-y-10">
          {/* 3-1. AI로 만든 이미지 및 미디어 표기 표 */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
              <h3 className="font-display text-[20px] font-semibold text-[#1d1d1f]">
                AI 생성 이미지 및 미디어 목록
              </h3>
              <span className="text-[12px] text-[#7a7a7a]">
                모든 생성형 AI 비주얼에는 ‘AI 생성물’ 또는 ‘AI Generated’ 표기를 유지합니다.
              </span>
            </div>

            <div className="rounded-[18px] border border-[#e0e0e0] overflow-hidden bg-white">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[13px]">
                  <thead>
                    <tr className="bg-[#f5f5f7] border-b border-[#e0e0e0] text-[#7a7a7a] font-semibold">
                      <th className="py-3 px-4 whitespace-nowrap">구분</th>
                      <th className="py-3 px-4 whitespace-nowrap">에셋 명칭</th>
                      <th className="py-3 px-4 whitespace-nowrap">파일 경로</th>
                      <th className="py-3 px-4 whitespace-nowrap">사용 용도</th>
                      <th className="py-3 px-4 whitespace-nowrap text-right">표기</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f0f0f0]">
                    {AI_GENERATED_MEDIA_LIST.map((row) => (
                      <tr key={row.id} className="hover:bg-[#fafafc]">
                        <td className="py-3.5 px-4 font-semibold text-[#1d1d1f] whitespace-nowrap">
                          {row.category}
                        </td>
                        <td className="py-3.5 px-4 text-[#333333]">{row.assetName}</td>
                        <td className="py-3.5 px-4 font-mono text-[12px] text-[#555558]">
                          {row.filePath}
                        </td>
                        <td className="py-3.5 px-4 text-[#555558]">{row.purpose}</td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <span className="px-2 py-0.5 rounded-[5px] bg-[#0066cc]/10 text-[#0066cc] text-[11px] font-semibold">
                            {row.badgeText}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* 4-1. 남의 것의 출처 목록 */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
              <h3 className="font-display text-[20px] font-semibold text-[#1d1d1f]">
                외부 라이브러리 · 디자인 참고 · 출처 표기
              </h3>
              <span className="text-[12px] text-[#7a7a7a]">
                오픈소스 라이선스 및 외부 데이터 출처
              </span>
            </div>

            <div className="rounded-[18px] border border-[#e0e0e0] divide-y divide-[#f0f0f0] bg-white overflow-hidden">
              {EXTERNAL_SOURCES_LIST.map((src) => {
                const isExternalUrl = src.url.startsWith('http');
                return (
                  <div
                    key={src.id}
                    className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#fafafc]"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#7a7a7a] mb-0.5">
                        <span className="font-semibold text-[#0066cc]">{src.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{src.licenseNote}</span>
                      </div>
                      <div className="text-[15px] font-semibold text-[#1d1d1f]">
                        {src.name}
                      </div>
                      <p className="text-[13px] text-[#555558] mt-0.5 break-keep">
                        {src.description}
                      </p>
                    </div>

                    <div className="shrink-0">
                      {isExternalUrl ? (
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[13px] text-[#0066cc] hover:underline underline-offset-4 inline-flex items-center gap-1 whitespace-nowrap"
                        >
                          <span>출처 바로가기</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span className="text-[12px] font-mono text-[#7a7a7a]">
                          {src.url}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
