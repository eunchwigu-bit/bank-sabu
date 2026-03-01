const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  // 먼저 코치 역할을 가진 사용자가 있는지 확인
  let coach = await prisma.user.findFirst({
    where: { role: "coach" },
  });

  // 코치가 없으면 첫 번째 사용자를 코치로 만들거나, 새로 생성
  if (!coach) {
    const firstUser = await prisma.user.findFirst();
    if (firstUser) {
      coach = await prisma.user.update({
        where: { id: firstUser.id },
        data: { role: "coach" },
      });
      console.log("기존 사용자를 코치로 변경:", coach.id);
    } else {
      // 테스트용 코치 생성
      coach = await prisma.user.create({
        data: {
          email: "coach@example.com",
          name: "은행권 전문 코치",
          role: "coach",
        },
      });
      console.log("새 코치 생성:", coach.id);
    }
  }

  // 강의 생성
  const course = await prisma.course.create({
    data: {
      title: "은행반 6기 12주차 - 시나리오 과제 피드백",
      description: "은행 면접 시나리오 과제에 대한 상세한 피드백과 개선 방안을 제시하는 강의입니다.",
      price: 0, // 무료
      coachId: coach.id,
    },
  });

  console.log("강의 생성 완료:", course.id);

  // 영상 추가
  const video = await prisma.video.create({
    data: {
      title: "12주차 시나리오 과제 피드백",
      description: "시나리오 과제에 대한 상세 피드백",
      url: "/videos/12주차_시나리오_과제_피드백.mp4",
      order: 1,
      courseId: course.id,
    },
  });

  console.log("영상 추가 완료:", video.id);
  console.log("\n✅ 강의 업로드 완료!");
  console.log("강의 ID:", course.id);
  console.log("강의 URL: http://localhost:3000/courses/" + course.id);
}

main()
  .catch((e) => {
    console.error("에러 발생:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

