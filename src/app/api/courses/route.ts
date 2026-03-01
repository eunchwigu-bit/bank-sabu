import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

// GET - 강의 목록 조회
export async function GET() {
  try {
    const courses = await prisma.course.findMany({
      include: {
        coach: {
          select: {
            id: true,
            name: true,
            image: true,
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
        _count: {
          select: {
            videos: true,
            pdfs: true,
            questions: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(courses);
  } catch (error) {
    console.error("Error fetching courses:", error);
    return NextResponse.json(
      { error: "강의 목록을 불러오는데 실패했습니다." },
      { status: 500 }
    );
  }
}

// POST - 새 강의 생성
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user) {
      return NextResponse.json(
        { error: "로그인이 필요합니다." },
        { status: 401 }
      );
    }

    // 사용자 정보 확인
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    });

    if (!user || (user.role !== "coach" && user.role !== "admin")) {
      return NextResponse.json(
        { error: "강의를 생성할 권한이 없습니다." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { title, description, thumbnail, price } = body;

    if (!title) {
      return NextResponse.json(
        { error: "강의 제목은 필수입니다." },
        { status: 400 }
      );
    }

    const course = await prisma.course.create({
      data: {
        title,
        description,
        thumbnail,
        price: price || 0,
        coachId: session.user.id,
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

    return NextResponse.json(course, { status: 201 });
  } catch (error) {
    console.error("Error creating course:", error);
    return NextResponse.json(
      { error: "강의 생성에 실패했습니다." },
      { status: 500 }
    );
  }
}

