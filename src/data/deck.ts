import type { DeckItem } from "@/types/portfolio";

/** Vehicle control work first (deep panels), then the vehicle/embedded pieces
 * and the C/C++ product background (compact cards). Numbers are the measured
 * ones from the CARLA project; company copy stays generalized. */
export const deckItems: DeckItem[] = [
  /* ---- Vehicle Control (deep panels) ---- */
  {
    id: "carla-control-stack",
    group: "work",
    art: "pipeline",
    image: "/images/projects/carla-controller-comparison.png",
    imageAlt:
      "CARLA 고속 곡선 시나리오에서 LQR·Pure Pursuit·Stanley 제어기의 횡방향 오차와 조향각 비교 그래프",
    imageWidth: 1320,
    imageHeight: 770,
    kicker: "개인 프로젝트 · CARLA 0.9.16",
    titleKo: "차량 경로 추종 제어 스택",
    titleEn: "Planning & Control Stack on CARLA",
    oneLiner:
      "같은 제어 코드를 오프라인 시뮬레이터와 CARLA에서 구동하며 횡방향 제어기 4종을 비교.",
    bullets: [
      "Pure Pursuit · Stanley · LQR · MPC + 종방향 PID",
      "계획 5 Hz · 제어 20 Hz 주기 분리",
      "시뮬레이터 의존성을 bridge 계층에 격리",
    ],
    technologies: ["Python", "CARLA", "ROS 2", "Bicycle Model"],
    metric: { value: "21/24", label: "CARLA 실시간 주행 통과 · 충돌 0" },
    detail: {
      customerContext:
        "경로 추종을 횡방향·종방향 제어로 나눠 직접 구현하고, 같은 코드를 오프라인 시뮬레이터와 CARLA 0.9.16(Town04, 동기 20 Hz)에서 모두 구동하는 것이 목표였습니다.",
      ambiguity:
        "제어기를 바꿔 끼우며 공정하게 비교하려면 제어 로직이 시뮬레이터에 의존하면 안 됐습니다. carla를 import하는 코드를 bridge 계층 하나로 제한하고, 나머지는 데이터클래스만 다루는 순수 코드로 남겼습니다.",
      engineering:
        "Kinematic·Dynamic Bicycle 모델 위에 Pure Pursuit·Stanley·LQR·MPC 횡방향 제어기와 종방향 PID를 구현했습니다. 계획은 5 Hz, 제어는 20 Hz로 돌리고, 제어기는 계획 궤적을 절대 시간 기준으로 샘플링해 오래된 계획도 올바른 지점부터 따라가게 했습니다.",
      delivery:
        "WorldInterface 하나로 두 실행 환경을 바꿔 끼웠고, CARLA와의 좌표계·부호·단위 규약(스로틀 방향, 조향 부호, 1 step = 1 frame 등)을 실제로 움직여 측정하는 브리지 점검 15개를 먼저 통과시켰습니다.",
      validation:
        "6개 시나리오 × 4개 제어기로 오프라인 24/24, CARLA 21/24 통과와 충돌 0건을 확인했습니다. 미달 3건 중 2건은 측정 상태를 미분해 되먹이는 LQR·MPC만 횡방향 저크 한계(4.0 m/s³)를 근소하게 넘은 경우로, 원인이 같았습니다.",
      impact:
        "오프라인 고속 곡선(s06)에서 차선 추종 RMSE가 MPC 0.020 m < LQR 0.030 < Stanley 0.059 < Pure Pursuit 0.071 m로 이론과 같은 순서로 나왔습니다. 같은 코드를 CARLA로 옮기면 타이어·서스펜션·변속기 동역학 때문에 오차가 약 2배로 커졌고, 그 차이를 그대로 기록했습니다.",
      reusableLearning:
        "측정 요레이트를 필터 없이 되먹이면 조향 명령이 매 틱 진동해 1차 필터를 공유하도록 고쳤고, 궤적 스티칭 허용치를 거리 대신 시간(0.25 s)으로 바꿔 곡률 변화 구간의 차선 이탈을 4.6 m에서 0.077 m로 줄였습니다.",
    },
    note: "그래프는 CARLA 고속 곡선 시나리오(s06)에서 LQR·Pure Pursuit·Stanley를 실측한 결과입니다(MPC는 별도 실행). 통과 기준은 오프라인에서 정한 값을 바꾸지 않고 CARLA 결과에 그대로 적용했습니다.",
  },
  {
    id: "avcheck-sil-harness",
    group: "work",
    art: "harness",
    kicker: "개인 프로젝트 · SIL 회귀 검증",
    titleKo: "시나리오 기반 SIL 회귀 검증 하니스",
    titleEn: "AVCheck — Scenario Regression Harness",
    oneLiner:
      "사고 유형 시나리오를 파라미터로 확장해 제어 스택을 커밋마다 자동 회귀 검증.",
    bullets: [
      "NHTSA · Euro NCAP 17개 템플릿 → 2,043 인스턴스",
      "TTC · THW · PET 여유도 지표 · 3단 판정",
      "결정론 측정 · Fault Injection · SQL 회귀 비교",
    ],
    technologies: ["Python", "SQL", "Docker", "GitHub Actions"],
    metric: { value: "2,043", label: "야간 회귀 시나리오 · 16 워커 15.9× 병렬" },
    detail: {
      customerContext:
        "제어 로직을 바꿀 때마다 주행을 눈으로 보고 판단하면 성능 저하를 놓칩니다. 커밋마다 같은 시나리오 세트로 자동 비교하는 검증 도구가 필요했습니다.",
      ambiguity:
        "충돌은 드물어서 충돌 횟수로는 안전도를 측정할 수 없었고, 통과·실패 2단 판정이면 임계값 하나하나가 논쟁이 됐습니다. 여유도를 재는 TTC·THW·PET 지표와 PASS·WARN·FAIL 3단 판정으로 정했습니다.",
      engineering:
        "NHTSA·Euro NCAP 사고 유형 17개 템플릿을 속도·거리·날씨 파라미터로 확장해 2,043개 인스턴스를 만들고, 하나의 인터페이스 뒤에 제어 스택·IDM 기준 운전자·CARLA BasicAgent 3종을 바꿔 끼울 수 있게 했습니다.",
      delivery:
        "16개 워커 병렬 실행으로 순차 10시간 18분을 38.8분(15.9×)으로 줄이고, 결과를 SQLite·PostgreSQL에 적재해 SQL 10종으로 분석했습니다. GitHub Actions로 PR마다 26개 인스턴스 스모크 게이트, 매일 밤 전체 세트를 돌립니다.",
      validation:
        "26개 인스턴스를 5회 반복해 모든 주행 지표가 비트 단위로 같았고, Windows·Python 3.12와 Ubuntu·Python 3.10에서도 26/26 동일했습니다. 회귀 임계값은 이렇게 측정한 노이즈 위에 둡니다. 결함 6종을 일부러 넣어 4종을 검출했습니다.",
      impact:
        "결함 11건을 찾아 9건을 고쳤습니다. 예를 들어 차간거리 추종 개입 거리가 30 m로 고정돼 22 m/s에서는 목표 간격을 지나쳐 가속하던 결함은, 정해진 시나리오가 아니라 속도 sweep에서만 드러났습니다.",
      reusableLearning:
        "11건 중 6건은 검증 도구 자신의 결함이었습니다. 시뮬레이터의 최대 제동이 −2.5 m/s²로 제어기 가정(−6.0)과 달라 하니스가 줄곧 제어 스택을 잘못 실패시키고 있었습니다. 검증 도구도 검증 대상이라는 것을 배웠습니다.",
    },
  },

  /* ---- Vehicle · Embedded ---- */
  {
    id: "pedal-map-calibration",
    group: "security",
    art: "pedalmap",
    kicker: "종방향 제어 · 캘리브레이션",
    titleKo: "종방향 페달맵 캘리브레이션",
    titleEn: "Longitudinal Pedal-Map Calibration",
    oneLiner:
      "Town04·Model 3에서 스로틀 0.3–0.9, 6–27 m/s를 스윕해 가속도 명령 → 페달 맵을 실측 피팅.",
    bullets: [
      "a = k·pedal − (c₀ + c₂·v²) 모델 피팅",
      "두 피팅의 주행 저항 상수가 4% 이내로 일치",
    ],
    technologies: ["Python", "CARLA", "NumPy"],
    metric: { value: "0.005 m/s²", label: "브레이크 맵 피팅 잔차 RMS" },
  },
  {
    id: "cpp-sensor-models",
    group: "security",
    art: "sensorfx",
    kicker: "C++ · ROS 2",
    titleKo: "C++ 센서 모델 · ROS 2 노드",
    titleEn: "C++ Sensor Models",
    oneLiner:
      "라이다 드롭아웃·모션 왜곡, 카메라 노이즈를 C++로 모델링하고 gtest로 성질을 검증.",
    bullets: ["헤더 온리 모델 + ROS 2 필터 노드", "gtest 26개 · 처리량 벤치마크"],
    technologies: ["C++", "ROS 2", "gtest", "CMake"],
    metric: { value: "52.4M pts/s", label: "라이다 드롭아웃 처리량" },
  },
  {
    id: "line-tracer",
    group: "security",
    art: "linetracer",
    kicker: "현대 NGV · 임베디드",
    titleKo: "라즈베리파이 자율주행 라인트레이서",
    titleEn: "Raspberry Pi Line Tracer",
    oneLiner: "카메라 인지부터 조향 제어까지 임베디드 보드에서 직접 구현.",
    bullets: ["카메라 인지 → 조향 제어", "카메라 위치 6케이스 실험"],
    technologies: ["Raspberry Pi", "Linux", "Python", "OpenCV"],
    metric: { value: "이탈 0", label: "6케이스 실험 후 전 구간 안정" },
  },

  /* ---- Engineering Foundation ---- */
  {
    id: "directx-rendering-engine",
    group: "embedded",
    art: "roi",
    image: "/images/projects/directx-rendering-engine.png",
    imageAlt: "대용량 영상 렌더링 엔진 기존 방식 대비 개선 포인트 비교도",
    imageWidth: 1672,
    imageHeight: 941,
    kicker: "3DLabs · C++ 네이티브",
    titleKo: "대용량 영상 렌더링 엔진",
    titleEn: "DirectX 11 Rendering Engine",
    oneLiner: "C++과 GPU를 직접 다루며 메모리·리소스 경계를 설계.",
    bullets: ["화면 ROI 계산 → 필요한 블록만 GPU 업로드", "OpenGL → DirectX 11 전환"],
    technologies: ["C++", "Direct3D 11", "HLSL"],
    metric: { value: "지연 30%↓", label: "최대 ~10GB 영상 표출" },
    note: "보안상 실제 UI·데이터는 공개하지 않고 처리 구조만 재구성했습니다.",
  },
  {
    id: "image-processing-platform",
    group: "embedded",
    art: "pipeline",
    image: "/images/projects/image-processing-platform.png",
    imageAlt: "영상처리·분석 플랫폼 통합 처리 파이프라인 개념도",
    imageWidth: 1672,
    imageHeight: 941,
    kicker: "3DLabs · 센서 데이터 · 시스템 통합",
    titleKo: "무인기 초분광 영상처리 SW",
    titleEn: "Multi-Sensor Image Processing Platform",
    oneLiner:
      "GNSS·IMU 센서 데이터를 영상과 정합하고, C# UI와 C++ 엔진을 하나의 제품으로 통합.",
    bullets: [
      "GNSS · IMU 메타데이터 정합",
      "C# ↔ C++ P/Invoke · 외부 EXE·DLL 연동",
      "처리 시간 약 20% 단축",
    ],
    technologies: ["C++", "C#", "P/Invoke", "GDAL"],
    metric: { value: "특허", label: "2026.07 특허결정 · 공동발명자" },
  },
  {
    id: "product-security-assessment",
    group: "embedded",
    art: "pentest",
    kicker: "3DLabs · 사이버보안",
    titleKo: "제품 인증·라이선스 취약점 진단",
    titleEn: "Product Security Assessment",
    oneLiner:
      "관리자 인증정보 노출과 MAC Spoofing 라이선스 우회를 재현하고 TPM·DPAPI 기반 개선안 도출.",
    bullets: ["소스코드 보안 리뷰", "MetaMask 버그바운티 유효 인정 (HackerOne)"],
    technologies: ["Threat Modeling", "Windows Security", "TPM · DPAPI"],
    metric: { value: "2건", label: "제품 취약점 발견 → 조치" },
  },
];
