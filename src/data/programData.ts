import { ProgramTrack, Trainer, FAQItem } from "../types";

export const STORY_HIGHLIGHTS = [
  {
    id: "tech",
    title: "REAL-TIME AI FEEDBACK",
    titleKo: "AI 모션 피드백 시스템",
    desc: "모션 캡처 카메라와 인공지능 분석기가 장착된 연습실에서 춤의 정밀도, 각도, 제스처를 실시간으로 교정받습니다. 미래형 아이돌 트레이닝의 정수를 경험해보세요.",
    num: "01"
  },
  {
    id: "vocal",
    title: "VIRTUAL STUDIO RECORDING",
    titleKo: "버추얼 스튜디오 음원 녹음",
    desc: "메이저 기획사 스펙의 64채널 레코딩 및 AI 오토튠 튜닝 시스템을 지원합니다. 초보자도 단 2시간 만에 빌보드 스타일의 하이엔드 음원을 완성합니다.",
    num: "02"
  },
  {
    id: "style",
    title: "CYBERPUNK VISUAL STYLING",
    titleKo: "비주얼 & 메이크업 디렉팅",
    desc: "K-Pop 최전선의 전문 스타일리스트 팀이 제안하는 맞춤 콘셉트. Y2K 레트로, 다크 테크웨어, 하이퍼 팝 등 한계 없는 스타일에 도전하고 프로필을 완성하세요.",
    num: "03"
  }
];

