import Link from "next/link";

export default function Home() {
  return (
    <>
      <div
        className="min-h-screen flex flex-col items-center justify-center px-4 py-16"
        style={{ backgroundColor: "#3182f6" }}
      >
        <div className="text-center max-w-2xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
            은행 취업, 그냥 행원이 가르치면 안 됩니다.
          </h1>
          <p className="text-white/95 text-base sm:text-lg mb-2">
            최연소 본점 입성 면접관 · 기업금융 전문가 · 문과 출신 디지털·IT 현직 은행원
          </p>
          <p className="text-white/95 text-base sm:text-lg mb-12">
            은행의 &apos;선발 기준&apos;을 직접 설계해본 6년 차 코치 3인의 실전 코칭
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/auth/signin"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-[#3182f6] font-bold rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              지금 시작하기
            </Link>
            <Link
              href="/curriculum"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all"
            >
              강의 둘러보기
            </Link>
          </div>
        </div>
      </div>

      {/* 구조화 은행 가이드 인포그래픽 */}
      <section className="bg-gray-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
            구조화 은행 가이드
          </h2>
          <div className="relative w-full rounded-xl overflow-hidden shadow-lg">
            <img
              src="/structure-bank-guide.png"
              alt="구조화 은행 가이드 - 금융 목표 설정부터 재무 설계까지 4단계 안내"
              className="w-full h-auto block"
            />
          </div>
        </div>
      </section>
    </>
  );
}
