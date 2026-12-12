import { FoodItem } from './foodData.ts';


export interface StomachProfile {
  isStomachFriendly: boolean;
  flourFree: boolean;
  caffeineFree: boolean;
  lowIrritant: boolean;
  comfortScore: number;
  stomachNote: string;
}

export interface SoloRecipe5Min {
  title: string;
  cookTime: string;
  difficulty: '초간단' | '보통';
  savingAmount: number;
  ingredients: string[];
  steps: string[];
  chefTip: string;
}

export interface FoodExtras {
  stomachProfile: StomachProfile;
  recipe5Min: SoloRecipe5Min;
}

export interface EmojiMoodOption {
  id: string;
  emoji: string;
  label: string;
  sublabel: string;
  preset: {
    stomachFriendlyOnly?: boolean;
    excludeSpicy?: boolean;
    excludeFlour?: boolean;
    excludeHeavy?: boolean;
    situations?: string[];
    categories?: string[];
    spiciness?: number[];
  };
}

export const EMOJI_MOOD_OPTIONS: EmojiMoodOption[] = [
  {
    id: 'stomach_care',
    emoji: '🤢',
    label: '속이 더부룩해요',
    sublabel: '밀가루·자극 배제 속 편한 식단',
    preset: {
      stomachFriendlyOnly: true,
      excludeSpicy: true,
      excludeFlour: true,
      excludeHeavy: true,
      situations: [],
      categories: [],
      spiciness: [],
    },
  },
  {
    id: 'stress_fire',
    emoji: '🤯',
    label: '스트레스 폭발',
    sublabel: '화끈한 매운맛 & 바삭한 쾌감',
    preset: {
      stomachFriendlyOnly: false,
      excludeSpicy: false,
      excludeFlour: false,
      excludeHeavy: false,
      situations: ['스트레스해소'],
      categories: [],
      spiciness: [2, 3],
    },
  },
  {
    id: 'rainy_cozy',
    emoji: '🌧️',
    label: '비 오고 센치함',
    sublabel: '따끈한 국물이나 바삭한 전',
    preset: {
      stomachFriendlyOnly: false,
      excludeSpicy: false,
      excludeFlour: false,
      excludeHeavy: false,
      situations: ['비오는날'],
      categories: [],
      spiciness: [],
    },
  },
  {
    id: 'lazy_quick',
    emoji: '😴',
    label: '입맛 없고 귀찮음',
    sublabel: '5분 컷 간편식 & 가성비 한 끼',
    preset: {
      stomachFriendlyOnly: false,
      excludeSpicy: false,
      excludeFlour: false,
      excludeHeavy: false,
      situations: ['빠른한끼'],
      categories: [],
      spiciness: [],
    },
  },
  {
    id: 'happy_date',
    emoji: '🥳',
    label: '기분 최고 · 데이트',
    sublabel: '분위기 있는 양식 & 프리미엄 초밥',
    preset: {
      stomachFriendlyOnly: false,
      excludeSpicy: false,
      excludeFlour: false,
      excludeHeavy: false,
      situations: ['데이트분위기'],
      categories: [],
      spiciness: [],
    },
  },
  {
    id: 'clean_fit',
    emoji: '💪',
    label: '가벼운 식단 관리',
    sublabel: '고단백 · 부담 적은 깔끔 밸런스',
    preset: {
      stomachFriendlyOnly: false,
      excludeSpicy: false,
      excludeFlour: false,
      excludeHeavy: true,
      situations: ['가벼운식단'],
      categories: [],
      spiciness: [],
    },
  },
];

export const LIVE_TICKER_ITEMS = [
  { label: '속 편한 식단 1위', menu: '미분당 · 차돌 양지 힘줄 쌀국수', meta: '밀가루 없음 · 편안함 97점' },
  { label: '5분 자취 레시피 인기', menu: '배떡 스타일 · 우유 로제 떡볶이', meta: '배달비 포함 ₩11,500 절약' },
  { label: '비 오는 날 최다 선택', menu: '명동교자 · 진한 닭육수 칼국수', meta: '따뜻한 닭 사골 육수' },
  { label: '가벼운 고단백 픽', menu: '포케올데이 · 생연어 아보카도', meta: '490 kcal · 단백질 34g' },
  { label: '오늘의 추천 픽', menu: '멘야하나비 · 원조 나고야 마제소바', meta: '오이메시 밥 비벼먹기 완성' },
  { label: '위장 케어 추천', menu: '포메인 · 프리미엄 소고기 쌀국수', meta: '100% 햅쌀면 · 맑은 육수' },
];

