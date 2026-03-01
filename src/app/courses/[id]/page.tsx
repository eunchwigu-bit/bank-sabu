import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import CourseActionBar from "@/components/CourseActionBar";

async function getCourse(id: string) {
  const course = await prisma.course.findUnique({
    where: { id },
    include: {
      coach: {
        select: {
          id: true,
          name: true,
          image: true,
          email: true,
        },
      },
      videos: {
        orderBy: {
          order: "asc",
        },
      },
      pdfs: {
        orderBy: {
          order: "asc",
        },
      },
      questions: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              image: true,
            },
          },
          _count: {
            select: {
              answers: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
        take: 5,
      },
    },
  });
  return course;
}

function formatDuration(seconds: number | null) {
  if (!seconds) return "";
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours > 0) {
    return `${hours}시간 ${minutes}분`;
  }
  return `${minutes}분`;
}

function formatFileSize(bytes: number | null) {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes}B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  try {
    const { id } = await params;
    const course = await getCourse(id);

    if (!course) {
      notFound();
    }

    // price 필드가 없을 수 있으므로 안전하게 처리
    const coursePrice = (course as any).price ?? 0;

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 강의 헤더 */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-8">
          {course.thumbnail && (
            <div className="relative h-64 w-full mb-6 rounded-lg overflow-hidden">
              <Image
                src={course.thumbnail}
                alt={course.title}
                fill
                className="object-cover"
              />
            </div>
          )}
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {course.title}
          </h1>
          {course.description && (
            <p className="text-gray-600 mb-6">{course.description}</p>
          )}
          <div className="flex items-center gap-4">
            <div className="flex items-center">
              {course.coach.image ? (
                <Image
                  src={course.coach.image}
                  alt={course.coach.name || "코치"}
                  width={40}
                  height={40}
                  className="rounded-full mr-3"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-gray-300 mr-3" />
              )}
              <div>
                <p className="font-medium text-gray-900">
                  {course.coach.name || "코치"}
                </p>
                <p className="text-sm text-gray-500">강사</p>
              </div>
            </div>
            <div className="ml-auto flex gap-4 text-sm text-gray-500">
              <span>영상 {course.videos.length}개</span>
              <span>자료 {course.pdfs.length}개</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 메인 콘텐츠 */}
          <div className="lg:col-span-2 space-y-8">
            {/* 영상 목록 */}
            {course.videos.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  강의 영상
                </h2>
                <div className="space-y-3">
                  {course.videos.map((video, index) => (
                    <div
                      key={video.id}
                      className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-blue-600 font-semibold">
                          {index + 1}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-900 truncate">
                          {video.title}
                        </h3>
                        {video.description && (
                          <p className="text-sm text-gray-500 truncate">
                            {video.description}
                          </p>
                        )}
                      </div>
                      {video.duration && (
                        <div className="text-sm text-gray-500 ml-4">
                          {formatDuration(video.duration)}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PDF 자료 */}
            {course.pdfs.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  학습 자료
                </h2>
                <div className="space-y-3">
                  {course.pdfs.map((pdf) => (
                    <div
                      key={pdf.id}
                      className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mr-4">
                        <svg
                          className="w-6 h-6 text-red-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-900 truncate">
                          {pdf.title}
                        </h3>
                        {pdf.description && (
                          <p className="text-sm text-gray-500 truncate">
                            {pdf.description}
                          </p>
                        )}
                      </div>
                      <div className="text-sm text-gray-500 ml-4">
                        {formatFileSize(pdf.fileSize)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 사이드바 */}
          <div className="space-y-6">
            {/* 결제/찜하기 액션 바 */}
            <CourseActionBar courseId={course.id} price={coursePrice} />

            {/* 강의 정보 */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                강의 정보
              </h3>
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm text-gray-500">생성일</dt>
                  <dd className="text-sm font-medium text-gray-900">
                    {new Date(course.createdAt).toLocaleDateString("ko-KR")}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500">영상 수</dt>
                  <dd className="text-sm font-medium text-gray-900">
                    {course.videos.length}개
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500">자료 수</dt>
                  <dd className="text-sm font-medium text-gray-900">
                    {course.pdfs.length}개
                  </dd>
                </div>
              </dl>
            </div>

            {/* 최근 Q&A */}
            {course.questions.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    최근 Q&A
                  </h3>
                  <Link
                    href={`/courses/${course.id}/qna`}
                    className="text-sm text-blue-600 hover:text-blue-700"
                  >
                    전체 보기
                  </Link>
                </div>
                <div className="space-y-3">
                  {course.questions.map((question) => (
                    <Link
                      key={question.id}
                      href={`/qna/${question.id}`}
                      className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <h4 className="text-sm font-medium text-gray-900 mb-1 line-clamp-1">
                        {question.title}
                      </h4>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{question.user.name || "익명"}</span>
                        <span>{question._count.answers}개 답변</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
    );
  } catch (error) {
    console.error("Error loading course:", error);
    return (
      <div className="bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            강의를 불러오는데 실패했습니다
          </h2>
          <p className="text-gray-600 mb-4">
            잠시 후 다시 시도해주세요.
          </p>
          <Link
            href="/courses"
            className="text-blue-600 hover:text-blue-700"
          >
            강의 목록으로 돌아가기
          </Link>
        </div>
      </div>
    );
  }
}

