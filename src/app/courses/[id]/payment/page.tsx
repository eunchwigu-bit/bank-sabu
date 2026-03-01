"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

export default function PaymentPage() {
  const router = useRouter();
  const params = useParams();
  const courseId = params.id as string;
  const { data: session, status } = useSession();
  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<string>("card");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
      return;
    }

    async function fetchCourse() {
      try {
        const response = await fetch(`/api/courses/${courseId}`);
        if (response.ok) {
          const data = await response.json();
          setCourse(data);
        }
      } catch (err) {
        console.error("Error fetching course:", err);
      } finally {
        setLoading(false);
      }
    }

    if (status === "authenticated") {
      fetchCourse();
    }
  }, [courseId, status, router]);

  const handlePayment = async () => {
    // 실제 결제 연동은 여기에 구현
    // 현재는 UI만 제공
    alert("결제 기능은 준비 중입니다. 실제 PG사 연동이 필요합니다.");
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">로딩 중...</div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            강의를 찾을 수 없습니다
          </h2>
          <Link href="/courses" className="text-blue-600 hover:text-blue-700">
            강의 목록으로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    if (price === 0) return "무료";
    return `${price.toLocaleString()}원`;
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="mb-8">
            <Link
              href={`/courses/${courseId}`}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              ← 강의 상세로 돌아가기
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 mt-4">결제하기</h1>
          </div>

          {/* 강의 정보 */}
          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {course.title}
            </h2>
            {course.description && (
              <p className="text-gray-600 text-sm mb-4">{course.description}</p>
            )}
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">강의 가격</span>
              <span className="text-2xl font-bold text-blue-600">
                {formatPrice(course.price || 0)}
              </span>
            </div>
          </div>

          {course.price > 0 ? (
            <>
              {/* 결제 수단 선택 */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  결제 수단 선택
                </h3>
                <div className="space-y-3">
                  <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-300 transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === "card"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-3"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">신용/체크카드</div>
                      <div className="text-sm text-gray-500">
                        카드사 즉시 할인 및 적립 혜택
                      </div>
                    </div>
                  </label>

                  <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-300 transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      value="toss"
                      checked={paymentMethod === "toss"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-3"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">토스페이</div>
                      <div className="text-sm text-gray-500">
                        간편하고 안전한 결제
                      </div>
                    </div>
                  </label>

                  <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-300 transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      value="kakao"
                      checked={paymentMethod === "kakao"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-3"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">카카오페이</div>
                      <div className="text-sm text-gray-500">
                        카카오톡으로 간편 결제
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* 결제 정보 */}
              <div className="border-t border-gray-200 pt-6 mb-8">
                <div className="space-y-3">
                  <div className="flex justify-between text-gray-600">
                    <span>강의 가격</span>
                    <span>{formatPrice(course.price)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>할인</span>
                    <span className="text-red-600">-0원</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3 flex justify-between text-lg font-bold text-gray-900">
                    <span>총 결제금액</span>
                    <span className="text-blue-600">{formatPrice(course.price)}</span>
                  </div>
                </div>
              </div>

              {/* 결제 버튼 */}
              <button
                onClick={handlePayment}
                className="w-full px-6 py-4 bg-blue-600 text-white font-semibold text-lg rounded-lg hover:bg-blue-700 transition-colors"
              >
                {formatPrice(course.price)} 결제하기
              </button>
            </>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600 mb-6">이 강의는 무료입니다.</p>
              <Link
                href={`/courses/${courseId}`}
                className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
              >
                강의 보러가기
              </Link>
            </div>
          )}

          {/* 안내사항 */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-3">결제 안내</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• 결제 후 즉시 강의를 수강할 수 있습니다.</li>
              <li>• 한 번 결제로 평생 소장 가능합니다.</li>
              <li>• 환불 정책은 이용약관을 참고하세요.</li>
              <li>• 결제 관련 문의는 고객센터로 연락주세요.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

