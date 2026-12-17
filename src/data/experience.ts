import type { ExperienceEntry } from "@/types/portfolio";

/** Career history in chronological order (oldest first). */
export const experience: ExperienceEntry[] = [
  {
    id: "education",
    tabLabel: "경북대학교",
    role: "경북대학교 자동차공학 학사",
    period: "2016 ~ 2020",
    bullets: ["자동차공학부 지능형자동차 전공"],
  },
  {
    id: "geospatial-academy",
    tabLabel: "공간정보 아카데미",
    role: "SW 개발 교육과정 · 공간정보 아카데미",
    period: "2023.06 ~ 2023.11",
    bullets: [
      "Java와 관계형 데이터베이스·SQL, 웹 개발의 요청·응답 흐름을 학습했습니다.",
      "최종 프로젝트로 GPS 위치·경로 공유 기능을 갖춘 Android 러닝 애플리케이션을 개발했습니다.",
    ],
  },
  {
    id: "podo-web",
    tabLabel: "포도(주)",
    role: "Web Developer @ 포도(주)",
    period: "2024.01 ~ 2024.06",
    bullets: [
      "국가산불위험예보시스템의 기능 개발과 운영을 맡아, 화면 입력부터 서버 응답·데이터 조회·좌표 변환·지도 표출까지 전체 흐름을 따라가며 오류를 재현하고 원인을 추적했습니다.",
      "수정 배포 후 기존 기능에 대한 영향도(회귀)를 검증했습니다.",
    ],
  },
  {
    id: "3dlabs",
    tabLabel: "3DLabs",
    role: "Software Engineer @ 3DLabs",
    period: "2024.07 ~ Present",
    bullets: [
      "C#/.NET 애플리케이션과 C++ 네이티브 처리 엔진, 외부 EXE·DLL을 P/Invoke와 작업지시 XML로 연동하는 4단계 모듈 인터페이스(입력·진행률·오류·결과)를 표준화했습니다.",
      "대용량 연산, 파일 입출력, 화면 처리를 분리한 멀티스레드 구조를 적용해 장시간 연산 중 화면이 멈추는 현상을 완화했습니다.",
      "드론의 GNSS·IMU 센서 데이터를 영상 좌표와 정합하는 처리 로직을 개발하고, 센서 노이즈와 불연속성으로 생기는 위치 편차를 재현해 원인을 분석했습니다.",
      "OpenGL 기반 뷰어를 DirectX 11 렌더링 엔진으로 전환해 수 GB 규모 영상의 표출 지연을 약 30% 줄였습니다(내부 테스트 기준).",
      "납품 환경에서 발생하는 DLL·경로·실행 권한·인코딩·런타임 설정 오류를 직접 재현하고 원인을 추적해 해결했습니다.",
      "「무인기 다중 초분광 센서 영상처리 SW」 특허(출원번호 10-2025-0200304, 청구항 9항)에 공동발명자로 등재됐으며, 2026년 7월 특허결정을 받았습니다.",
      "제품 내부의 인증정보 노출 구조와 MAC Address 기반 라이선스 우회 가능성을 직접 재현하고 TPM·DPAPI 기반 보호 구조로 2건 모두 조치를 완료했습니다.",
    ],
  },
  {
    id: "vehicle-control",
    tabLabel: "Vehicle Control",
    role: "차량 제어 · SIL 검증 · 개인 프로젝트 (CARLA)",
    period: "2026.08",
    bullets: [
      "Kinematic·Dynamic Bicycle 모델을 바탕으로 Pure Pursuit·Stanley·LQR·MPC 횡방향 제어기와 종방향 PID를 구현하고, 계획 5 Hz·제어 20 Hz로 주기를 분리했습니다.",
      "같은 제어 코드를 오프라인 시뮬레이터와 CARLA 0.9.16(Town04, 동기 20 Hz)에서 구동해, 6개 시나리오 × 4개 제어기 기준 오프라인 24/24, CARLA 21/24 통과와 충돌 0건을 확인했습니다.",
      "CARLA에서 스로틀·브레이크를 스윕해 가속도 명령을 페달 위치로 바꾸는 페달맵을 실측으로 캘리브레이션했습니다.",
      "NHTSA·Euro NCAP 사고 유형 17개를 파라미터 공간으로 확장한 2,043개 시나리오를 16개 워커로 병렬 실행하는 SIL 회귀 검증 하니스를 만들어 결함 11건을 찾았습니다(9건 수정).",
      "C++ 라이다·카메라 센서 모델과 ROS 2 노드를 작성하고 gtest 26개로 검증했으며, Python 테스트 361개를 GitHub Actions의 PR 게이트와 야간 실행에 연결했습니다.",
    ],
  },
];