export const PROGRAM_TRACKS: ProgramTrack[] = [
  // --- K-Pop Culture Experience Programs (5-1, 5-2, 5-3) ---
  {
    id: "culture-4n5d",
    title: "4박 5일 K-Pop 문화체험",
    subtitle: "안무 & 보컬 집중 특강과 서울 핵심 문화 탐방",
    description: "3일간 매일 안무 수업 2시간, 보컬 수업 2시간 집중 훈련. 남산타워, 홍대거리, 인사동거리 가이드 투어 및 태권도 체험, 김밥 만들기가 포함되어 있습니다. 마지막 날은 배운 곡을 실제 대형 공연장에서 발표하고 4K 개인 편집 비디오를 전송받는 미션이 수행됩니다.",
    tag: "POPULAR TOUR",
    highlights: [
      "매일 4시간 안무 및 보컬 전문 집중 레슨 (3일간 총 12시간)",
      "남산타워, 홍대거리, 인사동거리 등 서울 핵심 랜드마크 탐방",
      "전통 태권도 체험 & K-푸드 김밥 만들기 특별 쿠킹 세션",
      "최종일 실제 전문 공연장 발표회 및 4K 무대 편집영상 제공"
    ],
    duration: "4박 5일 (4N 5D)",
    level: "All Levels",
    price: "₩1,800,000",
    badgeColor: "bg-brand-lime text-brand-dark",
    accentColor: "border-brand-lime hover:shadow-[8px_8px_0px_0px_#b4ff00]"
  },
  {
    id: "culture-5n6d",
    title: "5박 6일 K-Pop 프리미엄 투어",
    subtitle: "5-1 서울투어 + 3대 연예 기획사 굿즈샵 및 KBS 방송국 전격 견학",
    description: "5-1 코스의 알찬 안무·보컬 훈련과 서울 문화 탐방 혜택을 기본으로 제공하며, 추가적으로 국내 3대 기획사(YG, SM, HYBE 중 한 곳)의 대표 굿즈 스토어 방문 및 실제 KBS 방송국 공개 생방송 스튜디오와 내부 역사 박물관 전용 도슨트 투어가 연동 추가됩니다.",
    tag: "PREMIUM TOUR",
    highlights: [
      "5-1 문화체험 프로그램 기본 혜택 전량 포함",
      "대형 연예 기획사(YG, SM, HYBE 중 한 곳) 공식 브랜드 굿즈샵 투어",
      "KBS 방송국 실제 촬영 현장 및 공개홀 역사 체험관 특별 견학",
      "공연 발표회 라이브 4K 마스터 직캠 및 하이라이트 쇼츠 비디오 제공"
    ],
    duration: "5박 6일 (5N 6D)",
    level: "All Levels",
    price: "₩2,200,000",
    badgeColor: "bg-brand-pink text-white",
    accentColor: "border-brand-pink hover:shadow-[8px_8px_0px_0px_#ff007a]"
  },
  {
    id: "culture-6n7d",
    title: "6박 7일 K-Pop 아이돌 풀메이크오버",
    subtitle: "5-2 프리미엄 혜택 + 청담동 유명 살롱 헤메 케어 & 1:1 프로 사진작가 화보 촬영",
    description: "kpop route 최고급 VIP 시그니처 코스. 5-2의 댄스·보컬 훈련 및 투어를 완벽히 커버하고, K-Pop 메이저 아이돌을 전담 조율하는 청담동 뷰티 살롱 헤어·메이크업 연출, 패션 매거진 전속 유명 포토그래퍼의 1:1 밀착 화보 디렉팅 촬영 세션이 포함된 인생작 완성 패키지입니다.",
    tag: "VIP LUXURY",
    highlights: [
      "5-2 프리미엄 서울 및 방송국 투어 혜택 전량 포함",
      "메이저 아이돌 전담 청담동 전문 살롱 헤어 및 메이크업 풀케어",
      "유명 사진작가와의 1:1 컨셉 디렉팅 및 프로필 자켓 화보 촬영",
      "정밀 리터칭 화보 5종 고화질 디지털 본 및 액자 실물 패키지 증정"
    ],
    duration: "6박 7일 (6N 7D)",
    level: "All Levels",
    price: "₩2,600,000",
    badgeColor: "bg-brand-accent text-brand-bg",
    accentColor: "border-brand-accent hover:shadow-[8px_8px_0px_0px_#ff4d00]"
  },
  // --- Short-term One-Day Classes (6-1, 6-2, 6-3 with 2x Pricing) ---
  {
    id: "stage-debut",
    title: "ONE-DAY DEBUT TRACK",
    subtitle: "하루 만에 완성하는 메이저 데뷔 루키 체험",
    description: "K-Pop 아이돌의 핵심 과정을 완벽하게 압축했습니다. 댄스/보컬 특강부터 정밀 음원 레코딩, 버추얼 스튜디오 촬영까지 올인원으로 즐기는 최인기 입문 코스입니다.",
    tag: "ONE-DAY CLASS",
    highlights: [
      "2시간 초단기 안무 & 보컬 핵심 클리닉",
      "개인 파트 스튜디오 보컬 녹음 & 음원 믹싱",
      "시그니처 가상 스테이지 데뷔 영상 촬영"
    ],
    duration: "4 Hours (1 Day)",
    level: "All Levels",
    price: "₩380,000",
    badgeColor: "bg-brand-accent text-brand-bg",
    accentColor: "border-brand-accent hover:shadow-[8px_8px_0px_0px_#ff4d00]"
  },
  {
    id: "visual-star",
    title: "VISUAL CONCEPT ARCHIVE",
    subtitle: "프로페셔널 스타일링 & 오피셜 화보 촬영",
    description: "K-Pop 비주얼 디렉션의 극치. 전문 아티스트의 메이크업, 헤어 피스 디렉팅 후, 역동적인 미래 테마 백드롭 스튜디오에서 영구히 소장할 인생 화보를 남깁니다.",
    tag: "ONE-DAY CLASS",
    highlights: [
      "기획사 수준의 정밀 퍼스널 스타일링 진단",
      "글램 테크 & 네온 컨셉 메이크업 디렉션",
      "A컷 정밀 리터칭 프로필 화보 3종 제공"
    ],
    duration: "3 Hours (1 Day)",
    level: "All Levels",
    price: "₩500,000",
    badgeColor: "bg-brand-pink text-white",
    accentColor: "border-brand-pink hover:shadow-[8px_8px_0px_0px_#ff007a]"
  },
  {
    id: "pro-incubator",
    title: "PRO TRAINEE BOOTCAMP",
    subtitle: "기획사 공식 오디션 연계 집중 마스터 코스",
    description: "JuneEnt 및 산하 레이블 공식 오디션 통과를 목표로 하는 인텐시브 코스입니다. 전담 트레이너들의 1:1 심층 피드백과 최종 오디션 필름 아카이빙을 제공합니다.",
    tag: "ONE-DAY CLASS",
    highlights: [
      "JuneEnt 수석 안무/보컬 디렉터 1:1 트레이닝",
      "실전 모의 오디션 및 개인별 밀착 심사 피드백",
      "오디션 제출용 데모 릴 비디오(4K) 제작"
    ],
    duration: "2 Days (Weekend)",
    level: "Intermediate",
    price: "₩960,000",
    badgeColor: "bg-brand-lime text-brand-dark",
    accentColor: "border-brand-lime hover:shadow-[8px_8px_0px_0px_#b4ff00]"
  }
];

