export type CurriculumStage = {
  id: string;
  name: string;
  displayName: string;
  tagline: string;
  tag?: string;
  description: string;
  order: number;
  color: string;
  programs: CurriculumProgram[];
};

export type CurriculumProgram = {
  id: string;
  name: string;
  detail: string;
  purpose: string;
  subtopics?: string[];
};

export const CURRICULUM_STAGES: CurriculumStage[] = [
  {
    id: "stage-1",
    name: "입문",
    displayName: "처음부터 방향 잡기",
    tagline: "방향 틀리면 1년 날린다. 갈 길만 딱 정해준다.",
    tag: "추천",
    description: "전형 파악과 방향 설정",
    order: 1,
    color: "from-blue-500 to-blue-600",
    programs: [
      {
        id: "p1",
        name: "은행공채 전체 로드맵 오리엔테이션",
        detail: "2026 은행채용 일정·전형 구조 10분 만에 이해하기, 왜 나만 떨어졌을까? 합격·탈락 패턴 분석",
        purpose: "전형 전반 이해와 방향 설정",
      },
      {
        id: "p2",
        name: "왜 떨어졌나 특집",
        detail: "24년 최탈자들의 1차/최종답변 전원 복기, 당신은 무조건 1회차에 합격시킨다.",
        purpose: "최종 탈락의 모든 오답을 분석해, 당신의 첫 도전을 성공으로 만든다",
      },
      {
        id: "p3",
        name: "25년 합격전략 오리엔테이션",
        detail: "24년 은행 채용 키워드·트렌드·출제경향을 통합 분석해 개인별 로드맵 제공",
        purpose: "지원자의 자소서·경험·말투·강점 데이터를 전부 수집해 25년 준비 방향을 정확하게 잡아 한 번에 합격하는 구조 설계",
      },
      {
        id: "p4",
        name: "은행이 원하는 인재의 조건",
        detail: "2025~2026 은행 인재상 변화, 은행형 인재와 일반 기업형 인재의 차이, 면접·자소서에 녹여내는 방법",
        purpose: "합격자들과 탈락자의 차이 인지",
      },
      {
        id: "p5",
        name: "지원서 전체 구조 30분 컷",
        detail: "은행 자소서의 정답 구조, 문항별 템플릿(지원동기/직무이해/고객응대/윤리), 실제 합격자 샘플 해부",
        purpose: "자소서 방향 미리 잡기",
      },
    ],
  },
  {
    id: "stage-2",
    name: "기초",
    displayName: "직무·금융 핵심 잡기",
    tagline: "면접관이 원하는 금융 상식, 한 번에 정리",
    tag: "인기",
    description: "직무·금융 기초 확립",
    order: 2,
    color: "from-emerald-500 to-teal-600",
    programs: [
      { id: "p6", name: "면접 전체 지도(인성·직무·세일즈·PT)", detail: "은행면접 4종류의 출제 패턴", purpose: "초반부터 전체 틀 잡기" },
      { id: "p7", name: "세일즈면접 첫걸음", detail: "은행세일즈의 본질, 4단 구조", purpose: "초보자도 흐름을 바로 이해" },
      { id: "p8", name: "직무이해 기초 3종 세트", detail: "개인금융·기업금융·PB", purpose: "각 직무의 윤곽 파악" },
      { id: "p9", name: "은행 필수 금융기초 1타 강의", detail: "금리·물가·환율 3대 기본 축", purpose: "초반 학습량 최소화·효율 극대화" },
      { id: "p10", name: "금융경제 기초", detail: "금리/물가/환율/통화가치/여신/은행비즈니스 6~8회", purpose: "면접에서 바로 쓰는 금융 기초 확보" },
      { id: "p11", name: "실제 은행원 하루 따라잡기", detail: "지점 은행원의 실제 하루, 현직자 토크", purpose: "직무에 대한 막연함 해소" },
    ],
  },
  {
    id: "stage-3",
    name: "자소서",
    displayName: "3월에 그대로 제출하는 합격 자소서",
    tagline: "나만의 스토리로 서류 통과율 up",
    tag: "LIVE",
    description: "맞춤형 합격 자소서 완성",
    order: 3,
    color: "from-violet-500 to-purple-600",
    programs: [
      { id: "p12", name: "3월에 그대로 제출하는 합격 자소서 5종 풀세트", detail: "3가지 캐릭터형 자소서 맞춤 제작", purpose: "맞춤형 합격 스토리 확보" },
      { id: "p13", name: "은행 직무 찍먹 스튜디오", detail: "주요 직무를 하루 단위로 체험", purpose: "나만의 직무 컨셉 확립" },
      { id: "p14", name: "직무 기반 자소서 재설계 워크숍", detail: "확정된 직무 캐릭터에 맞춰 재구조화", purpose: "바로 제출 가능한 자소서 완성" },
      { id: "p15", name: "자소서 스크린 첨삭", detail: "오프라인 실시간 고쳐쓰기", purpose: "자소서 완성도 향상" },
      { id: "p16", name: "자소서 실전수업", detail: "은행별 자소서 분석, 문항별 템플릿", purpose: "실전 자소서 작성력 확보" },
    ],
  },
  {
    id: "stage-4",
    name: "면접",
    displayName: "면접관이 OK 누르는 답변 구조화",
    tagline: "인성·직무·세일즈·PT 한 번에 대비",
    tag: "실전",
    description: "4종 면접 전방위 대비",
    order: 4,
    color: "from-amber-500 to-orange-600",
    programs: [
      { id: "p17", name: "직무 대비 360° 면접 토크빌딩", detail: "은행·산업 이슈, 직무 역량 구조화", purpose: "직무형 답변 자동 생성 가능한 상태" },
      { id: "p18", name: "전(全)직무 커버리지 답변 빌드업", detail: "직무 간 연결논리·공통 핵심역량", purpose: "전방위 대응력 확보" },
      { id: "p19", name: "세일즈면접 실습", detail: "실시간 롤플레잉, PT 첫문장", purpose: "실전 면접 체화" },
      { id: "p20", name: "Mock Interview", detail: "인성·직무·PT·세일즈 모의면접", purpose: "실전감각 극대화" },
    ],
  },
  {
    id: "stage-5",
    name: "실전",
    displayName: "NCS 필기 한 번에 돌파",
    tagline: "매일 같이 풀어보는 실전 모의고사",
    tag: "VOD",
    description: "필기·모의고사 집중 훈련",
    order: 5,
    color: "from-rose-500 to-red-600",
    programs: [
      { id: "p21", name: "NCS 스터디윗미 실시간 캠프", detail: "매일 정해진 시간 줌 접속", purpose: "필기 합격 루틴 강제 형성" },
      { id: "p22", name: "은행 필기 실전 모의 DAY", detail: "매주 1회 60~80분 실전 모의고사", purpose: "실전 체력·시간 관리" },
      { id: "p23", name: "NCS 파이널 패스", detail: "의사소통·문제해결·수리·상황판단", purpose: "필기 직전 약점 제거" },
      { id: "p24", name: "서류 대비반", detail: "은행별 서류 포맷 분석", purpose: "서류 통과 확률 상승" },
    ],
  },
  {
    id: "stage-6",
    name: "파이널",
    displayName: "D-day 전 마지막 점검",
    tagline: "면접관 특강 + 1:1 컨설팅으로 마무리",
    tag: "마감임박",
    description: "최종 집중 준비",
    order: 6,
    color: "from-slate-600 to-slate-800",
    programs: [
      { id: "p25", name: "은행별 전략 특강", detail: "국민/신한/우리/하나/농협", purpose: "은행별 대비 강화" },
      { id: "p26", name: "면접 마라톤", detail: "2주 집중 총정리", purpose: "실전 완성 단계 돌입" },
      { id: "p27", name: "면접관 특강", detail: "실제 면접관 참여", purpose: "마지막 디테일 조정" },
      { id: "p28", name: "최종 1:1 컨설팅", detail: "예상 질문 20개, 답변 교정", purpose: "최종면접 대비" },
      { id: "p29", name: "합격자 사례 설명회", detail: "직전 기수 합격자 Q&A", purpose: "실전 인사이트 획득" },
    ],
  },
];

export const COMMUNITY_PROGRAMS: CurriculumProgram[] = [
  { id: "c1", name: "야밤 라운지 (참여형 Q&A)", detail: "주 1~2회 라방/보이스룸, 실시간 교정", purpose: "커뮤니티 활성화 및 참여 유지" },
  { id: "c2", name: "인성 커피타임", detail: "취미·지원동기 등 인성질문 녹음", purpose: "인성면접 감각 익히기" },
  { id: "c3", name: "1일 2공부 (NCS)", detail: "필기 인증, 문제풀이 공유", purpose: "필기 습관 고착화" },
];
