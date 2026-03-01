import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

// POST - 강의에 영상 추가
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await auth();
    
    if (!session?.user) {
      return NextResponse.json(
        { error: "로그인이 필요합니다." },
        { status: 401 }
      );
    }

    const course = await prisma.course.findUnique({
      where: { id },
    });

    if (!course) {
      return NextResponse.json(
        { error: "강의를 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    // 권한 확인
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    });

    if (!user || (course.coachId !== session.user.id && user.role !== "admin")) {
      return NextResponse.json(
        { error: "영상을 추가할 권한이 없습니다." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { title, description, url, duration, order } = body;

    if (!title || !url) {
      return NextResponse.json(
        { error: "제목과 URL은 필수입니다." },
        { status: 400 }
      );
    }

    const video = await prisma.video.create({
      data: {
        title,
        description,
        url,
        duration: duration || null,
        order: order || 0,
        courseId: id,
      },
    });

    return NextResponse.json(video, { status: 201 });
  } catch (error) {
    console.error("Error creating video:", error);
    return NextResponse.json(
      { error: "영상 추가에 실패했습니다." },
      { status: 500 }
    );
  }
}

