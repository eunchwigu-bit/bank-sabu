import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

// GET - 강의 상세 조회
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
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

    if (!course) {
      return NextResponse.json(
        { error: "강의를 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    return NextResponse.json(course);
  } catch (error) {
    console.error("Error fetching course:", error);
    return NextResponse.json(
      { error: "강의를 불러오는데 실패했습니다." },
      { status: 500 }
    );
  }
}

// PUT - 강의 수정
export async function PUT(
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

    // 권한 확인 (코치 본인 또는 관리자만 수정 가능)
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    });

    if (!user || (course.coachId !== session.user.id && user.role !== "admin")) {
      return NextResponse.json(
        { error: "강의를 수정할 권한이 없습니다." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { title, description, thumbnail } = body;

    const updatedCourse = await prisma.course.update({
      where: { id },
      data: {
        title,
        description,
        thumbnail,
      },
      include: {
        coach: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
      },
    });

    return NextResponse.json(updatedCourse);
  } catch (error) {
    console.error("Error updating course:", error);
    return NextResponse.json(
      { error: "강의 수정에 실패했습니다." },
      { status: 500 }
    );
  }
}

// DELETE - 강의 삭제
export async function DELETE(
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
        { error: "강의를 삭제할 권한이 없습니다." },
        { status: 403 }
      );
    }

    await prisma.course.delete({
      where: { id },
    });

    return NextResponse.json({ message: "강의가 삭제되었습니다." });
  } catch (error) {
    console.error("Error deleting course:", error);
    return NextResponse.json(
      { error: "강의 삭제에 실패했습니다." },
      { status: 500 }
    );
  }
}

