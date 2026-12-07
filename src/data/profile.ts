import type {
  CompanyProjectDisclaimer,
  CoreStrength,
  NumberedItem,
  PlaybookStep,
  Profile,
  StatMetric,
} from "@/types/portfolio";

export const profile: Profile = {
  nameKo: "김관형",
  nameEn: "Kwan Hyoung Kim",
  headline: "차량 제어 로직을 만들고, 검증으로 증명합니다.",
  heroParagraphs: [
    "자동차공학을 전공하고 C/C++로 3년간 상용 소프트웨어를 설계·납품해 온 엔지니어입니다. 제어 로직이 맞는지는 코드가 아니라 측정으로 판단한다고 생각합니다.",
    "CARLA 시뮬레이터 위에서 Pure Pursuit·Stanley·LQR·MPC 횡방향 제어와 종방향 PID를 직접 구현하고, NHTSA·Euro NCAP 사고 유형에서 뽑은 2,043개 시나리오로 회귀 검증하는 SIL 하니스를 만들었습니다.",
  ],
  heroCtas: [
    { label: "차량 제어 프로젝트 보기 ↘", href: "#projects", variant: "primary" },
    {
      label: "GitHub ↗",
      href: "https://github.com/kimkwanhyoung123",
      variant: "secondary",
      external: true,
    },
  ],
  aboutParagraphs: [
    "자동차공학을 전공했고, 3DLabs에서 3년간 C#·C++로 공공·연구기관에 납품되는 상용 소프트웨어를 만들었습니다. C++ 네이티브 엔진과 C# 애플리케이션, 외부 실행 모듈을 하나의 제품으로 통합하며 빌드·연동·납품 환경 디버깅까지 직접 맡았습니다.",
    "차량 제어를 직접 다뤄 보기 위해 CARLA 시뮬레이터 위에 계획·제어 스택을 만들었습니다. Kinematic·Dynamic Bicycle 모델을 바탕으로 횡방향 제어기 4종과 종방향 PID를 구현했고, 계획은 5 Hz·제어는 20 Hz로 주기를 분리했습니다. 같은 제어 코드가 오프라인 시뮬레이터와 CARLA에서 수정 없이 동작하도록 시뮬레이터 의존성을 한 계층에 가뒀습니다.",
    "제어기를 만든 다음에는 그것을 검증하는 도구를 따로 만들었습니다. 17개 사고 유형 템플릿을 파라미터 공간으로 확장한 2,043개 시나리오를 16개 워커로 병렬 실행하고, 결과를 SQL로 적재해 커밋마다 비교합니다. 이 과정에서 결함 11건을 찾았고, 그중 6건은 제어 스택이 아니라 검증 도구 자신의 결함이었습니다.",
    "고속에서만 드러나는 결함은 정해진 시나리오가 아니라 속도를 바꿔 가며 쓸어 볼 때 보였고, 시뮬레이터의 최대 제동이 제어기의 가정과 어긋난 문제는 실측 캘리브레이션으로 잡았습니다. 제어 성능은 데이터로 확인하고, 그 데이터를 만드는 도구까지 의심하는 것을 원칙으로 합니다.",
  ],
};

export const coreStrengths: CoreStrength[] = [
  {
    title: "Vehicle Control Logic",
    description:
      "차량 모델을 바탕으로 횡방향(Pure Pursuit·Stanley·LQR·MPC)과 종방향(PID) 제어 로직을 설계하고 구현합니다.",
  },
  {
    title: "Control Architecture",
    description:
      "계획·제어 주기를 분리하고 시뮬레이터 의존성을 한 계층에 가둬, 같은 제어 코드가 여러 실행 환경에서 동작하게 설계합니다.",
  },
  {
    title: "SIL Verification",
    description:
      "사고 유형 기반 시나리오를 파라미터로 확장해 자동 회귀 검증하고, PASS·WARN·FAIL 판정으로 성능 저하를 조기에 잡습니다.",
  },
  {
    title: "Data-Driven Tuning",
    description:
      "추종 오차·저크·TTC 같은 지표로 제어기를 비교하고, 실측 데이터로 페달맵 같은 파라미터를 캘리브레이션합니다.",
  },
  {
    title: "C/C++ Implementation",
    description:
      "C++ 네이티브 엔진, 멀티스레드 처리, gtest 기반 단위 테스트까지 성능과 신뢰성이 필요한 코드를 직접 작성합니다.",
  },
  {
    title: "Integration & Debugging",
    description:
      "좌표계·부호·단위 같은 연동 규약을 실측으로 확인하고, 빌드·실행 환경에서 생기는 문제를 재현해 원인을 추적합니다.",
  },
];

/** 3 numbered blocks shown directly under the hero. */
export const systemProfile: NumberedItem[] = [
  { title: "차량 제어 로직", description: "횡방향 4종 · 종방향 PID · 캘리브레이션" },
  { title: "SIL 회귀 검증", description: "2,043 시나리오 · 결정론 26/26" },
  { title: "C/C++ 제품 개발", description: "3년 · 빌드 · 통합 · 디버깅" },
];

/** Headline statistics band. */
export const experienceMetrics: StatMetric[] = [
  { value: "4종", label: "횡방향 제어기 구현·비교 (PP · Stanley · LQR · MPC)" },
  { value: "2,043", label: "SIL 회귀 시나리오 · NHTSA / Euro NCAP 기반" },
  { value: "0건", label: "CARLA 실시간 주행 24회 중 충돌" },
  { value: "26/26", label: "결정론 검증 · Windows ↔ Linux 비트 동일" },
];

/** How I work — 01 → 02 → 03. */
export const playbook: PlaybookStep[] = [
  {
    step: "01",
    title: "모델로 설계한다",
    description:
      "차량 모델과 제어 주기를 먼저 정하고, 제어 로직이 특정 시뮬레이터나 실행 환경에 묶이지 않도록 계층을 나눕니다.",
  },
  {
    step: "02",
    title: "시뮬레이션으로 검증한다",
    description:
      "사고 유형 기반 시나리오를 속도·거리·환경 파라미터로 쓸어 보고, 반복 실행으로 측정 노이즈부터 확인합니다.",
  },
  {
    step: "03",
    title: "데이터로 개선한다",
    description:
      "추종 오차·저크·TTC 같은 지표로 원인을 좁히고, 수정 후 같은 시나리오 세트로 회귀가 없는지 다시 확인합니다.",
  },
];

/** What I bring — 3 numbered value callouts. */
export const whatIBring: NumberedItem[] = [
  {
    title: "전공과 실무",
    description:
      "자동차공학 전공 위에 3년간의 C/C++ 상용 SW 개발·납품 경험을 더했습니다.",
  },
  {
    title: "검증 우선",
    description:
      "제어기를 만들면 그것을 검증할 도구부터 만들고, 그 도구가 틀릴 가능성까지 확인합니다.",
  },
  {
    title: "끝까지 추적",
    description:
      "좌표계·부호·단위처럼 눈에 안 띄는 연동 문제를 재현하고 측정해서 원인을 찾습니다.",
  },
];

export const companyProjectDisclaimer: CompanyProjectDisclaimer = {
  ko: "회사 프로젝트에 사용된 구조도와 흐름도는 실제 내부 설계를 그대로 공개하지 않고, 담당 업무와 문제 해결 방식을 중심으로 일반화해 재구성했습니다. 실제 제품 UI, 고객 데이터, 내부 모듈명과 비공개 시스템 정보는 포함하지 않았습니다.",
  en: "The diagrams are generalized reconstructions of my engineering experience and do not represent the company's actual internal architecture or confidential product information.",
};
