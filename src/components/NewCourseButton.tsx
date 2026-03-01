import Link from "next/link";
import { Session } from "next-auth";
import { prisma } from "@/lib/prisma";

async function checkUserRole(userId: string | undefined) {
  if (!userId) return false;
  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { role: true },
    });
    return user?.role === "coach" || user?.role === "admin";
  } catch {
    return false;
  }
}

export default async function NewCourseButton({
  session,
}: {
  session: Session | null;
}) {
  const canCreate = session?.user?.id
    ? await checkUserRole(session.user.id)
    : false;

  if (!canCreate) {
    return null;
  }

  return (
    <Link
      href="/courses/new"
      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
    >
      새 강의 만들기
    </Link>
  );
}

