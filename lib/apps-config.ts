/**
 * 앱 실행 페이지에서 사용할 앱 목록 및 URL 설정
 * 각 앱의 실제 배포 URL로 변경하세요.
 */
export const APPS = [
  {
    id: "ml-auto-flow",
    title: "ML Auto Flow",
    description: "머신러닝 파이프라인 빌더",
    url: "https://www.insureautoflow.com/", // ML Auto Flow 배포 URL
  },
  {
    id: "dfa-auto-flow",
    title: "DFA Auto Flow",
    description: "DFA 및 재보험 프라이싱",
    url: "https://www.dfaautoflow.com/",
  },
  {
    id: "life-auto-flow",
    title: "Life Matrix Flow",
    description: "생명보험 보험료 산출",
    url: "https://life-matrix-flow.vercel.app/",
  },
] as const

export type AppId = (typeof APPS)[number]["id"]
