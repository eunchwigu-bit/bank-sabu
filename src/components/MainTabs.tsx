"use client";

import { useState } from "react";
import Link from "next/link";

export default function MainTabs() {
  const [activeTab, setActiveTab] = useState<"curriculum" | "materials">("curriculum");

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 탭 헤더 */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-lg border border-gray-200 bg-gray-50 p-1">
            <button
              onClick={() => setActiveTab("curriculum")}
              className={`px-6 py-3 text-sm font-medium rounded-md transition-colors ${
                activeTab === "curriculum"
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              커리큘럼 소개
            </button>
            <button
              onClick={() => setActiveTab("materials")}
              className={`px-6 py-3 text-sm font-medium rounded-md transition-colors ${
                activeTab === "materials"
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              합격 자료팩
            </button>
          </div>
        </div>

        {/* 탭 컨텐츠 */}
        <div className="mt-8">
          {activeTab === "curriculum" ? (
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                나에게 맞는 스테이지로 합격까지
              </h3>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                월이 아닌 학습자의 현재 상태에 맞춘 6단계 스테이지 기반 커리큘럼.
                언제 시작하든, 내 단계부터 체계적으로 준비하세요.
              </p>
              <Link
                href="/curriculum"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
              >
                스테이지별 커리큘럼 보기
                <svg
                  className="ml-2 -mr-1 w-5 h-5"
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
          ) : (
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                합격을 위한 필수 자료팩
              </h3>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                실제 은행 채용에서 활용된 기출문제와 면접 자료, 합격 노하우를 한 번에 모은
                특별 자료팩을 제공합니다.
              </p>
              <Link
                href="/materials"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
              >
                자료팩 둘러보기
                <svg
                  className="ml-2 -mr-1 w-5 h-5"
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
          )}
        </div>
      </div>
    </div>
  );
}

