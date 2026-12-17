import type { DeckItem } from "@/types/portfolio";

/** Deep panels first — vehicle control personal projects, then security —
 * each written as 문제 정의 → 해결 과정 → 성과 및 레슨 런. The remaining work
 * stays as compact cards. Numbers are the measured ones from the CARLA
 * project; company copy stays generalized. */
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
    story: {
      problem:
        "경로 추종을 횡방향·종방향 제어로 나눠 직접 구현하고, 제어기 4종을 같은 조건에서 비교하고 싶었습니다. 그러려면 같은 제어 코드가 오프라인 시뮬레이터와 CARLA 0.9.16(Town04, 동기 20 Hz) 양쪽에서 수정 없이 돌아야 했습니다. 제어 로직이 시뮬레이터 API에 묶이면 비교 자체가 성립하지 않습니다.",
      process: [
        "Kinematic·Dynamic Bicycle 모델 위에 Pure Pursuit·Stanley·LQR·MPC 횡방향 제어기와 종방향 PID를 구현했습니다.",
        "계획은 5 Hz, 제어는 20 Hz로 주기를 나누고, 제어기가 계획 궤적을 절대 시간 기준으로 샘플링해 직전 계획도 올바른 지점부터 따라가게 했습니다.",
        "carla를 import하는 코드를 bridge 계층 하나로 제한하고, WorldInterface 하나로 두 실행 환경을 바꿔 끼웠습니다.",
        "CARLA와의 좌표계·조향 부호·스로틀 방향·1 step = 1 frame 같은 규약을 실제로 움직여 측정하는 브리지 점검 15개를 먼저 통과시켰습니다.",
        "처음 작성한 MPC는 LQR보다 나빴습니다(0.097 m vs 0.030 m). 예측 모델에서 피드포워드 항이 빠져 있었고 경사법이 반복 횟수 안에 수렴하지 않았던 두 원인을 찾아, 피드포워드를 예측에 넣고 FISTA로 바꿨습니다.",
      ],
      results: [
        "6개 시나리오 × 4개 제어기: 오프라인 24/24, CARLA 21/24 통과, 충돌 0건",
        "오프라인 고속 곡선(s06) 차선 추종 RMSE: MPC 0.020 < LQR 0.031 < Stanley 0.059 < Pure Pursuit 0.071 m (이론과 같은 순서)",
        "궤적 스티칭 허용치를 거리 대신 시간(0.25 s)으로 바꿔, 곡률이 바뀌는 구간의 차선 이탈을 4.6 m에서 0.077 m로 줄임",
        "재계획마다 기준점이 차량 앞쪽 계획점에 고정되던 결함 수정: 곡선 조향 흔들림 0.93° → 0.19°, 최대 횡방향 저크 LQR 4.34 → 1.34, MPC 4.04 → 1.64 m/s³ (오프라인 s02)",
      ],
      lesson:
        "같은 코드를 CARLA로 옮기자 타이어·서스펜션·변속기 동역학 때문에 오차가 약 2배로 커졌습니다. 측정 요레이트를 필터 없이 되먹이면 조향 명령이 매 틱 진동한다는 것도 실측에서야 보였습니다. CARLA 미달 3건 중 2건도 측정값을 미분해 되먹이는 LQR·MPC가 횡방향 저크 한계(4.0 m/s³)를 근소하게 넘은 경우로, 원인이 같았습니다. 모델에서 잘 동작하는 제어기와 실제 플랜트에서 잘 동작하는 제어기는 다르고, 그 차이는 측정으로만 드러난다는 것을 배웠습니다.",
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
    story: {
      problem:
        "제어 로직을 바꿀 때마다 주행을 눈으로 보고 판단하면 성능 저하를 놓칩니다. 게다가 충돌은 드물어서 충돌 횟수로는 안전도를 잴 수 없고, 통과·실패 2단 판정이면 임계값 하나하나가 논쟁이 됩니다. 커밋마다 같은 시나리오 세트로 자동 비교하는 검증 도구가 필요했습니다.",
      process: [
        "NHTSA·Euro NCAP 사고 유형 17개 템플릿을 속도·거리·날씨 파라미터로 확장해 2,043개 시나리오 인스턴스를 만들었습니다.",
        "충돌 여부 대신 여유도를 재는 TTC·THW·PET 지표와 PASS·WARN·FAIL 3단 판정을 도입했습니다.",
        "하나의 인터페이스 뒤에 제어 스택·IDM 기준 운전자·CARLA BasicAgent 3종을 바꿔 끼울 수 있게 설계했습니다.",
        "16개 워커로 병렬 실행하고 결과를 SQLite·PostgreSQL에 적재해 SQL로 회귀를 비교했습니다. GitHub Actions로 PR마다 26개 스모크 게이트를, 매일 밤 전체 세트를 돌립니다.",
        "회귀 임계값을 정하기 전에 같은 입력을 반복 실행해 측정 노이즈부터 확인하고, 결함 6종을 일부러 주입해 하니스가 실제로 잡아내는지 검사했습니다.",
      ],
      results: [
        "전체 실행 시간: 순차 10시간 18분 → 38.8분 (16 워커, 15.9×)",
        "결정론 26/26: 5회 반복, Windows·Python 3.12 ↔ Ubuntu·Python 3.10에서 모든 주행 지표가 비트 단위로 동일",
        "주입한 결함 6종 중 4종 검출, 실제 결함 11건 발견 · 9건 수정",
      ],
      lesson:
        "11건 중 6건은 제어 스택이 아니라 검증 도구 자신의 결함이었습니다. 오프라인 시뮬레이터의 최대 제동이 −2.5 m/s²로 제어기 가정(−6.0)과 달라, 하니스가 그동안 제어 스택을 잘못 실패시키고 있었습니다. 차간거리 추종 개입 거리가 30 m로 고정돼 22 m/s에서 목표 간격을 지나쳐 가속하던 결함은 정해진 시나리오가 아니라 속도 sweep에서만 드러났습니다. 검증 도구도 검증 대상이고, 결함은 시나리오가 아니라 파라미터 공간에 숨어 있다는 것을 배웠습니다.",
    },
  },
  {
    id: "longitudinal-pedal-map",
    group: "work",
    art: "pedalmap",
    image: "/images/projects/pedal-map-town04.png",
    imageAlt:
      "CARLA Town04에서 실측한 스로틀·브레이크 명령별 가속도 데이터와 피팅한 페달맵 곡선",
    imageWidth: 1600,
    imageHeight: 840,
    kicker: "개인 프로젝트 · 종방향 제어",
    titleKo: "종방향 속도 제어 · 페달맵 캘리브레이션",
    titleEn: "Longitudinal Control & Pedal-Map Calibration",
    oneLiner:
      "PID 피드백 + 실측 페달맵 피드포워드로, 목표 가속도를 차량이 실제로 내는 가속도와 일치시킴.",
    bullets: [
      "계획 가속도 피드포워드 + PID 피드백",
      "a = k·throttle − (c₀ + c₂·v²) 실측 피팅",
      "오프라인 ↔ CARLA 동일 모델 적용",
    ],
    technologies: ["Python", "CARLA", "NumPy", "PID"],
    metric: { value: "1.42 → 0.49", label: "CARLA 속도 추종 RMSE (m/s) · 시나리오 s01" },
    story: {
      problem:
        "제어 스택은 가속도로 계획하고 제어하지만, 차량은 0–1 범위의 스로틀·브레이크를 받습니다. 오프라인 시뮬레이터는 가속도를 스로틀에 비례하게 정의해 역변환이 정확했지만, CARLA에는 구동계·토크 곡선·공기저항이 있어 같은 명령이 더 작은 가속도를 냈습니다. 차량은 계획보다 계속 뒤처졌고, 위치 피드백이 포화되면서 속도 명령에 느린 톱니파가 생겼습니다.",
      process: [
        "종방향 제어기를 계획 가속도 피드포워드 + PID 피드백으로 구성해, 피드백은 모델 오차만 보정하게 했습니다.",
        "재계획마다 속도 목표가 계단처럼 바뀌어 미분 킥이 생기던 문제를, 오차가 아닌 측정 속도를 미분하도록 바꿔 없앴습니다. 출력이 포화된 방향으로는 적분을 멈추는 조건부 적분으로 와인드업을 막았습니다.",
        "캘리브레이션 스크립트로 Town04·Tesla Model 3에서 스로틀 0.3–0.9, 속도 6–27 m/s 구간을 실제 서버에 대고 스윕했습니다.",
        "구름저항(상수)과 공기저항(v²)을 분리한 모델 a = k·throttle − (c₀ + c₂·v²)로 스로틀 맵을, a = −(c₀′ + k_b·brake)로 브레이크 맵을 피팅했습니다.",
        "목표 가속도 → 페달 역변환과 페달 → 가속도 정방향 변환을 한 클래스에 두고, 오프라인 시뮬레이터도 같은 식을 쓰게 해 두 환경이 구조적으로 일치하도록 했습니다. 코스팅 근처 ±0.05 m/s² 데드밴드로 두 페달 사이 채터링도 막았습니다.",
      ],
      results: [
        "스로틀 맵 a = 11.632·thr − (4.703 + 0.00363·v²), 잔차 RMS 0.481 m/s²",
        "브레이크 맵 a = −(4.896 + 2.299·brk), 잔차 RMS 0.005 m/s²",
        "독립된 두 실험에서 추정한 무페달 주행저항 상수가 4% 이내로 일치 (4.703 vs 4.896)",
        "CARLA 속도 추종 RMSE 1.42 → 0.49 m/s (시나리오 s01)",
        "스윕을 다시 돌려 모든 샘플을 기록했을 때 같은 계수가 재현됨 (위 그래프가 그 실측 데이터)",
      ],
      lesson:
        "종방향 동작을 검증하던 중 오프라인 시뮬레이터의 브레이크 게인이 −2.5 m/s²로 계획기·제어기 가정(−6.0)과 어긋나 있던 것도 찾았고, 고친 뒤 선행차 급제동 시나리오가 충돌에서 PASS로 바뀌었습니다. 페달맵은 가정하지 말고 대상 차량에서 측정해야 하며, 맵이 틀리면 피드백 제어기가 모델 오차를 보정하느라 실제 외란에 대응할 여유를 잃는다는 것을 배웠습니다. 실측 데이터를 다시 그려 보니 스로틀 잔차가 무작위 노이즈가 아니라 속도에 따라 체계적으로 변했습니다(스로틀 0.3·5.8 m/s에서 +0.88 m/s²). 스로틀에 선형인 모델의 한계이므로, 다음 단계는 실차 캘리브레이션처럼 스로틀×속도 2차원 맵입니다.",
    },
  },
  {
    id: "lqr-embedded-c",
    group: "work",
    art: "pipeline",
    image: "/images/projects/lqr-c-back-to-back.png",
    imageAlt:
      "같은 입력 625틱을 Python과 C로 재생한 LQR 조향 명령 비교와 구현 간 오차(로그 스케일)",
    imageWidth: 1600,
    imageHeight: 840,
    kicker: "개인 프로젝트 · 임베디드 C",
    titleKo: "횡방향 LQR 제어기 임베디드 C 포팅",
    titleEn: "LQR Lateral Controller in Embedded C",
    oneLiner:
      "Python으로 검증한 LQR을 동적 할당 없는 C99로 옮기고, 매 틱 출력이 원본과 같음을 재생 시험으로 증명.",
    bullets: ["C99 · 동적 할당 0 · 반복 상한", "Python ↔ C 1,848틱 back-to-back", "20 Hz 고정 주기 태스크"],
    technologies: ["C99", "CMake", "CTest", "ASan/UBSan", "Linux"],
    metric: { value: "2.8e-17 rad", label: "Python 대비 최대 조향 오차 · 1,848틱" },
    story: {
      problem:
        "제어 알고리즘은 Python으로 검증했지만, 차량 제어기는 ECU에서 C로 동작합니다. ECU 코드는 힙을 쓰지 않고, 매 주기 실행 시간이 상한 안에 있어야 하며, 잘못된 입력에도 정해진 출력을 내야 합니다. 또 옮긴 코드가 검증한 알고리즘과 같다는 것을 눈대중이 아니라 수치로 보여야 했습니다.",
      process: [
        "오차 동역학 구성, Tustin 이산화, Riccati 반복, 게인 계산, 피드포워드, 포화까지 Python 구현을 단계별로 대응시켜 C99로 옮겼습니다. 모든 행렬은 호출자가 소유한 고정 크기 구조체(double 기준 272 B)에 두고, 전역 상태와 동적 할당을 없앴습니다.",
        "Riccati 반복에 60회 상한을 두어 최악 실행 시간이 정해지게 했습니다. NaN·Inf 입력에는 내부 상태를 건드리지 않고 조향 0과 오류 코드를 돌려주어, 액추에이터로 NaN이 나가는 경로를 없앴습니다.",
        "-Werror -Wconversion -Wpedantic 등 엄격한 경고 옵션으로 빌드하고, 라이브러리가 malloc·free를 참조하면 실패하는 테스트를 CTest에 넣어 '동적 할당 0'을 규칙이 아니라 검사 항목으로 만들었습니다.",
        "Python 제어기가 시나리오 3개를 주행하며 매 틱 받은 입력과 낸 출력을 기록하고, C 구현에 같은 입력을 재생해 비교하는 back-to-back 시험을 만들었습니다. 단정밀도 FPU 타깃을 위한 float32 빌드도 같은 시험에 넣었습니다.",
        "절대 시각 기반(clock_nanosleep) 20 Hz 주기 태스크로 실행 시간과 지터를 측정했습니다.",
      ],
      results: [
        "1,848틱 back-to-back: double 최대 조향 오차 2.8e-17 rad, Riccati 반복 횟수까지 매 틱 일치",
        "float32 빌드 최대 오차 2.7e-8 rad",
        "lqr_step 실행 시간 0.12 µs(warm) / 2.6 µs(cold), 20 Hz 470주기 오버런 0 (WSL2, 비실시간 커널)",
        "AddressSanitizer·UBSan 통과, 동적 할당 0을 CTest로 강제",
      ],
      lesson:
        "포팅이 맞았는지는 '비슷하게 돈다'가 아니라 같은 입력에서 같은 출력이 나오는지로 증명해야 한다는 것을 배웠습니다. 비교 그래프에서 곡선 구간의 조향이 0.2초마다 0.8°씩 튀는 것이 보였는데, 두 구현이 똑같이 튀었기 때문에 포팅이 아니라 입력 쪽 문제라고 바로 좁힐 수 있었습니다. 추적해 보니 재계획 주기(0.2 s)마다 새 궤적이 차량보다 약 0.8 m 앞에서 시작해, 투영이 첫 점에 고정되면서 곡선 앞쪽의 헤딩을 기준으로 삼고 있었습니다. 첫 구간을 뒤로 연장해 투영하도록 고쳐 흔들림을 0.93°에서 0.19°로 줄였습니다. 대신 그 튐이 곡선 안쪽으로 조향을 더해 가리고 있던 LQR의 정상상태 오프셋이 드러나 차선 RMSE는 조금 늘었고(0.081 → 0.094 m), 이것이 다음 과제입니다. 실제 타깃(라즈베리파이·MCU) 크로스 컴파일과 MISRA C 점검은 아직 하지 않았습니다.",
    },
  },
  {
    id: "can-e2e-uds",
    group: "work",
    art: "pipeline",
    image: "/images/projects/can-failsafe-timeline.png",
    imageAlt:
      "CARLA 주행 중 ADCU 명령 프레임 300 ms 단절 후 VCU fail-safe로 정지하는 과정을 CAN 로그에서 디코드한 그래프",
    imageWidth: 1600,
    imageHeight: 840,
    kicker: "개인 프로젝트 · 차량 통신",
    titleKo: "CAN 통신 · E2E 보호 · UDS 진단 계층",
    titleEn: "CAN, E2E Protection & UDS Diagnostics",
    oneLiner:
      "제어 명령과 차량 상태를 DBC로 정의한 CAN 프레임으로 주고받고, 통신 고장을 감지해 안전 정지하며, UDS로 진단하는 계층을 추가.",
    bullets: ["DBC · cantools · python-can", "AliveCounter + CRC8 E2E · fail-safe", "UDS(ISO 14229) over ISO-TP"],
    technologies: ["Python", "CAN", "DBC", "UDS", "ISO-TP", "CARLA"],
    metric: { value: "100 ms", label: "명령 프레임 단절 → fail-safe 래치 (CARLA, 고장 주입)" },
    story: {
      problem:
        "제어 스택은 차량에 함수 호출로 명령을 보내고 있었습니다. 실제 차량에서는 제어기(ADCU)와 차량 제어 유닛(VCU)이 CAN으로 통신하고, 신호는 양자화되며, 프레임은 빠지거나 깨지거나 멈출 수 있습니다. 통신 고장을 감지해 안전하게 멈추는 동작도, 그 이력을 진단 도구로 읽을 경로도 없었습니다.",
      process: [
        "DBC에 20 Hz 프레임 두 개를 정의했습니다. ADCU_CtrlCmd(0x110)는 조향·스로틀·브레이크, VCU_VehicleState(0x120)는 차속·요레이트·가속도·고장 플래그입니다. 인코딩·디코딩은 cantools로 DBC에서 직접 하고 python-can으로 송수신하며, 같은 코드가 리눅스 SocketCAN(vcan0)에서도 동작합니다.",
        "각 프레임에 4비트 AliveCounter와, Data ID를 포함한 CRC8(SAE J1850)을 넣었습니다. AUTOSAR E2E Profile 1의 개념을 따랐지만 규격 준수를 주장하지는 않습니다. 수신 측은 프레임 결손·CRC 오류·카운터 정지를 구분해 판정합니다.",
        "VCU 게이트웨이는 불량 주기를 2주기까지 직전 명령으로 버티고, 그 이상이면 fail-safe를 래치합니다. 조향은 유지하고, 스로틀을 먼저 풀고 브레이크를 0.3까지 거는데 둘 다 초당 1.0의 램프로 바꿉니다. 해제는 CtrlEnable을 다시 올려 재인게이지할 때만 됩니다.",
        "ISO-TP(0x7E0/0x7E8) 위에 UDS 서버를 구현했습니다. 세션 제어, TesterPresent와 S3 타임아웃, ReadDataByIdentifier(SW 버전·페달맵·E2E 카운터), seed/key SecurityAccess와 3회 실패 잠금, 확장 세션과 잠금 해제 상태에서만 허용되는 WriteDataByIdentifier, DTC 조회·삭제를 지원합니다. DTC는 실제로 주입한 통신 고장에서 기록됩니다.",
        "주행 중 프레임 결손·비트 반전·송신 정지를 주입하는 fault injection을 만들고, 모든 프레임을 Vector ASC 형식으로 기록해 CANalyzer 같은 도구로도 열 수 있게 했습니다. 위 그래프는 그 로그를 DBC로 디코드해 그린 것입니다.",
      ],
      results: [
        "CAN 경유 전후 주행 품질 동일: CARLA s02 차선 편차 RMSE 0.1890 m로 직접 호출과 같음",
        "300 ms 단절·CRC 오류·카운터 정지 모두 첫 결손 100 ms 후 fail-safe 래치, CARLA에서 10.4 m/s에서 1.75 s·12.9 m 만에 정지",
        "fail-safe 진입 저크(VCU 출력 기준, CARLA): 계단 입력 111 → 램프 11.6 m/s³",
        "50 ms 단일 결손은 fail-safe 없이 통과 (과민 반응 방지)",
        "UDS 세션: 잠금 상태 쓰기 거부(NRC 0x33) → 잠금 해제 → 설정 변경 → 고장 DTC 조회·삭제 확인, CAN 계층 테스트 21개",
      ],
      lesson:
        "처음엔 fail-safe 페달을 계단으로 걸었고, 실측 페달맵으로 계산하면 VCU 출력의 저크가 111 m/s³였습니다. 안전 정지도 탑승자에게는 충격이라 램프로 바꿔 11.6 m/s³로 낮췄고, 대가로 정지 거리가 2.4 m 늘었습니다. 이 과정에서 두 가지를 배웠습니다. 첫째, 처음 본 저크 수치는 VCU가 무시하던 ADCU 명령에서 계산된 것이라 fail-safe를 재지 못하고 있었습니다. 지표가 무엇을 측정하는지부터 확인해야 합니다. 둘째, 시나리오 판정기가 fail-safe로 경로의 20%에서 멈춘 주행도 PASS로 처리했습니다(진행률 하한 0.15). 하한을 0.9로 올리고, 일부러 일찍 멈추는 시나리오만 자체 하한을 두게 했습니다. 고장 주입 결과는 판정 기준까지 함께 점검해야 의미가 있습니다. seed/key는 자리표시자 알고리즘이며, 실제로는 HSM 기반 키와 MAC이 필요하다는 점을 코드와 문서에 명시했습니다.",
    },
  },
  {
    id: "line-tracer",
    group: "work",
    art: "linetracer",
    kicker: "현대 NGV 자율주행 제어 과정 · 임베디드",
    titleKo: "라즈베리파이 자율주행 라인트레이서",
    titleEn: "Raspberry Pi Line Tracer",
    oneLiner:
      "특정 위치에서만 일어나는 라인 이탈을 단서로 원인을 추론하고, 카메라 위치 설계를 바꿔 해결.",
    bullets: ["카메라 인지 → 조향 제어", "카메라 위치 6케이스 주행 시험"],
    technologies: ["Raspberry Pi", "Linux", "Python", "OpenCV"],
    metric: { value: "이탈 0", label: "카메라를 좌측 앞바퀴로 옮긴 후 전 구간" },
    story: {
      problem:
        "현대 NGV의 자율주행 자동차 제어 기술 과정을 수료한 뒤, 배운 이론을 직접 적용해 보려고 라즈베리파이로 라인트레이서를 만들었습니다. 카메라로 라인을 인식해 조향하는 차량이었는데, 주행 중 코스 전체가 아니라 특정 라인에서만 반복해서 이탈하는 현상이 생겼습니다.",
      process: [
        "원인 후보는 여러 가지였지만, 코스 전체가 아니라 특정 위치에서만 이탈한다는 점을 단서로 삼았습니다. 위치에 따라 달라지는 것이라면 차량 내부보다 그 위치의 입력 조건이 원인일 가능성이 높다고 판단했습니다.",
        "이탈이 일어나는 위치에서 카메라 영상을 따로 확인했습니다. 다른 구간과 비교해 그 위치에서만 영상 품질이 눈에 띄게 떨어져 있었습니다.",
        "카메라가 차량 중앙에 달려 있는 구조 때문에, 그 위치에서는 노면 반사와 차량 자체의 그림자가 카메라 시야의 라인 위에 겹친다는 것을 확인했습니다. 라인을 놓친 것은 조향이 아니라 인지 단계의 문제였습니다.",
        "제어 로직을 손대기 전에 입력 조건부터 바꾸기로 하고, 카메라 장착 위치를 6가지 케이스로 나눠 같은 코스에서 각각 주행 시험을 했습니다.",
        "6개 케이스 중 반사와 그림자의 영향을 피할 수 있는 좌측 앞바퀴 위치로 카메라를 옮겼습니다.",
      ],
      results: [
        "카메라를 좌측 앞바퀴로 옮긴 뒤, 이탈하던 위치를 포함해 전 구간에서 이탈 0",
        "현상(특정 위치 이탈) → 단서(위치 의존성) → 원인(차체 구조로 인한 영상 품질 저하) → 설계 변경(카메라 위치)까지 추론과 시험으로 연결",
      ],
      lesson:
        "답은 문제 속에 있었습니다. '특정 위치에서만'이라는 증상의 조건이 원인을 가리키고 있었고, 논리적으로 추론해 정확한 원인을 찾는 것이 곧 해결이었습니다. 제어 출력이 이상해도 원인은 제어기 밖, 센서 입력에 있을 수 있다는 것도 배웠습니다. 이후 CARLA 프로젝트에서 측정 신호를 그대로 믿지 않고 먼저 검증한 것도 이 경험에서 이어졌습니다.",
    },
  },

  /* ---- Security (deep panels) ---- */
  {
    id: "product-security-assessment",
    group: "security",
    art: "pentest",
    kicker: "3DLabs · 상용 제품 보안 진단",
    titleKo: "상용 제품 인증·라이선스 취약점 진단",
    titleEn: "Product Security Assessment",
    oneLiner:
      "관리자 인증정보 노출과 MAC Spoofing 라이선스 우회를 재현하고 TPM·DPAPI 기반 보호 구조로 2건 모두 조치 완료.",
    bullets: [
      "소스코드 보안 리뷰 · 인증정보 추적",
      "MAC Spoofing 라이선스 우회 재현",
      "TPM·DPAPI 기반 보호 구조로 조치",
    ],
    technologies: [
      "Source Code Review",
      "Threat Modeling",
      "Windows Security",
      "TPM · DPAPI",
    ],
    metric: { value: "2건", label: "취약점 발견 → 조치 완료" },
    story: {
      problem:
        "공공·연구기관에 납품되는 사내 상용 SW는 서버 검증이 없는 오프라인 환경에서 동작해, 제품이 혼자서 인증과 라이선스를 판단해야 했습니다. 그렇다면 판단 근거가 클라이언트 안에 남아 있을 것이라는 가설로 진단을 시작했습니다.",
      process: [
        "소스코드 보안 리뷰로 Admin 계정 인증정보와 해시값이 프로그램 내부에 노출될 수 있는 구조를 찾았습니다.",
        "라이선스가 MAC Address라는 하드웨어 식별값 하나만 신뢰한다는 점을 확인했습니다.",
        "인증정보가 탈취됐을 때의 권한 상승 경로를 정리하고, MAC Spoofing으로 라이선스 인증을 우회하는 시나리오와 라이선스 정보 복제를 직접 재현했습니다.",
        "오프라인 제약을 고려해 TPM·DPAPI 같은 OS·하드웨어 기반 키 보호로 바꿔 조치하고, 위협 모델링 기반 가이드를 작성했습니다.",
      ],
      results: [
        "프로그램 내부 분석만으로 관리자 권한을 얻을 수 있던 경로를 배포 전에 제거",
        "MAC Address 하나만 믿던 라이선스 인증을 TPM·DPAPI 기반 키 보호로 바꿔 우회 경로 차단, 수정 후 같은 시나리오가 더 이상 성립하지 않음을 재확인",
      ],
      lesson:
        "외부 검증 없이 혼자 판단하는 장치는, 그 판단 근거를 공격자도 손에 쥐고 있다고 가정해야 합니다. 키와 인증 정보는 소프트웨어가 아니라 하드웨어 신뢰 기반에 둬야 한다는 원칙을 직접 확인했고, 차량 ECU가 HSM에 키를 두는 것도 같은 이유라고 이해하고 있습니다.",
    },
    note: "회사 제품 정보 보호를 위해 제품명과 상세 절차, 코드는 공개하지 않고 진단 구조만 일반화해 기술했습니다.",
  },
  {
    id: "metamask-bug-bounty",
    group: "security",
    art: "authz",
    kicker: "Bug Bounty · HackerOne",
    titleKo: "MetaMask 취약점 발견 · 보상 획득",
    titleEn: "Bug Bounty · MetaMask (HackerOne)",
    oneLiner:
      "글로벌 Web3 지갑의 오픈소스 코드베이스를 감사해 찾은 취약점이 유효로 인정.",
    bullets: [
      "오픈소스 코드베이스 소스코드 감사",
      "로컬 재현 검증 · PoC 작성",
      "HackerOne 책임공개 → 보상 획득",
    ],
    technologies: ["Source Code Audit", "Web3 / Wallet", "PoC", "HackerOne"],
    metric: { value: "Bounty", label: "취약점 1건 유효 인정 · 2026.09" },
    story: {
      problem:
        "전 세계 수천만 명이 쓰는 Web3 지갑 MetaMask의 공개 버그바운티(HackerOne)에 참여했습니다. 코드베이스가 방대해서, 공개된 범위 안에서 어디부터 볼지를 먼저 정해야 했습니다.",
      process: [
        "사용자 자산과 직접 맞닿는 처리 경로부터 범위를 좁혀 소스코드를 감사했습니다.",
        "보안 로직과 권한·신뢰 경계를 코드 수준에서 추적해, 입력이 검증 없이 신뢰되는 지점과 예외 경로를 후보로 정리했습니다.",
        "의심되는 동작을 로컬 환경에서 반복 재현해 발생 조건을 좁히고, 제3자가 그대로 따라 할 수 있는 PoC로 정리했습니다.",
        "영향도 분석과 완화 방향을 담은 기술 보고서를 제출하고, 이후 보완 요청까지 대응했습니다.",
      ],
      results: [
        "제보한 취약점 1건이 유효로 인정되어 HackerOne 버그바운티 보상 획득 (2026.09)",
        "제보 → 재현 → 보고 → 보완 대응까지 책임공개(Responsible Disclosure) 절차 전 과정 경험",
      ],
      lesson:
        "취약점은 기능 한가운데가 아니라 신뢰 경계에서 생깁니다. 외부 입력이 어디서 검증 없이 신뢰되는지를 먼저 보는 관점은, 통신·센서·무선 업데이트로 외부와 연결된 SDV 제어 SW에도 그대로 적용된다고 생각합니다.",
    },
    note: "상세 공격 절차와 PoC 코드는 책임공개(Responsible Disclosure) 절차에 따라 공개하지 않습니다.",
  },

  /* ---- Vehicle · Embedded & Foundation (cards) ---- */
  {
    id: "cpp-sensor-models",
    group: "embedded",
    art: "sensorfx",
    kicker: "개인 프로젝트 · C++ · ROS 2",
    titleKo: "C++ 센서 모델 · ROS 2 노드",
    titleEn: "C++ Sensor Models",
    oneLiner:
      "라이다 드롭아웃·모션 왜곡, 카메라 노이즈를 C++로 모델링하고 gtest로 성질을 검증.",
    bullets: ["헤더 온리 모델 + ROS 2 필터 노드", "gtest 26개 · 처리량 벤치마크"],
    technologies: ["C++", "ROS 2", "gtest", "CMake"],
    metric: { value: "52.4M pts/s", label: "라이다 드롭아웃 처리량" },
  },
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
];
