// 강의 목록 페이지 - 레이아웃 참고용 (데이터 없이 목업)
// 실제: src/app/courses/page.tsx (DB 연동)

export default function CoursesPageMock() {
  const mockCourses = [
    { title: "은행공채 전체 로드맵", coach: "코치A", videos: 12, pdfs: 5 },
    { title: "세일즈 면접 실습", coach: "코치B", videos: 8, pdfs: 3 },
    { title: "자소서 스크린 첨삭", coach: "코치C", videos: 6, pdfs: 2 },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">전체 강의</h1>
            <p className="mt-2 text-gray-600">체계적인 커리큘럼으로 은행 취업을 준비하세요</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {mockCourses.map((course, i) => (
            <div
              key={i}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="h-48 w-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <svg className="h-16 w-16 text-white opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{course.title}</h3>
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <div className="w-6 h-6 rounded-full bg-gray-300 mr-2" />
                  <span>{course.coach}</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span>{course.videos}개 영상</span>
                  <span>{course.pdfs}개 자료</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
