/**
 * [Credits 및 출처 표기 수정 안내]
 * 과제 제출 전 실제 파일명, 본인 이름/팀명, 출처 URL, 라이선스 정보를 아래 항목에서 바로 수정할 수 있습니다.
 *
 * - `url`: 실제 참고 링크나 저장소 URL(예: 'https://...')을 입력하면 화면에 클릭 가능한 링크로 연결됩니다.
 * - `items` / `aiMediaCatalog`: 추가하거나 수정할 항목이 있다면 배열에 자유롭게 덧붙여 주세요.
 */

export interface CreditContributionBlock {
  id: 'my' | 'ai' | 'ai-media' | 'sources';
  number: string;
  title: string;
  englishTitle: string;
  summary: string;
  items: {
    label: string;
    detail: string;
  }[];
}

export interface AiGeneratedMediaRecord {
  id: string;
  category: string;
  assetName: string;
  /** 실제 파일 경로 또는 저장 경로 (예: './assets/hero_korean_feast.jpg') */
  filePath: string;
  purpose: string;
  badgeText: 'AI 생성물';
}

export interface ExternalSourceRecord {
  id: string;
  category: '라이브러리 · 프레임워크' | '디자인 시스템 · 가이드' | '브랜드 · 레시피 참고' | '폰트 · 아이콘';
  name: string;
  description: string;
  /** [수정 위치] 실제 출처 URL이나 공식 문서 주소를 입력/수정하세요 */
  url: string;
  licenseNote: string;
}

/** 1. 내가 한 일 / 2. AI가 한 일 / 3. AI 생성물 안내 / 4. 남의 것의 출처 */
export const CREDIT_SECTIONS: CreditContributionBlock[] = [
  {
    id: 'my',
    number: '01',
    title: '내가 한 일',
    englishTitle: 'My Contribution',
    summary:
      '밥고리즘의 핵심 기획 의도와 사용자 경험 흐름을 설계하고, 실제 브랜드 메뉴 데이터 큐레이션 및 최종 결과물 검수·배포를 주도했습니다.',
    items: [
      {
        label: '서비스 기획 및 UX 설계',
        detail: '‘속 편한 식단’ 체질 필터, 사먹기/해먹기(냉털) 듀얼 모드, 10초 결정 장애 타이머 및 이모지 감정 선택기 기획',
      },
      {
        label: '메뉴 및 레시피 데이터 구성',
        detail: '외식·배달 브랜드 메뉴 50종 선정 및 냉털 자취 집밥 레시피 20종 정리·검증',
      },
      {
        label: '메뉴 QA 및 배포 검수',
        detail: '룰렛 스크롤 및 당첨 이미지 표시, 다중 조건 필터링 동작 QA 테스트 및 최종 검수·배포',
      },
    ],
  },
  {
    id: 'ai',
    number: '02',
    title: 'AI가 한 일',
    englishTitle: 'AI Contribution',
    summary:
      'Google AI Studio를 기반으로 프론트엔드 프로토타입 코드를 생성·리팩토링하고, 필터링·룰렛·타이머 인터랙션 로직 구현을 보조했습니다.',
    items: [
      {
        label: '프로토타입 코드 생성 및 리팩토링',
        detail: 'React, TypeScript, Tailwind CSS 기반 컴포넌트 구조 설계 및 UI 일관성 리팩토링',
      },
      {
        label: '추천·필터·타이머 인터랙션 구현',
        detail: '다중 조건 필터링, 캔버스 정밀 회전 룰렛, 냉털 재료 매칭 로직 및 10초 카운트다운 팝업 구현',
      },
      {
        label: '콘텐츠 초안 및 카피 확장 보조',
        detail: '메뉴별 영양·위장 편안함 안내 문구, 5분 자취 레시피 단계별 가이드 및 Credits 문서화 지원',
      },
    ],
  },
  {
    id: 'ai-media',
    number: '03',
    title: 'AI로 만든 이미지 및 미디어 표시',
    englishTitle: 'AI-Generated Media',
    summary:
      '서비스 내 모든 AI 생성 음식 이미지에는 ‘AI 생성물’ 표기를 적용하여 제작 주체를 투명하게 구분했습니다.',
    items: [
      {
        label: '대표 히어로 이미지',
        detail: '정갈한 한식 한 상 비주얼을 생성형 AI로 제작하여 메인 히어로 영역에 활용 (AI 생성물 표기)',
      },
      {
        label: '외식·배달 브랜드 메뉴 50종 이미지',
        detail: '각 음식 브랜드의 실제 메뉴 특징을 반영해 생성형 AI로 제작한 4:3 스튜디오 음식 사진 (AI 생성물 표기)',
      },
      {
        label: '별도 사운드·영상 미사용 안내',
        detail: '외부 사운드나 영상 미디어는 별도로 포함하지 않고 정적 푸드 이미지 자산만 활용',
      },
    ],
  },
  {
    id: 'sources',
    number: '04',
    title: '남의 것의 출처',
    englishTitle: 'External Sources & Attribution',
    summary:
      '프로젝트에 활용한 오픈소스 라이브러리, 디자인 시스템 레퍼런스, 폰트, 외부 브랜드 정보의 출처와 라이선스를 아래와 같이 밝힙니다.',
    items: [
      {
        label: '오픈소스 UI 및 라이브러리',
        detail: 'React, Vite, Tailwind CSS, Lucide React 아이콘, Canvas Confetti 효과 라이브러리 활용',
      },
      {
        label: '디자인 시스템 및 스타일 가이드',
        detail: 'Apple 갤러리 미학을 참고한 첨부 DESIGN.md 라이트/다크 교차 캔버스 및 타이포그래피 체계 적용',
      },
      {
        label: '외부 브랜드·메뉴·폰트 정보',
        detail: '국내 외식·배달 브랜드 공식 메뉴명·영양 정보 참고 및 시스템 폰트(SF Pro) · Google Fonts(Inter/Pretendard) 사용',
      },
    ],
  },
];

