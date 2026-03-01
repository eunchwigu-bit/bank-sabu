"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface CourseActionBarProps {
  courseId: string;
  price: number;
}

export default function CourseActionBar({ courseId, price }: CourseActionBarProps) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [favorited, setFavorited] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkingFavorite, setCheckingFavorite] = useState(true);

  useEffect(() => {
    async function checkFavorite() {
      if (status === "loading") return;
      if (status === "unauthenticated") {
        setCheckingFavorite(false);
        return;
      }

      try {
        const response = await fetch(`/api/courses/${courseId}/favorite`);
        if (response.ok) {
          const data = await response.json();
          setFavorited(data.favorited);
        }
      } catch (err) {
        console.error("Error checking favorite:", err);
      } finally {
        setCheckingFavorite(false);
      }
    }
    checkFavorite();
  }, [courseId, status]);

  const handleFavorite = async () => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`/api/courses/${courseId}/favorite`, {
        method: "POST",
      });

      if (response.ok) {
        const data = await response.json();
        setFavorited(data.favorited);
      } else if (response.status === 401) {
        router.push("/auth/signin");
      }
    } catch (err) {
      console.error("Error toggling favorite:", err);
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = () => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
      return;
    }
    // 결제 페이지로 이동
    router.push(`/courses/${courseId}/payment`);
  };

  const formatPrice = (price: number) => {
    if (price === 0) return "무료";
    return `${price.toLocaleString()}원`;
  };

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6 sticky top-4">
      <div className="mb-6">
        <div className="text-3xl font-bold text-gray-900 mb-2">
          {formatPrice(price)}
        </div>
        {price > 0 && (
          <p className="text-sm text-gray-500">한 번 결제로 평생 소장</p>
        )}
      </div>

      <div className="space-y-3">
        <button
          onClick={handlePayment}
          className="w-full px-4 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
        >
          {price === 0 ? "무료로 시작하기" : "지금 결제하기"}
        </button>

        <button
          onClick={handleFavorite}
          disabled={loading || checkingFavorite}
          className={`w-full px-4 py-3 border-2 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 ${
            favorited
              ? "border-red-300 bg-red-50 text-red-600 hover:bg-red-100"
              : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {checkingFavorite ? (
            <span>로딩 중...</span>
          ) : favorited ? (
            <>
              <svg
                className="w-5 h-5 fill-current"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              찜하기 취소
            </>
          ) : (
            <>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              찜하기
            </>
          )}
        </button>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>평생 소장 가능</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>모바일/PC 모두 지원</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Q&A 지원</span>
          </div>
        </div>
      </div>
    </div>
  );
}