export const TRAINERS: Trainer[] = [
  {
    id: "kang",
    name: "강태준",
    englishName: "Taejun Kang",
    role: "PERFORMANCE DIRECTOR",
    quote: "안무는 동작의 춤선 뿐 아니라 카메라의 렌즈를 꿰뚫어보는 눈빛과 실시간 몰입감에서 시작됩니다.",
    background: [
      "JuneEnt 퍼포먼스 기획단 총괄 팀장",
      "前 YG Entertainment 전속 백업 & 트레이너",
      "글로벌 보이그룹 메이저 댄스 브레이크 안무 디렉팅",
      "AI 모션 캡처 센서링 안무 코레오그래퍼 특허 보유"
    ],
    imagePrompt: "portrait_taejun_kang",
    color: "brand-accent"
  },
  {
    id: "yoon",
    name: "윤시아",
    englishName: "Sia Yoon",
    role: "VOCAL & LYRIC PRODUCER",
    quote: "마이크 앞에서 당신 고유의 공기감과 음색을 찾아내 극대화하는 것, 그것이 가장 미래적인 디렉팅입니다.",
    background: [
      "kpop route 보컬 트레이닝 디렉터",
      "SM / JYP 다수 소속 아티스트 가이드 및 보컬 코칭",
      "Mnet 오디션 프로그램 메인 발성 트레이너",
      "디지털 음원 보정 및 서라운드 하모니 레코딩 스페셜리스트"
    ],
    imagePrompt: "portrait_sia_yoon",
    color: "brand-pink"
  },
  {
    id: "cloe",
    name: "클로이 킴",
    englishName: "Chloe Kim",
    role: "VISUAL & STYLING DIRECTOR",
    quote: "스타일링은 껍데기를 입히는 게 아닙니다. 당신 안의 가장 대담하고 파격적인 자아를 밖으로 폭발시키는 일이죠.",
    background: [
      "kpop route 수석 비주얼 크리에이티브 디렉터",
      "K-Pop 유수 매거진 커버 화보 패션 디렉션 총괄",
      "미래형 메탈릭 & 네온 하이퍼팝 드레스코드 컨설팅",
      "버추얼 아이돌 프로젝트 버추얼 메이크업 디렉터"
    ],
    imagePrompt: "portrait_chloe_kim",
    color: "brand-lime"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "q1",
    question: "춤과 노래가 전혀 처음인데 체험 프로그램에 참가해도 되나요?",
    answer: "물론입니다! kpop route의 One-Day 프로그램은 입문자 친화적인 'All Levels' 코스입니다. 실시간 AI 피드백 튜터와 전문 디렉터가 수강생의 현재 눈높이에 정확히 맞춰 맞춤형으로 춤선을 교정하고, 보컬 또한 오토튠 스튜디오 기술을 통해 누구나 매끄럽고 프로페셔널한 데뷔 음원을 녹음할 수 있게 지원해 드립니다."
  },
  {
    id: "q2",
    question: "체험 후 녹음한 음원과 댄스 비디오는 어떻게 수령하나요?",
    answer: "모든 보컬 음원 파일(MP3/WAV) 및 모션 스테이지 4K 댄스 비디오는 체험 종료 후 24시간 이내에 전용 다운로드 링크를 통해 디지털 패키지로 발송됩니다. 원하실 경우 SNS에 바로 업로드할 수 있는 숏폼 세로 포맷(9:16)도 무료로 제공합니다."
  },
  {
    id: "q3",
    question: "외국인 친구와 함께 가고 싶습니다. 영어/중국어/일어 지원이 되나요?",
    answer: "kpop route는 글로벌 문화 허브입니다. 모든 트레이닝 하드웨어는 다국어 음성 안내를 지원하며, 글로벌 비즈니스가 능통한 다국어 디렉터들이 상주하여 실시간 통역(영어, 일본어, 중국어)을 제공하므로 걱정 없이 전 세계 친구들과 함께 참여하실 수 있습니다."
  },
  {
    id: "q4",
    question: "JuneEnt 공식 연습생 오디션 기회도 부여되나요?",
    answer: "네! 'Pro Trainee Bootcamp' 수강생 분들에게는 체험 마지막 날 JuneEnt 캐스팅 디렉터들이 참석하는 실전 모의 오디션 오디팅 기회를 가집니다. 여기서 탁월한 역량이나 가능성을 증명하신 분들은 JuneEnt 소속 연습생 오디션 최종 면접으로 다이렉트 추천 자격을 취득하게 됩니다."
  }
];
