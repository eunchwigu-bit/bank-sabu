"use client";

import { useMemo } from "react";

const TARGET_DATE = new Date("2026-03-22");

function getDaysRemaining() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(TARGET_DATE);
  target.setHours(0, 0, 0, 0);
  const diff = Math.ceil(
    (target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );
  return diff;
}

export default function DdayCountdown({
  variant = "default",
}: {
  variant?: "default" | "compact" | "hero" | "landing";
}) {
  const daysLeft = useMemo(() => getDaysRemaining(), []);

  if (variant === "landing") {
    return (
      <div className="inline-flex flex-col items-start gap-1">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold" style={{ color: "#166534" }}>
            {daysLeft > 0
              ? `D-${daysLeft}`
              : daysLeft === 0
                ? "D-Day"
                : `D+${Math.abs(daysLeft)}`}
          </span>
          <span className="text-lg font-medium" style={{ color: "#166534" }}>
            2026 은행 공채
          </span>
        </div>
        <p className="text-xs text-gray-600 max-w-[280px]">
          ※ 2025년 상반기 주요 5대 시중은행 서류 마감일 평균(≈3월 22일) 기준
        </p>
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div
        className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 rounded-lg border border-blue-100"
        title="주요 5대 시중은행 25년 상반기 서류 마감일 평균(≈3월 22일) 기준"
      >
        <span className="text-blue-600 font-bold text-sm">
          {daysLeft > 0
            ? `D-${daysLeft}`
            : daysLeft === 0
              ? "D-Day"
              : `D+${Math.abs(daysLeft)}`}
        </span>
        <span className="text-blue-600/80 text-xs">2026 은행 공채</span>
      </div>
    );
  }

  if (variant === "hero") {
    return (
      <div className="inline-flex flex-col items-start gap-1 px-4 py-3 bg-white/15 backdrop-blur-sm rounded-xl border border-white/20">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-white">
            {daysLeft > 0
              ? `D-${daysLeft}`
              : daysLeft === 0
                ? "D-Day"
                : `D+${Math.abs(daysLeft)}`}
          </span>
          <span className="text-white/90 text-lg">2026 은행 공채</span>
        </div>
        <p className="text-white/80 text-xs max-w-[280px]">
          ※ 2025년 상반기 주요 5대 시중은행 서류 마감일 평균(≈3월 22일) 기준
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
      <div className="flex items-center gap-2 px-4 py-2.5 bg-blue-500 rounded-xl">
        <span className="text-2xl font-bold text-white">
          {daysLeft > 0
            ? `D-${daysLeft}`
            : daysLeft === 0
              ? "D-Day"
              : `D+${Math.abs(daysLeft)}`}
        </span>
        <span className="text-white/90 font-medium">2026 은행 공채</span>
      </div>
      <p className="text-sm text-gray-500">
        주요 5대 시중은행 25년 상반기 서류 마감일의 평균(≈3월 22일) 기준
      </p>
    </div>
  );
}
