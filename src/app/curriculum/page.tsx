"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CURRICULUM_STAGES,
  COMMUNITY_PROGRAMS,
  type CurriculumStage,
  type CurriculumProgram,
} from "@/lib/curriculum";

function StagePackageCard({
  stage,
  isExpanded,
  onToggle,
}: {
  stage: CurriculumStage;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg transition-all cursor-pointer"
      onClick={onToggle}
    >
      {/* 크리투스 스타일 컬러 배너 */}
      <div
        className={`relative h-40 bg-gradient-to-br ${stage.color} p-6 flex flex-col justify-between`}
      >
        {stage.tag && (
          <span className="absolute top-4 left-4 px-2.5 py-1 bg-white/25 backdrop-blur-sm rounded-full text-xs font-semibold text-white">
            {stage.tag}
          </span>
        )}
        <div className="mt-8">
          <p className="text-white/90 text-sm font-medium mb-1">
            STEP {stage.order}
          </p>
          <h3 className="text-xl font-bold text-white leading-tight">
            {stage.displayName}
          </h3>
        </div>
        <p className="text-white/90 text-sm">{stage.tagline}</p>
      </div>

      {/* 카드 하단 */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-gray-500">
            {stage.programs.length}개 프로그램
          </span>
          <span
            className={`text-blue-600 text-sm font-medium transition-transform ${
              isExpanded ? "rotate-180" : ""
            }`}
          >
            ▼
          </span>
        </div>
        {isExpanded && (
          <div className="pt-4 border-t border-gray-100 space-y-2">
            {stage.programs.map((p) => (
              <div
                key={p.id}
                className="text-sm text-gray-600 py-1.5 px-3 rounded-lg bg-gray-50"
              >
                <span className="font-medium text-gray-800">{p.name}</span>
              </div>
            ))}
        </div>
        )}
      </div>
    </div>
  );
}

function CommunityCard({ program }: { program: CurriculumProgram }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:border-blue-200 hover:shadow-md transition-all">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
          <span className="text-gray-500 text-lg">💬</span>
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 mb-1">{program.name}</h3>
          <p className="text-sm text-gray-600">{program.detail}</p>
        </div>
      </div>
    </div>
  );
}

export default function CurriculumPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* 헤더 - 크리투스 스타일 */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                은행취업구조대 커리큘럼
              </h1>
              <p className="text-gray-600 mt-1">
                나에게 맞는 단계부터, 클릭 한 번으로 시작하세요
              </p>
            </div>
            <div className="flex gap-2">
              <span className="px-3 py-1.5 rounded-full bg-gray-100 text-gray-600 text-sm font-medium">
                전체
              </span>
              <Link
                href="/courses"
                className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-semibold hover:bg-blue-600 transition-colors"
              >
                강의 둘러보기
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* 스테이지 카드 그리드 - 크리투스 마켓플레이스 스타일 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {CURRICULUM_STAGES.map((stage) => (
            <StagePackageCard
              key={stage.id}
              stage={stage}
              isExpanded={expandedId === stage.id}
              onToggle={() =>
                setExpandedId(expandedId === stage.id ? null : stage.id)
              }
            />
          ))}
        </div>

        {/* 온라인 커뮤니티 섹션 */}
        <section className="mb-16">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            언제든 참여 가능
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {COMMUNITY_PROGRAMS.map((program) => (
              <CommunityCard key={program.id} program={program} />
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-2">
            지금 바로 시작하기
          </h3>
          <p className="text-blue-100 mb-6">
            강의를 신청하고 나에게 맞는 스테이지부터 학습을 시작하세요
          </p>
          <Link
            href="/courses"
            className="inline-flex items-center px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
          >
            강의 둘러보기
            <svg
              className="ml-2 w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
