import type { SkillGroups, TechLogo } from "@/types/portfolio";

/** Core stack shown as logo tiles in About. */
export const techStack: TechLogo[] = [
  { name: "C++", src: "/logos/cplusplus.svg" },
  { name: "Python", src: "/logos/python.svg" },
  { name: "C#", src: "/logos/csharp.svg" },
  { name: ".NET", src: "/logos/dotnet.svg" },
  { name: "Git", src: "/logos/git.svg" },
  { name: "Visual Studio", src: "/logos/visualstudio.svg" },
];

/** Vehicle / simulation stack, shown as tiles after the core stack. */
export const techStackMore: TechLogo[] = [
  { name: "CARLA", src: "/logos/carla.svg" },
  { name: "ROS 2", src: "/logos/ros.svg" },
  { name: "gtest", src: "/logos/gtest.svg" },
  { name: "Docker", src: "/logos/docker.svg" },
  { name: "Linux", src: "/logos/linux.svg" },
];

export const skills: SkillGroups = {
  languages: ["C++", "Python", "C#", "SQL", "Shell"],
  engineering: [
    "횡방향 제어 (Pure Pursuit · Stanley · LQR · MPC)",
    "종방향 PID · 페달맵 캘리브레이션",
    "차량 모델 (Kinematic · Dynamic Bicycle)",
    "경로 계획 (Frenet Lattice · Behaviour FSM)",
    "SIL 회귀 검증",
    "결정론 측정 · Fault Injection",
    "주행 데이터 분석 · 튜닝",
    "취약점 진단 · 위협 모델링",
  ],
  domainAndTools: [
    "CARLA 0.9.16",
    "ROS 2 (Jazzy)",
    "gtest",
    "pytest",
    "Docker",
    "GitHub Actions",
    "SQLite · PostgreSQL",
    "Linux · WSL2",
    "Git",
    "Visual Studio",
  ],
  aboutHighlight: [
    "C++",
    "Python",
    "CARLA",
    "ROS 2",
    "LQR",
    "MPC",
    "SIL",
    "gtest",
  ],
};