export const FOOD_EXTRAS: Record<string, FoodExtras> = {
  yeopdduk: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 22,
      stomachNote: '강한 캡사이신과 밀떡 조합으로 위장이 민감한 날엔 피하거나 착한맛 + 계란찜을 곁들이세요.',
    },
    recipe5Min: {
      title: '5분 컷 전자레인지 치즈 매운떡볶이',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 10500,
      ingredients: ['떡볶이 떡 200g', '사각어묵 2장', '고추장 1.5큰술', '고춧가루 1큰술', '설탕 1큰술', '다진마늘 0.5큰술', '모짜렐라 치즈 한 줌'],
      steps: [
        '깊은 내열 용기에 물에 헹군 떡, 자른 어묵, 양념장과 물 150ml를 모두 넣고 잘 풀어줍니다.',
        '랩을 씌워 구멍을 2~3개 뚫은 뒤 전자레인지에서 3분 30초간 돌립니다.',
        '모짜렐라 치즈를 수북히 올리고 1분 30초만 더 녹여주면 엽떡 부럽지 않은 한 그릇 완성!',
      ],
      chefTip: '카레가루 1/3티스푼과 후추를 톡톡 추가하면 브랜드 특유의 감칠맛이 살아납니다.',
    },
  },
  baedduk_rose: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 42,
      stomachNote: '고추장과 유지방이 섞인 꾸덕한 로제 소스로 과식 시 더부룩할 수 있습니다.',
    },
    recipe5Min: {
      title: '생크림 없이 우유+체다치즈로 만드는 배떡 로제',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 8500,
      ingredients: ['밀떡(또는 떡국떡) 200g', '우유 200ml', '슬라이스 체다치즈 2장', '고추장 1큰술', '베이컨 2줄'],
      steps: [
        '팬에 잘게 썬 베이컨을 1분간 볶아 기름을 내고 물 50ml와 떡을 넣어 익힙니다.',
        '우유 200ml, 고추장 1큰술, 설탕 0.5큰술을 넣고 중불에서 2분간 저어가며 졸입니다.',
        '불을 끄기 직전 체다치즈 2장을 녹여 꾸덕한 로제 농도를 맞춰 완성합니다.',
      ],
      chefTip: '비엔나 소시지를 칼집 내어 함께 볶으면 식감과 짭조름함이 배가 됩니다.',
    },
  },
  sinjeon_tteokbokki: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 30,
      stomachNote: '후추와 카레 향신료 자극이 강하므로 속이 쓰릴 때는 피하는 편이 좋습니다.',
    },
    recipe5Min: {
      title: '카레향 가득 신전 스타일 국물 떡볶이',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 5500,
      ingredients: ['밀떡 200g', '카레가루 0.5큰술', '고추장 1큰술', '고춧가루 1큰술', '설탕 1.5큰술', '후추 톡톡'],
      steps: [
        '냄비에 물 250ml와 고추장, 고춧가루, 설탕, 카레가루를 넣고 먼저 팔팔 끓입니다.',
        '물에 불린 밀떡을 넣고 중불에서 국물이 자작해질 때까지 3분간 저어줍니다.',
        '마지막에 후추를 넉넉히 5번 톡톡 뿌려 알싸한 향을 살려냅니다.',
      ],
      chefTip: '치즈 1장을 올리고 참치마요 김밥이나 삼각김밥을 국물에 찍어 드세요.',
    },
  },
  cheongnyeon_dabang: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 35,
      stomachNote: '차돌 기름과 매운 양념이 결합되어 야식 직후 수면 시 부담될 수 있습니다.',
    },
    recipe5Min: {
      title: '대패삼겹/우삼겹 올린 즉석 차돌 떡볶이',
      cookTime: '6분',
      difficulty: '초간단',
      savingAmount: 12000,
      ingredients: ['떡볶이 떡 200g', '대패우삼겹 100g', '양배추 한 줌', '고추장 1.5큰술', '간장 1큰술', '올리고당 1.5큰술'],
      steps: [
        '팬에 우삼겹을 먼저 1분간 바싹 구워 별도 접시에 덜어둡니다.',
        '고기 기름이 남은 팬에 양배추, 떡, 물 250ml, 양념을 넣고 3분간 바글바글 끓입니다.',
        '접시에 담고 구워둔 차돌박이와 파채를 수북이 올려 마무리합니다.',
      ],
      chefTip: '감자튀김에 마요네즈+버터+갈릭솔트를 살짝 섞어 곁들이면 완벽한 세트 재현!',
    },
  },
  rolling_pasta: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: true,
      comfortScore: 56,
      stomachNote: '매운맛은 없지만 밀가루 면과 크림 유제품 비중이 높아 유당불내증이 있다면 주의하세요.',
    },
    recipe5Min: {
      title: '5분 원팬 트러플 크림 버섯 파스타',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 6500,
      ingredients: ['스파게티면(또는 얇은 면) 1인분', '양송이/새송이 버섯 3개', '우유 200ml', '슬라이스 치즈 1장', '버터 1조각', '후추'],
      steps: [
        '끓는 물에 소금 한 꼬집을 넣고 면을 4분간 삶거나 미리 불린 면을 준비합니다.',
        '팬에 버터와 얇게 썬 버섯을 1분 볶다가 우유와 치즈를 넣고 2분간 농도를 냅니다.',
        '면과 면수 2큰술을 넣고 1분간 윤기 나게 버무린 뒤 트러플 오일(또는 들기름 2방울)로 향을 더합니다.',
      ],
      chefTip: '자취방에 트러플 오일이 없다면 버섯을 바짝 노릇하게 볶아 감칠맛을 극대화하세요.',
    },
  },
  outback_toowoomba: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 44,
      stomachNote: '고열량·고지방 크림 파스타이므로 소화가 느린 분은 양을 조절해 드세요.',
    },
    recipe5Min: {
      title: '신라면/파스타로 5분 아웃백 투움바 만들기',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 21000,
      ingredients: ['페투치니(또는 라면사리) 1개', '우유 250ml', '체다치즈 2장', '냉동 새우 5마리', '다진마늘 0.5큰술', '고춧가루 0.5큰술'],
      steps: [
        '팬에 버터(또는 식용유)를 두르고 마늘과 해동한 새우를 1분간 노릇하게 볶습니다.',
        '우유 250ml, 라면스프 1/3봉(또는 치킨스톡+고춧가루), 체다치즈 2장을 넣고 끓입니다.',
        '삶은 면을 넣고 소스가 면에 꾸덕하게 코팅될 때까지 2분간 졸여 완성합니다.',
      ],
      chefTip: '모닝빵을 에어프라이어에 2분 구워 소스에 찍어 먹으면 부시맨 브레드 기분까지 낼 수 있어요.',
    },
  },
  pasta_mara_seoga: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: true,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 52,
      stomachNote: '밀가루는 없지만 구운 돼지고기와 기름진 필라프가 포함되어 가벼운 편은 아닙니다.',
    },
    recipe5Min: {
      title: '5분 목살 스테이크 & 계란 볶음밥 한상',
      cookTime: '6분',
      difficulty: '보통',
      savingAmount: 17000,
      ingredients: ['목살 구이용 150g', '즉석밥 1공기', '계란 1개', '스테이크 소스(또는 굴소스+케첩)', '대파 조금'],
      steps: [
        '센 불 팬에 칼집 낸 목살을 앞뒤 2분씩 바짝 구워 레스팅 후 먹기 좋게 썹니다.',
        '고기 기름이 남은 팬에 대파와 즉석밥을 볶다 굴소스 1큰술을 넣어 필라프를 만듭니다.',
        '큰 접시에 고기, 볶음밥, 반숙 계란후라이, 집에 있는 채소를 나란히 담아 완성합니다.',
      ],
      chefTip: '스테이크 소스 2큰술 + 설탕 반 작은술 + 물 1큰술을 팬에 살짝 끓여 부으면 레스토랑 맛 완성.',
    },
  },
  dominos_pizza: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 34,
      stomachNote: '정제 밀가루 도우와 다량의 모짜렐라 치즈로 인해 위산 역류나 더부룩함을 유발할 수 있습니다.',
    },
    recipe5Min: {
      title: '또띠아로 5분 슈림프 치즈 씬피자',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 24000,
      ingredients: ['또띠아 1장', '토마토소스(또는 케첩) 2큰술', '냉동 새우 6마리', '모짜렐라 치즈 듬뿍', '옥수수 콘 2큰술'],
      steps: [
        '또띠아 위에 토마토소스를 얇게 펴 바르고 치즈와 옥수수, 데친 새우를 올립니다.',
        '에어프라이어 180도에서 4~5분(또는 약불 프라이팬 뚜껑 덮고 4분) 치즈가 녹을 때까지 굽습니다.',
        '마요네즈와 다진 마늘, 꿀을 섞은 즉석 갈릭 디핑 소스와 함께 즐깁니다.',
      ],
      chefTip: '새우는 키친타월로 물기를 꽉 제거해야 도우가 눅눅해지지 않습니다.',
    },
  },
  pizza_alvolo: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 45,
      stomachNote: '흑미 도우를 사용해 일반 피자보다 속이 덜 부담스럽지만 치즈·밀가루 함량은 높은 편입니다.',
    },
    recipe5Min: {
      title: '식빵 4조각 모자이크 어깨피자 토스트',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 20000,
      ingredients: ['식빵 2장', '모짜렐라 치즈', '옥수수 콘/고구마무스/베이컨 등 냉장고 자투리', '케첩 또는 마요네즈'],
      steps: [
        '식빵에 소스를 바른 뒤 4등분 구역별로 옥수수, 햄, 양파, 감자 등 다른 토핑을 올립니다.',
        '모짜렐라 치즈를 넉넉히 덮어 에어프라이어 180도에 4분간 굽습니다.',
        '먹기 좋게 사각형으로 컷팅해 골라 먹는 재미를 살립니다.',
      ],
      chefTip: '식빵 테두리에 꿀을 살짝 발라 구우면 디저트처럼 바삭한 크러스트가 됩니다.',
    },
  },
  gopizza: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 40,
      stomachNote: '1인분으로 양 조절이 가능해 과식을 막아주지만 밀가루·치즈 부담은 있습니다.',
    },
    recipe5Min: {
      title: '만두피(또는 또띠아) 1인 페퍼로니 피자',
      cookTime: '4분',
      difficulty: '초간단',
      savingAmount: 9500,
      ingredients: ['또띠아 1장', '비엔나소시지(또는 슬라이스 햄)', '케첩+마요네즈', '모짜렐라 치즈'],
      steps: [
        '또띠아에 케첩 2스푼을 바르고 치즈, 얇게 썬 소시지를 올립니다.',
        '프라이팬 약불에 뚜껑을 덮어 치즈가 녹고 바닥이 바삭해질 때까지 4분 익힙니다.',
        '반으로 접어 타원형 화덕 피자처럼 들고 한입에 베어 뭅니다.',
      ],
      chefTip: '오레가노나 파슬리, 핫소스를 톡톡 뿌리면 화덕피자 풍미가 살아납니다.',
    },
  },
  bbq_olive: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 28,
      stomachNote: '밀가루 튀김옷과 기름기가 많아 역류성 식도염이나 소화불량 시 피해야 합니다.',
    },
    recipe5Min: {
      title: '에어프라이어 5분 초바삭 닭다리살 구이',
      cookTime: '7분',
      difficulty: '초간단',
      savingAmount: 17000,
      ingredients: ['순살 닭정육(냉장) 300g', '감자전분 2큰술', '소금·후추', '식용유 스프레이'],
      steps: [
        '닭정육에 소금, 후추 밑간 후 감자전분을 가볍게 털어 묻히고 오일을 뿌립니다.',
        '예열된 에어프라이어 190도에서 앞뒤로 6분간 노릇하게 구워줍니다.',
        '스위트칠리나 머스타드 소스를 곁들여 바삭하게 즐깁니다.',
      ],
      chefTip: '기름에 튀기지 않고 전분을 얇게 코팅하면 느끼하지 않고 황금빛 크리스피 식감이 납니다.',
    },
  },
  kyochon_honey: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 34,
      stomachNote: '튀김옷과 당류 글레이징으로 야식 직후 소화가 오래 걸릴 수 있습니다.',
    },
    recipe5Min: {
      title: '닭봉/순살로 5분 허니간장 글레이즈 치킨',
      cookTime: '7분',
      difficulty: '보통',
      savingAmount: 17500,
      ingredients: ['냉동 가라아게(또는 닭안심) 250g', '간장 1.5큰술', '꿀(또는 올리고당) 2큰술', '다진마늘 0.5큰술'],
      steps: [
        '냉동 가라아게를 에어프라이어 190도에 5분 돌려 바삭하게 데웁니다.',
        '팬에 간장, 꿀, 다진마늘, 물 1큰술을 넣고 바글바글 시럽처럼 1분 끓입니다.',
        '구워진 치킨을 넣고 불을 끈 뒤 재빨리 버무려 바삭한 허니 코팅을 입힙니다.',
      ],
      chefTip: '소스에 오래 볶으면 눅눅해지니 불을 끄고 10초만 버무리는 것이 핵심!',
    },
  },
  bhc_ppuringkle: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 26,
      stomachNote: '튀김 + 강한 유제품/치즈 시즈닝 조합으로 위장에 자극이 큰 편입니다.',
    },
    recipe5Min: {
      title: '치즈가루+요거트 찍먹 순살 뿌링치킨',
      cookTime: '6분',
      difficulty: '초간단',
      savingAmount: 18000,
      ingredients: ['냉동 치킨너겟/텐더 1봉', '파마산 치즈가루 2큰술', '설탕 1작은술', '플레인 요거트+마요네즈'],
      steps: [
        '치킨텐더를 에어프라이어에 5분 바삭하게 구워냅니다.',
        '지퍼백에 구운 치킨과 파마산 치즈가루, 설탕, 마늘가루(또는 양파시즈닝)를 넣고 흔듭니다.',
        '플레인 요거트 2큰술 + 마요네즈 1큰술 + 꿀 0.5큰술로 초간단 디핑소스를 곁들입니다.',
      ],
      chefTip: '치킨이 뜨거울 때 바로 시즈닝을 입혀야 가루가 골고루 밀착됩니다.',
    },
  },
  goobne_basasak: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: true,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 58,
      stomachNote: '튀김옷(밀가루)과 기름은 없지만 청양고추 시즈닝의 알싸한 매운맛이 있습니다.',
    },
    recipe5Min: {
      title: '오븐 스타일 밀가루 0% 고추마늘 닭구이',
      cookTime: '7분',
      difficulty: '초간단',
      savingAmount: 15000,
      ingredients: ['닭다리살 300g', '청양고추 1개(다진 것)', '마늘가루(다진마늘) 0.5큰술', '소금·후추', '마요네즈+스리라차'],
      steps: [
        '닭다리살에 소금, 후추, 다진 마늘, 잘게 썬 청양고추를 골고루 버무립니다.',
        '에어프라이어 190도에 6~7분 구워 기름기를 쏙 뺀 담백한 치킨을 만듭니다.',
        '마요네즈에 고춧가루나 스리라차를 살짝 섞어 고블링 스타일 소스를 찍어 먹습니다.',
      ],
      chefTip: '껍질이 있는 쪽을 위로 올려 구워야 바삭한 식감이 살아납니다.',
    },
  },
  puradak_alio: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 38,
      stomachNote: '진한 간장 양념과 튀긴 마늘 칩이 위산 분비를 자극할 수 있습니다.',
    },
    recipe5Min: {
      title: '마늘칩 듬뿍 블랙 간장치킨',
      cookTime: '6분',
      difficulty: '보통',
      savingAmount: 16500,
      ingredients: ['순살 치킨/가라아게 250g', '편마늘 1줌', '간장 1.5큰술', '물엿/설탕 1.5큰술', '마요네즈+청양고추'],
      steps: [
        '팬에 식용유를 살짝 두르고 편마늘을 약불에서 노릇하게 튀겨내 마늘칩을 만듭니다.',
        '구운 치킨을 간장+물엿 소스에 빠르게 버무립니다.',
        '접시에 담고 바삭한 마늘칩을 올려 고추마요 소스에 찍어 먹습니다.',
      ],
      chefTip: '편마늘은 금방 타므로 약불에서 노릇한 빛이 돌 때 바로 건져내세요.',
    },
  },
  mcdonalds_bigmac: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 33,
      stomachNote: '밀가루 번, 가공 패티, 마요 소스 조합으로 속이 더부룩할 때는 권장하지 않습니다.',
    },
    recipe5Min: {
      title: '5분 빅맥 소스 재현 클럽 버거',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 5200,
      ingredients: ['모닝빵/식빵 2장', '떡갈비/소고기패티 1장', '체다치즈 1장', '양상추', '마요네즈 2+다진피클 1+케첩 0.5'],
      steps: [
        '마요네즈, 다진 피클, 케첩, 식초 몇 방울을 섞어 즉석 빅맥 특제 소스를 만듭니다.',
        '팬에 빵 안쪽과 패티를 2분간 함께 구워 따뜻하게 준비합니다.',
        '빵 위에 소스, 채 썬 양상추, 치즈, 패티 순으로 겹쳐 꾹 눌러 완성합니다.',
      ],
      chefTip: '피클이 없다면 다진 양파와 머스타드를 살짝 섞어도 상큼한 풍미가 똑같이 납니다.',
    },
  },
  shakeshack_burger: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 30,
      stomachNote: '더블 비프 패티와 진한 치즈 지방 함량이 높아 위장 휴식이 필요한 날엔 무겁습니다.',
    },
    recipe5Min: {
      title: '버터번 스매시 치즈버거',
      cookTime: '5분',
      difficulty: '보통',
      savingAmount: 11000,
      ingredients: ['브리오슈 번(또는 모닝빵)', '소고기 다짐육 100g', '아메리칸 치즈 2장', '토마토 1조각', '버터'],
      steps: [
        '달군 팬에 소금을 뿌린 소고기 다짐육을 뒤집개로 납작하게 꾹 눌러 2분간 굽습니다.',
        '뒤집자마자 치즈를 올려 여열로 녹이고, 옆에서 버터를 바른 빵을 30초 굽습니다.',
        '양상추, 토마토, 패티를 올려 육즙이 터지는 수제버거를 완성합니다.',
      ],
      chefTip: '패티를 팬에 얇게 눌러 시어링(겉바속촉)하면 고급 수제버거 맛이 납니다.',
    },
  },
  frank_burger: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 36,
      stomachNote: '구운 양파와 패티 기름기가 있어 위장 장애 시에는 부드러운 밥·국물류를 권장합니다.',
    },
    recipe5Min: {
      title: '구운 양파 & 베이컨 5분 수제버거',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 7500,
      ingredients: ['햄버거 번(또는 식빵)', '패티(떡갈비) 1장', '슬라이스 양파 3링', '베이컨 1줄', '체다치즈'],
      steps: [
        '팬에 베이컨과 링 모양으로 썬 양파를 달달하게 2분간 굽습니다.',
        '패티를 구워 치즈를 얹고, 토스트한 빵 사이에 구운 양파와 함께 끼워줍니다.',
        '케첩과 머스타드를 1:1로 뿌려 깔끔하게 마무리합니다.',
      ],
      chefTip: '양파를 충분히 익혀 단맛을 끌어올리면 별도 소스가 적어도 깊은 맛이 납니다.',
    },
  },
  hanam_pig: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: true,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 46,
      stomachNote: '밀가루는 없지만 삼겹살 포화지방이 높아 소화가 약할 땐 살코기 위주(보쌈/포케)가 좋습니다.',
    },
    recipe5Min: {
      title: '5분 대패삼겹 김치 볶음 한판',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 12000,
      ingredients: ['대패삼겹살 150g', '배추김치 한 줌', '상추/명이나물', '쌈장', '마늘 3알'],
      steps: [
        '달군 팬에 대패삼겹살과 편썬 마늘을 2분간 노릇하게 굽습니다.',
        '삼겹살을 한쪽으로 밀고 나온 돼지기름에 김치를 올려 2분간 지글지글 볶습니다.',
        '접시에 고기, 구운 김치, 쌈채소를 담아 냄새 적게 바로 한 끼를 즐깁니다.',
      ],
      chefTip: '에어프라이어에 구우면 집 안에 기름 튀김과 냄새 없이 바삭하게 완성됩니다.',
    },
  },
  wonhalmoni_bossam: {
    stomachProfile: {
      isStomachFriendly: true,
      flourFree: true,
      caffeineFree: true,
      lowIrritant: true,
      comfortScore: 84,
      stomachNote: '기름기를 뺀 삶은 수육은 구이·튀김보다 소화가 훨씬 편하며 밀가루 부담이 전혀 없습니다.',
    },
    recipe5Min: {
      title: '전자레인지 5분 훈제/앞다리 수육 & 겉절이',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 17000,
      ingredients: ['시판 훈제/삶은 수육팩 200g', '김치(또는 알배추)', '새우젓/쌈장', '즉석밥'],
      steps: [
        '진공 포장된 시판 슬라이스 수육(또는 오리훈제)을 전자레인지에 2분간 따뜻하게 데웁니다.',
        '알배추나 배추김치를 먹기 좋게 썰고 새우젓을 작은 종지에 담습니다.',
        '따끈한 밥과 아삭한 채소에 부드러운 수육을 싸서 깔끔하게 즐깁니다.',
      ],
      chefTip: '물을 한 스푼 뿌리고 랩을 씌워 데우면 수육이 퍽퍽하지 않고 촉촉하게 살아납니다.',
    },
  },
  gajang_jokbal: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: true,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 48,
      stomachNote: '밀가루는 없지만 콜라겐 지방질과 불족발 양념이 있어 가벼운 식단엔 다소 무겁습니다.',
    },
    recipe5Min: {
      title: '편의점/미니족발 5분 직화 불족발 변신',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 29000,
      ingredients: ['시판 미니족발 1팩', '고추장 1큰술', '고춧가루 1큰술', '올리고당 1큰술', '다진마늘'],
      steps: [
        '시판 족발을 먹기 좋게 썰어 전자레인지에 1분 30초 먼저 데웁니다.',
        '팬에 고추장, 고춧가루, 올리고당, 마늘을 볶다가 데운 족발을 넣고 센 불에서 2분간 볶습니다.',
        '부추무침이나 무말랭이를 곁들여 야식 비주얼로 완성합니다.',
      ],
      chefTip: '불을 끄고 참기름 반 스푼과 통깨를 뿌리면 전문점 불향이 살아납니다.',
    },
  },
  cheongwaok_sundae: {
    stomachProfile: {
      isStomachFriendly: true,
      flourFree: true,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 83,
      stomachNote: '밀가루가 없는 따뜻한 사골 국밥입니다. 다대기(매운 양념)를 빼고 맑게 드시면 위장이 한결 편안합니다.',
    },
    recipe5Min: {
      title: '사골곰탕 팩으로 5분 청와옥 스타일 순대국밥',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 7500,
      ingredients: ['시판 사골곰탕 1팩', '시판 찰순대(또는 만두) 150g', '대파 듬뿍', '들깨가루 1큰술', '새우젓/후추'],
      steps: [
        '냄비에 사골곰탕 팩을 붓고 전자레인지에 1분 데워 썬 순대를 함께 넣습니다.',
        '센 불에서 3분간 보글보글 끓인 뒤 대파와 들깨가루 1큰술을 풀고 후추를 톡톡 뿌립니다.',
        '즉석밥을 말아 새우젓으로 간을 맞춰 든든하게 먹습니다.',
      ],
      chefTip: '들깨가루를 넉넉히 넣으면 잡내가 싹 사라지고 고소한 전문점 육수 맛이 납니다.',
    },
  },
  baekchae_kimchi: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: true,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 49,
      stomachNote: '밀가루는 없지만 묵은지의 산도와 고춧가루 염분이 위벽을 자극할 수 있습니다.',
    },
    recipe5Min: {
      title: '5분 통돼지/스팸 묵은지 김치찌개',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 7000,
      ingredients: ['익은 배추김치 1컵', '돼지고기(또는 스팸 1/2캔)', '김치국물 3큰술', '두부 1/2모', '설탕 0.5작은술'],
      steps: [
        '냄비에 자른 김치와 돼지고기(또는 스팸), 식용유 1큰술을 넣고 1분 30초간 볶습니다.',
        '물 300ml, 김치국물, 설탕 반 작은술, 다진마늘을 넣고 3분간 팔팔 끓입니다.',
        '큼직하게 썬 두부와 대파를 올려 30초 더 끓여 밥과 함께 냅니다.',
      ],
      chefTip: '김치가 너무 시다면 설탕 반 작은술을 넣으면 감칠맛이 폭발합니다.',
    },
  },
  bonjuk_bibimbap: {
    stomachProfile: {
      isStomachFriendly: true,
      flourFree: true,
      caffeineFree: true,
      lowIrritant: true,
      comfortScore: 95,
      stomachNote: '쌀밥과 부드러운 익힌 나물·소고기 베이스로 위장 회복과 소화에 최적화된 건강 한식입니다.',
    },
    recipe5Min: {
      title: '5분 속 편한 소고기/계란 나물 비빔밥',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 8500,
      ingredients: ['따뜻한 밥 1공기', '계란 1개', '김가루', '집에 있는 나물/상추/애호박', '간장 1큰술 + 참기름 1큰술'],
      steps: [
        '팬에 참기름 살짝 두르고 애호박이나 채 썬 채소를 1분간 부드럽게 볶아냅니다.',
        '계란을 반숙 프라이로 구워 따끈한 밥 위에 올립니다.',
        '고추장 대신 진간장 1큰술과 참기름, 김가루로 자극 없이 고소하게 비벼 먹습니다.',
      ],
      chefTip: '속이 더부룩할 때는 고추장 대신 간장+참기름 비빔으로 드시면 위장이 정말 편안합니다.',
    },
  },
  hansot_dosirak: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: true,
      comfortScore: 55,
      stomachNote: '맵지는 않지만 돈까스 튀김 반찬이 포함되어 소화가 아주 약한 날엔 가벼운 덮밥이 낫습니다.',
    },
    recipe5Min: {
      title: '5분 치킨마요 & 돈까스 한그릇 도시락',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 4200,
      ingredients: ['즉석밥 1공기', '냉동 치킨텐더/돈까스 1조각', '계란 1개', '간장 1+설탕 0.5', '마요네즈 & 김가루'],
      steps: [
        '에어프라이어에 돈까스/치킨을 4분 돌리는 동안 계란을 스크램블 에그로 1분 만에 볶습니다.',
        '밥 위에 스크램블 에그, 자른 고기, 김가루를 얹고 간장+설탕+물(1:0.5:2) 소스를 살짝 끓여 붓습니다.',
        '마요네즈를 지그재그로 뿌려 비벼 먹으면 완벽한 한솥 감성 완성!',
      ],
      chefTip: '양파를 간장 소스에 살짝 졸여 올리면 단짠 감칠맛이 2배가 됩니다.',
    },
  },
  jeonsunsaeng_pajeon: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: true,
      comfortScore: 42,
      stomachNote: '부침가루와 넉넉한 식용유로 부쳐낸 전은 기름기가 많아 소화가 느릴 수 있습니다.',
    },
    recipe5Min: {
      title: '5분 바삭 김치·참치 한장 전',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 14000,
      ingredients: ['잘게 썬 김치 1컵', '참치 1/2캔', '부침가루(또는 튀김가루) 4큰술', '찬물 4큰술', '식용유'],
      steps: [
        '김치, 기름 뺀 참치, 부침가루, 찬물을 얼음 넣듯 차갑게 대충 섞어 반죽을 만듭니다.',
        '기름을 넉넉히 두른 팬에 반죽을 얇고 넓게 펴서 앞뒤 2분씩 바삭하게 굽습니다.',
        '양파+간장+식초(2:1:1) 초간장과 함께 따끈할 때 먹습니다.',
      ],
      chefTip: '튀김가루를 30% 섞고 반죽을 얇게 펴면 비 오는 날 최고의 바삭함을 느낄 수 있어요.',
    },
  },
  hongkong_banjeom: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 32,
      stomachNote: '중화면 밀가루와 기름진 춘장·탕수육 튀김 조합으로 속 편한 식단에는 맞지 않습니다.',
    },
    recipe5Min: {
      title: '5분 짜파게티 업그레이드 양파 불맛 짜장면',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 12000,
      ingredients: ['짜장라면 1봉', '양파 1/2개', '대파', '고춧가루', '식용유 1큰술'],
      steps: [
        '면 삶는 동안 팬에 파와 다진 양파를 기름에 달달 볶아 불향을 냅니다.',
        '면과 물 5큰술, 짜장 스프를 볶은 양파 팬에 부어 1분간 센 불에서 코팅하듯 볶습니다.',
        '계란후라이 반숙과 고춧가루 톡톡 뿌려 중식당 비주얼을 완성합니다.',
      ],
      chefTip: '굴소스 반 작은술만 더해도 전문점 쟁반짜장 같은 깊은 맛이 납니다.',
    },
  },
  gyodong_jjamppong: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 25,
      stomachNote: '매운 고추기름과 중화면 조합이라 해장 후 오히려 속쓰림을 유발할 수 있어 주의하세요.',
    },
    recipe5Min: {
      title: '5분 불맛 해물/돼지고기 짬뽕라면',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 7500,
      ingredients: ['짬뽕라면 1봉', '냉동 해물믹스(또는 대패삼겹) 한 줌', '양배추', '대파', '고춧가루 0.5큰술'],
      steps: [
        '냄비에 식용유 1큰술을 두르고 대파, 양배추, 해물/고기를 센 불에서 1분 30초 볶습니다.',
        '고춧가루 반 큰술을 넣어 10초 더 볶아 고추기름을 낸 뒤 물 500ml를 붓습니다.',
        '끓기 시작하면 스프와 면을 넣고 3분 30초 끓여 불맛 짬뽕을 완성합니다.',
      ],
      chefTip: '마지막에 후추와 식초 2방울을 넣으면 깔끔하게 떨어지는 교동스타일 국물이 됩니다.',
    },
  },
  tanghwa_kungfu: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: true,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 28,
      stomachNote: '옥수수면/당면 위주로 밀가루는 피할 수 있으나, 마라 향신료와 고추기름 자극이 매우 강합니다.',
    },
    recipe5Min: {
      title: '5분 사골육수+마라소스 홈 마라탕',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 10000,
      ingredients: ['시판 사골육수 350ml', '시판 마라탕 소스 1.5큰술', '청경채/팽이버섯/배추', '우삼겹 80g', '땅콩버터 0.5큰술'],
      steps: [
        '냄비에 사골육수와 마라소스, 땅콩버터 반 큰술(즈마장 역할)을 풀어 팔팔 끓입니다.',
        '불린 당면/두부피, 채소를 넣고 3분간 끓여 익힙니다.',
        '마지막에 우삼겹을 넣어 1분만 더 데워 고소하고 얼얼한 마라탕을 완성합니다.',
      ],
      chefTip: '우유 3큰술이나 땅콩버터를 넣으면 매운맛이 중화되고 국물이 훨씬 깊어집니다.',
    },
  },
  lahwa_kungbu: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: true,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 24,
      stomachNote: '기름에 강하게 볶은 고자극 마라 요리이므로 위장이 예민할 때는 피하는 것이 좋습니다.',
    },
    recipe5Min: {
      title: '5분 직화 볶음 마라샹궈',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 15000,
      ingredients: ['시판 마라샹궈 소스 2큰술', '비엔나소시지/삼겹살', '버섯/양배추/감자채', '다진마늘', '밥 1공기'],
      steps: [
        '단단한 채소(감자, 버섯)와 소시지를 먼저 기름 두른 팬에 2분간 볶습니다.',
        '다진마늘과 마라샹궈 소스 2큰술을 넣고 센 불에서 2분간 빠르게 볶아 수분을 날립니다.',
        '통깨를 솔솔 뿌려 따끈한 흰쌀밥과 곁들입니다.',
      ],
      chefTip: '기름에 재료를 먼저 익힌 뒤 소스를 넣어야 타지 않고 불향이 쏙 배어듭니다.',
    },
  },
  oreno_ramen: {
    stomachProfile: {
      isStomachFriendly: true,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: true,
      comfortScore: 82,
      stomachNote: '자극적인 매운맛이 없는 진하고 부드러운 닭 육수라 속이 따뜻해지지만 밀가루 면은 포함되어 있습니다.',
    },
    recipe5Min: {
      title: '5분 크리미 닭육수 토리빠이탄 라멘',
      cookTime: '5분',
      difficulty: '보통',
      savingAmount: 9000,
      ingredients: ['사리곰탕면(또는 진한 곰탕라면) 1봉', '닭가슴살 슬라이스', '우유 50ml', '반숙 계란 1개', '대파'],
      steps: [
        '물 400ml + 우유 50ml를 끓여 사리곰탕 스프를 풀고 거품기로 10초 저어 크리미한 거품을 냅니다.',
        '면을 3분간 삶아 그릇에 담고 진한 백탕 육수를 부어줍니다.',
        '닭가슴살, 반숙 계란, 송송 썬 대파와 후추를 올려 마무리합니다.',
      ],
      chefTip: '우유 소량과 마늘가루 한 꼬집이 하얀 닭곰탕 라멘의 깊은 풍미를 재현해 줍니다.',
    },
  },
  jeongdon_katsu: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: true,
      comfortScore: 48,
      stomachNote: '맵지는 않지만 빵가루 튀김옷이 있어 속 쓰림이나 소화불량 시엔 양을 줄이세요.',
    },
    recipe5Min: {
      title: '에어프라이어 바삭 안심카츠 & 소금 찍먹',
      cookTime: '7분',
      difficulty: '초간단',
      savingAmount: 12000,
      ingredients: ['냉동 통등심/안심 돈카츠 1장', '양배추 채', '와사비 & 소금', '올리브유(또는 트러플오일)'],
      steps: [
        '냉동 돈카츠 겉면에 오일을 살짝 분사해 에어프라이어 185도에서 6~7분 바삭하게 굽습니다.',
        '구워지는 동안 양배추를 얇게 썰어 찬물에 담갔다 물기를 뺍니다.',
        '두툼하게 썬 돈카츠에 소금과 생와사비만 살짝 올려 고기 육즙을 그대로 즐깁니다.',
      ],
      chefTip: '구운 직후 1분만 식혀서 썰어야 육즙이 빠지지 않고 튀김옷이 분리되지 않습니다.',
    },
  },
  sangmu_sushi: {
    stomachProfile: {
      isStomachFriendly: true,
      flourFree: true,
      caffeineFree: true,
      lowIrritant: true,
      comfortScore: 90,
      stomachNote: '밀가루와 튀김 기름이 전혀 없는 신선한 생선과 쌀밥 구성으로 위장 부담이 매우 낮습니다.',
    },
    recipe5Min: {
      title: '5분 연어/참치 간편 아부리 덮밥',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 13000,
      ingredients: ['즉석밥 1공기', '회/훈제연어(또는 참치캔) 100g', '식초 1+설탕 0.5+소금 꼬집', '와사비 & 간장', '김가루'],
      steps: [
        '따뜻한 밥에 식초+설탕+소금을 섞어 초밥용 단촛물을 가볍게 버무립니다.',
        '그릇에 식힌 초밥을 담고 김가루를 깔아준 뒤 연어나 참치를 올립니다.',
        '간장에 와사비를 풀어 콕 찍어 깔끔한 한 그릇 일식을 완성합니다.',
      ],
      chefTip: '단촛물이 번거로우면 밥에 참기름과 맛소금 약간만 섞어도 훌륭한 덮밥 베이스가 됩니다.',
    },
  },
  honkatsu_udon: {
    stomachProfile: {
      isStomachFriendly: true,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: true,
      comfortScore: 80,
      stomachNote: '따뜻하고 자극 없는 가쓰오 육수가 위를 편하게 해주지만 우동면(밀가루)은 포함됩니다.',
    },
    recipe5Min: {
      title: '3분 컷 맑은 가쓰오 유부 우동',
      cookTime: '4분',
      difficulty: '초간단',
      savingAmount: 6500,
      ingredients: ['우동 생면 사리 1개', '가쓰오 장국(또는 멸치육수+간장) 2큰술', '어묵/유부 2장', '대파', '김가루'],
      steps: [
        '물 400ml에 가쓰오 장국 2큰술과 자른 어묵·유부를 넣고 2분간 끓입니다.',
        '우동 면을 넣고 면이 탱글하게 풀릴 때까지 2분 더 끓입니다.',
        '송송 썬 대파와 김가루를 올려 따끈하게 국물을 마십니다.',
      ],
      chefTip: '청양고추를 살짝만 얹으면 해장용 칼칼한 우동으로도 변신합니다.',
    },
  },
  emoi_pho: {
    stomachProfile: {
      isStomachFriendly: true,
      flourFree: true,
      caffeineFree: true,
      lowIrritant: true,
      comfortScore: 96,
      stomachNote: '100% 생쌀면으로 글루텐(밀가루)이 전혀 없고 기름기 뺀 사골 육수라 속이 가장 편안한 1순위 메뉴입니다.',
    },
    recipe5Min: {
      title: '5분 100% 쌀면 양지 차돌 쌀국수',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 8500,
      ingredients: ['건쌀국수면(또는 베트남 쌀국수 컵/팩)', '사골육수/치킨스톡', '양지/우삼겹 60g', '숙주 한 줌', '양파채'],
      steps: [
        '미지근한 물에 불린 쌀국수면을 끓는 육수(물+소고기다시다/액젓 0.5큰술)에 2분간 데칩니다.',
        '얇은 소고기와 숙주, 얇게 썬 양파를 넣고 1분만 더 끓여 아삭함을 살립니다.',
        '그릇에 담아 담백하게 드시거나 취향에 맞게 레몬즙 몇 방울을 더합니다.',
      ],
      chefTip: '고기를 오래 끓이지 않고 마지막에 1분만 데쳐야 부드럽고 국물이 맑습니다.',
    },
  },
  mibundang_pho: {
    stomachProfile: {
      isStomachFriendly: true,
      flourFree: true,
      caffeineFree: true,
      lowIrritant: true,
      comfortScore: 97,
      stomachNote: '담백하고 깔끔한 맑은 육수와 100% 쌀면 조합! 속 쓰림, 더부룩함, 밀가루 민감 사용자에게 최고 추천입니다.',
    },
    recipe5Min: {
      title: '5분 맑은 국물 미분당 스타일 쌀국수',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 8500,
      ingredients: ['쌀국수 면 1인분', '소고기 맑은 곰탕/멸치육수 400ml', '샤브샤브용 소고기 70g', '숙주 & 양파 슬라이스', '피시소스(멸치액젓) 0.5큰술'],
      steps: [
        '맑은 사골/고기 육수에 피시소스 반 큰술과 후추를 넣고 끓입니다.',
        '쌀국수 면을 2분 데쳐 그릇에 먼저 담고, 뜨거운 육수에 숙주와 샤브 소고기를 40초간 익혀 붓습니다.',
        '양파절임이나 맑은 국물 그대로 속을 따뜻하게 달래며 식사합니다.',
      ],
      chefTip: '매운 소스를 넣지 않고 맑은 국물 상태로 먼저 반을 드시면 위장이 정말 편합니다.',
    },
  },
  subway_bmt: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: true,
      comfortScore: 60,
      stomachNote: '신선한 채소가 풍부하지만 밀가루 빵과 가공육(살라미·페퍼로니)이 포함되어 있습니다.',
    },
    recipe5Min: {
      title: '5분 올리브오일 신선 채소 샌드위치',
      cookTime: '4분',
      difficulty: '초간단',
      savingAmount: 5500,
      ingredients: ['식빵(또는 바게트) 2장', '슬라이스 햄 2장', '치즈 1장', '양상추·토마토·오이', '올리브오일+후추'],
      steps: [
        '빵 안쪽에 치즈와 햄을 올리고 토스터나 팬에서 1분간 따뜻하게 굽습니다.',
        '물기를 뺀 양상추, 토마토, 오이를 두툼하게 올립니다.',
        '올리브오일 1큰술과 소금·후추만 톡톡 뿌려 깔끔하고 상큼하게 완성합니다.',
      ],
      chefTip: '소스 대신 올리브오일 + 후추 + 레몬즙을 쓰면 속이 훨씬 가볍고 칼로리도 절반이 됩니다.',
    },
  },
  poke_all_day: {
    stomachProfile: {
      isStomachFriendly: true,
      flourFree: true,
      caffeineFree: true,
      lowIrritant: true,
      comfortScore: 94,
      stomachNote: '현미밥·채소·생연어 오메가3 구성으로 밀가루·튀김·자극적 양념이 모두 없는 클린 보울입니다.',
    },
    recipe5Min: {
      title: '5분 참치/연어 아보카도 현미 포케 볼',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 8500,
      ingredients: ['즉석 현미밥 1공기', '훈제연어(또는 기름 뺀 참치) 100g', '아보카도 1/2개', '샐러드 믹스', '간장 1+참기름 0.5+스리라차(선택)'],
      steps: [
        '볼 바닥에 한 김 식힌 현미밥과 샐러드 채소를 반반 담습니다.',
        '먹기 좋게 자른 연어(또는 참치), 슬라이스 아보카도, 옥수수를 예쁘게 올립니다.',
        '간장 1큰술+참기름 0.5큰술(+취향에 따라 와사비)을 둘러 가볍게 비벼 먹습니다.',
      ],
      chefTip: '양파 후레이크나 김가루를 살짝 뿌리면 씹는 식감이 훨씬 풍성해집니다.',
    },
  },
  salady_woosamgyeop: {
    stomachProfile: {
      isStomachFriendly: true,
      flourFree: true,
      caffeineFree: true,
      lowIrritant: true,
      comfortScore: 88,
      stomachNote: '구수한 메밀면과 풍성한 식이섬유 채소 덕분에 밀가루 부담 없이 포만감을 유지할 수 있습니다.',
    },
    recipe5Min: {
      title: '5분 우삼겹 메밀 웜볼 샐러드',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 6500,
      ingredients: ['메밀면(또는 시판 메밀국수) 1인분', '우삼겹 60g', '샐러드 채소 1봉', '오리엔탈 드레싱(간장1+식초1+올리브유1)'],
      steps: [
        '메밀면을 3분 삶아 찬물에 헹궈 물기를 꽉 빼고, 같은 팬에 우삼겹을 1분 바싹 굽습니다.',
        '볼에 샐러드 채소, 메밀면, 구운 우삼겹을 나란히 담습니다.',
        '간장+식초+올리브유(+설탕 꼬집) 드레싱을 부어 깔끔하게 비벼 먹습니다.',
      ],
      chefTip: '우삼겹 기름을 키친타월로 한 번 닦아내고 담으면 끝맛이 훨씬 개운합니다.',
    },
  },
  slow_cali: {
    stomachProfile: {
      isStomachFriendly: true,
      flourFree: true,
      caffeineFree: true,
      lowIrritant: true,
      comfortScore: 91,
      stomachNote: '밀가루와 튀김 없는 고단백·저열량 식단으로, 스파이시 소스를 덜어내면 속이 더욱 편안합니다.',
    },
    recipe5Min: {
      title: '5분 고단백 크래미·참치 하프 포케',
      cookTime: '4분',
      difficulty: '초간단',
      savingAmount: 9500,
      ingredients: ['현미밥 1/2공기', '샐러드 채소/오이', '기름 뺀 참치 1캔 + 크래미 3줄', '김가루', '간장+와사비(또는 저칼로리 드레싱)'],
      steps: [
        '보울에 샐러드 채소와 한 김 식힌 현미밥을 반반씩 깔아줍니다.',
        '기름을 뺀 참치와 찢은 크래미, 다진 오이를 수북하게 올립니다.',
        '간장과 와사비(매운맛 원할 시 스리라차 반 스푼)를 곁들여 가볍게 비벼 먹습니다.',
      ],
      chefTip: '완두콩이나 삶은 달걀 1알을 추가하면 40g 가까운 고단백 식단이 완성됩니다.',
    },
  },
  myeongdong_kalguksu: {
    stomachProfile: {
      isStomachFriendly: true,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: true,
      comfortScore: 84,
      stomachNote: '자극적이지 않고 깊게 우려낸 닭 육수가 속을 따뜻하게 데워주지만 밀가루 면이 포함되어 있습니다.',
    },
    recipe5Min: {
      title: '5분 진한 닭육수 사리곰탕 칼국수',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 7500,
      ingredients: ['칼국수 생면(또는 사리곰탕면)', '닭가슴살 캔/슬라이스', '냉동 물만두 4알', '다진마늘 & 대파'],
      steps: [
        '끓는 물에 사골/닭육수 베이스와 다진마늘, 물만두를 넣고 2분간 팔팔 끓입니다.',
        '면을 넣고 3분 더 끓여 쫄깃하게 익힌 뒤 잘게 찢은 닭가슴살과 대파를 올립니다.',
        '취향에 맞게 후추를 톡톡 뿌려 든든하게 한 그릇을 즐깁니다.',
      ],
      chefTip: '양파와 애호박을 얇게 썰어 함께 끓이면 국물 단맛이 훨씬 깊어집니다.',
    },
  },
  myeongryun_galbi: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: true,
      caffeineFree: true,
      lowIrritant: true,
      comfortScore: 54,
      stomachNote: '밀가루와 매운맛은 없지만 양념 당류와 돼지고기 지방 함량이 높아 늦은 야식으로는 무거울 수 있습니다.',
    },
    recipe5Min: {
      title: '5분 대패목살 단짠 간장 숯불갈비 덮밥',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 14000,
      ingredients: ['대패목살(또는 돼지불고기) 150g', '간장 2+설탕 1+다진마늘 0.5', '대파', '즉석밥 1공기'],
      steps: [
        '팬에 대패목살을 먼저 노릇하게 굽다가 간장, 설탕, 다진마늘, 물 2큰술을 붓습니다.',
        '센 불에서 양념이 윤기 나게 졸아들 때까지 2분간 빠르게 볶아 불향을 냅니다.',
        '따뜻한 밥 위에 고기를 수북이 올리고 송송 썬 파채와 깨를 뿌려 마무리합니다.',
      ],
      chefTip: '배즙 음료(갈아만든 배) 3큰술을 함께 졸이면 시판 갈비집 특유의 감칠맛이 납니다.',
    },
  },
  madforgarlic_pizza: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 40,
      stomachNote: '치즈와 튀긴 마늘, 밀가루 도우가 결합되어 위산 역류가 잦은 날엔 양 조절이 필요합니다.',
    },
    recipe5Min: {
      title: '5분 또띠아 갈릭 스노잉 허니 피자',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 22000,
      ingredients: ['또띠아 1장', '마요네즈+다진마늘+꿀 소스', '모짜렐라 & 파마산 치즈', '편마늘 칩'],
      steps: [
        '또띠아에 마요네즈 1.5+꿀 0.5+다진마늘 0.5를 섞은 화이트 소스를 얇게 펴 바릅니다.',
        '모짜렐라 치즈와 얇게 썬 편마늘(또는 냉동새우)을 올리고 에어프라이어 180도에 4분 굽습니다.',
        '구운 직후 파마산 치즈가루를 눈꽃처럼 듬뿍 뿌려 마무리합니다.',
      ],
      chefTip: '도우는 얇고 바삭하게 구워야 매드포갈릭 특유의 스노잉 피자 식감이 살아납니다.',
    },
  },
  momstouch_cyburger: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 32,
      stomachNote: '두툼한 닭다리살 튀김 패티와 마요 소스로 인해 소화가 느린 분께는 다소 무거울 수 있습니다.',
    },
    recipe5Min: {
      title: '5분 통살 치킨 패티 홈 싸이버거',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 4200,
      ingredients: ['모닝빵/버거번', '냉동 크리스피 치킨텐더 2조각', '양상추', '마요네즈 2+피클(또는 설탕+식초)'],
      steps: [
        '냉동 치킨텐더를 에어프라이어 190도에 4~5분 돌려 바삭하게 준비합니다.',
        '마요네즈에 설탕 약간, 다진 피클(또는 양파), 레몬즙 몇 방울을 섞어 화이트 소스를 만듭니다.',
        '구운 빵 사이에 양상추, 치킨, 소스를 두툼하게 쌓아 한입 가득 즐깁니다.',
      ],
      chefTip: '피클이 없다면 양배추 채에 식초와 설탕을 살짝 버무려 넣어도 상큼한 밸런스가 맞습니다.',
    },
  },
  jaws_tteokbokki: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: true,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 44,
      stomachNote: '쌀떡 베이스라 밀떡보다 속이 덜 더부룩하지만 매콤한 고추장 양념의 자극은 있습니다.',
    },
    recipe5Min: {
      title: '5분 쫀득 쌀떡 매콤달콤 국물떡볶이',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 6500,
      ingredients: ['쌀떡(또는 떡국떡) 200g', '고추장 1.5큰술', '고춧가루 1큰술', '물엿/설탕 1.5큰술', '어묵 1장'],
      steps: [
        '냄비에 물 200ml와 고추장, 고춧가루, 설탕, 간장 반 스푼을 먼저 풀어 끓입니다.',
        '물에 헹군 쌀떡과 자른 어묵을 넣고 3분간 중불에서 윤기 나게 졸입니다.',
        '삶은 계란이나 편의점 순대를 곁들여 양념에 찍어 먹습니다.',
      ],
      chefTip: '떡국떡을 사용하면 물에 불리지 않고도 3분 만에 양념이 쏙 배어듭니다.',
    },
  },
  sorim_mara: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: true,
      caffeineFree: true,
      lowIrritant: false,
      comfortScore: 30,
      stomachNote: '마라 향신료와 유지방 크림의 조합이 강렬하므로 위염이나 장이 예민한 날엔 피하세요.',
    },
    recipe5Min: {
      title: '5분 크리미 로제 마라 볶음면',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 15000,
      ingredients: ['우유 150ml', '시판 마라소스 1.5큰술', '체다치즈 1장', '비엔나소시지/청경채', '불린 당면(또는 라면사리)'],
      steps: [
        '팬에 소시지와 채소를 1분 볶은 뒤 우유 150ml와 마라소스 1.5큰술을 붓습니다.',
        '삶은 당면(또는 면)과 체다치즈 1장을 넣고 중불에서 꾸덕해질 때까지 2분간 볶습니다.',
        '고소한 크림 로제와 알싸한 마라 향이 조화롭게 어우러질 때 접시에 담아냅니다.',
      ],
      chefTip: '우유 대신 휘핑크림이나 슬라이스 치즈를 한 장 더 추가하면 소림마라 특유의 농도가 납니다.',
    },
  },
  abiko_curry: {
    stomachProfile: {
      isStomachFriendly: true,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: true,
      comfortScore: 76,
      stomachNote: '안 매운 아기단계·순한맛은 강황과 쌀밥 위주로 속이 편안하지만 카레 루에는 소량의 밀가루가 포함됩니다.',
    },
    recipe5Min: {
      title: '5분 대파·마늘칩 일본식 감칠맛 카레',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 8500,
      ingredients: ['즉석밥 1공기', '시판 일본 카레(또는 3분 카레)', '대파 듬뿍', '마늘 3알(편썰기)', '돈까스/계란후라이'],
      steps: [
        '팬에 식용유를 살짝 두르고 편썬 마늘을 약불에 노릇하게 튀겨 마늘칩을 먼저 건져둡니다.',
        '카레 소스를 따뜻하게 데워 갓 데운 밥 위에 넉넉히 부어줍니다.',
        '송송 썬 생대파와 바삭한 마늘칩, 반숙 계란후라이를 올려 풍미를 완성합니다.',
      ],
      chefTip: '카레에 우유 2큰술이나 버터 반 조각을 넣고 데우면 100시간 숙성 카레처럼 부드러워집니다.',
    },
  },
  menya_hanabi: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: false,
      caffeineFree: true,
      lowIrritant: true,
      comfortScore: 55,
      stomachNote: '크게 맵지는 않지만 굵은 밀가루 면과 짭조름한 고기 양념·노른자 조합으로 든든한 헤비 미식 스타일입니다.',
    },
    recipe5Min: {
      title: '5분 간장마늘 비빔 마제소바',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 9000,
      ingredients: ['우동 생면(또는 굵은 면) 1봉', '다진 돼지고기(또는 볶음참치) 80g', '계란 노른자 1개', '부추·대파·김가루', '간장 1.5+굴소스 1+다진마늘 0.5'],
      steps: [
        '팬에 다진 고기와 다진 마늘, 간장, 굴소스, 고춧가루 반 작은술을 넣고 2분간 바싹 볶습니다.',
        '삶아서 물기 뺀 우동면을 그릇에 담고 중앙에 볶은 고기와 노른자, 주위에 다진 파와 김가루를 둡니다.',
        '모든 재료를 쓱쓱 비벼 먹은 뒤 남은 양념에 따뜻한 밥 3큰술을 비벼 마무리합니다.',
      ],
      chefTip: '식초 2방울을 마지막에 곁들이면 묵직한 감칠맛이 깔끔하게 정리됩니다.',
    },
  },
  phomein_pho: {
    stomachProfile: {
      isStomachFriendly: true,
      flourFree: true,
      caffeineFree: true,
      lowIrritant: true,
      comfortScore: 98,
      stomachNote: '100% 햅쌀면과 자극 없는 맑은 소고기 육수 조합으로 위장 보호와 속 편한 식단에 최상급 점수를 기록했습니다.',
    },
    recipe5Min: {
      title: '5분 100% 햅쌀면 맑은 양지 쌀국수',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 9500,
      ingredients: ['쌀국수 건면 1인분', '소고기 맑은 육수팩 400ml', '샤브용 소고기 70g', '숙주 & 채썬 양파', '멸치액젓 0.5큰술'],
      steps: [
        '미지근한 물에 잠깐 담근 쌀국수 면을 2분간 데쳐 그릇에 먼저 담습니다.',
        '끓는 소고기 육수에 액젓 반 큰술과 후추를 넣고, 소고기와 숙주를 40초간 데쳐 부어줍니다.',
        '얇게 썬 양파를 얹어 자극 없이 담백하고 개운한 국물을 즐깁니다.',
      ],
      chefTip: '레몬즙 몇 방울이나 라임 한 조각을 더하면 전문점 육수 향이 살아납니다.',
    },
  },
  saint_augustin: {
    stomachProfile: {
      isStomachFriendly: false,
      flourFree: true,
      caffeineFree: true,
      lowIrritant: true,
      comfortScore: 62,
      stomachNote: '쌀밥 베이스로 밀가루는 없지만 코코넛 밀크·크림·튀김 크랩이 포함되어 포만감이 높은 요리입니다.',
    },
    recipe5Min: {
      title: '5분 크래미 에그 뿌팟봉 커리 덮밥',
      cookTime: '5분',
      difficulty: '초간단',
      savingAmount: 22000,
      ingredients: ['크래미(맛살) 4줄', '계란 2개', '카레가루 1.5큰술', '우유 150ml', '즉석밥 1공기'],
      steps: [
        '우유 150ml에 카레가루 1.5큰술과 설탕 0.5큰술, 간장 0.5큰술을 잘 풀어 준비합니다.',
        '기름 두른 팬에 찢은 크래미를 살짝 볶다 카레 우유를 붓고 끓기 시작하면 푼 계란물을 천천히 두릅니다.',
        '계란이 몽글몽글 반숙처럼 익을 때 불을 끄고 따뜻한 밥 위에 얹어 완성합니다.',
      ],
      chefTip: '게맛살(크래미)과 몽글한 계란 커리의 조합이 소프트쉘 크랩 커리 느낌을 놀라울 만큼 잘 살려줍니다.',
    },
  },
};