/** [수정 위치] AI로 생성한 주요 이미지·미디어 목록 (실제 파일명·경로 수정 가능) */
export const AI_GENERATED_MEDIA_LIST: AiGeneratedMediaRecord[] = [
  {
    id: 'ai-hero',
    category: '히어로 아트워크',
    assetName: '정갈한 한식 한 상 메인 비주얼',
    filePath: '/src/assets/images/hero_korean_feast_1794209564929.jpg',
    purpose: '메인 히어로 섹션 대표 음식 이미지',
    badgeText: 'AI 생성물',
  },
  {
    id: 'ai-brands-50',
    category: '브랜드 메뉴 50종',
    assetName: '한식·양식·중식·일식·분식·아시안·패스트푸드 50개 전용 썸네일',
    filePath: '/src/assets/images/brand_*.jpg · dish_*.jpg',
    purpose: '추천 스테이지, 메뉴 카드, 룰렛 당첨 카드 표시용',
    badgeText: 'AI 생성물',
  },
];

/** [수정 위치] 사용한 외부 라이브러리, 디자인 참고, 브랜드·폰트·사운드 출처 URL 관리 */
export const EXTERNAL_SOURCES_LIST: ExternalSourceRecord[] = [
  {
    id: 'src-tailwind',
    category: '라이브러리 · 프레임워크',
    name: 'Tailwind CSS / React / Vite',
    description: '반응형 레이아웃 스타일링 및 SPA 컴포넌트 아키텍처 구축',
    // [수정 위치] 공식 문서 링크 확인 또는 변경
    url: 'https://tailwindcss.com',
    licenseNote: 'MIT License',
  },
  {
    id: 'src-lucide',
    category: '라이브러리 · 프레임워크',
    name: 'Lucide React & Canvas Confetti',
    description: 'UI 인터랙션 아이콘 세트 및 메뉴 확정 축하 컨페티 애니메이션',
    // [수정 위치] 공식 문서 링크 확인 또는 변경
    url: 'https://lucide.dev',
    licenseNote: 'ISC / MIT License',
  },
  {
    id: 'src-design-md',
    category: '디자인 시스템 · 가이드',
    name: 'DESIGN.md (Editorial Light & Dark Surface System)',
    description: '순백(#ffffff)·파치먼트(#f5f5f7)·다크 타일(#272729) 교차 캔버스 및 Action Blue(#0066cc) 디자인 토큰 참고',
    // [수정 위치] 참고한 가이드 문서 링크 또는 파일 경로 입력
    url: './public/assets/aistudio/DESIGN_83fbc614.md',
    licenseNote: '프로젝트 디자인 레퍼런스',
  },
  {
    id: 'src-fonts',
    category: '폰트 · 아이콘',
    name: 'SF Pro (System) · Google Fonts (Inter / Pretendard)',
    description: '가변 산세리프 디스플레이 및 본문 가독성 타이포그래피',
    // [수정 위치] 실제 사용한 폰트 출처 URL 입력
    url: 'https://fonts.google.com',
    licenseNote: 'SIL Open Font License (OFL)',
  },
  {
    id: 'src-brands',
    category: '브랜드 · 레시피 참고',
    name: '국내 주요 외식·배달 브랜드 메뉴 정보 (50종) & 자취 레시피',
    description: '명동교자, 엽기떡볶이, 롤링파스타, 미분당, 아비꼬, 포메인 등 공식 메뉴명 및 표준 영양 정보 참고 (사운드 미사용)',
    // [수정 위치] 참고한 외부 데이터·이미지·사운드 출처 URL이 있다면 아래에 입력하세요
    url: 'https://www.google.com',
    licenseNote: '각 브랜드 상표권은 해당 권리자에 귀속됨',
  },
];