export function getFoodExtras(food: FoodItem): FoodExtras {
  return (
    FOOD_EXTRAS[food.id] || {
      stomachProfile: {
        isStomachFriendly: food.spiciness <= 1,
        flourFree: food.mealType === '밥',
        caffeineFree: true,
        lowIrritant: food.spiciness <= 1,
        comfortScore: food.spiciness <= 1 ? 80 : 45,
        stomachNote: '균형 잡힌 식사로 천천히 꼭꼭 씹어 드시면 소화에 도움이 됩니다.',
      },
      recipe5Min: {
        title: `5분 초간단 홈메이드 ${food.brandName} 스타일`,
        cookTime: '5분',
        difficulty: '초간단',
        savingAmount: Math.max(4000, Math.round(food.avgPrice * 0.65)),
        ingredients: ['즉석밥 또는 면 1인분', '단백질 재료(계란/고기/두부)', '대파 & 다진마늘', '기본 간장/참기름 양념'],
        steps: [
          '냉장고의 기본 재료를 먹기 좋게 썰어 팬에 1분간 가볍게 볶아 향을 냅니다.',
          '주재료와 양념을 넣고 중불에서 3분간 조리해 풍미를 끌어올립니다.',
          '그릇에 정갈하게 담아 따끈할 때 바로 즐깁니다.',
        ],
        chefTip: '기호에 따라 계란 반숙이나 김가루를 추가하면 감칠맛이 한층 살아납니다.',
      },
    }
  );
}
