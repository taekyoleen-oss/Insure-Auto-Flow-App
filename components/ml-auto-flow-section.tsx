"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Brain, 
  Zap, 
  Shield, 
  BarChart3, 
  Code, 
  Sparkles,
  Database,
  GitBranch,
  Eye,
  FileText,
  ArrowRight,
  CheckCircle2,
  PlayCircle,
  Layers,
  TrendingUp,
  Users,
  BookOpen
} from "lucide-react"

const mainFeatures = [
  {
    icon: Layers,
    title: "시각적 파이프라인 빌더",
    description: "드래그 앤 드롭 인터페이스로 복잡한 코드 없이 시각적으로 워크플로우 구성",
    details: [
      "자동 실행 순서 결정",
      "실시간 결과 확인",
      "직관적인 모듈 연결"
    ]
  },
  {
    icon: Zap,
    title: "브라우저 내 실행",
    description: "Pyodide를 활용하여 브라우저에서 직접 Python 코드 실행",
    details: [
      "서버 불필요",
      "즉시 실행",
      "프라이버시 보호"
    ]
  },
  {
    icon: Database,
    title: "풍부한 모듈 라이브러리",
    description: "70개 이상의 모듈로 데이터 분석의 모든 단계를 지원",
    details: [
      "데이터 처리 및 전처리",
      "머신러닝 모델",
      "통계 분석"
    ]
  },
  {
    icon: Sparkles,
    title: "AI 기반 자동화",
    description: "목표나 데이터를 설명하면 자동으로 최적의 파이프라인 생성",
    details: [
      "AI 파이프라인 생성",
      "AI 데이터 분석",
      "스마트 추천"
    ]
  },
  {
    icon: BarChart3,
    title: "상세한 시각화",
    description: "통계 차트, 모델 성능 시각화, 데이터 미리보기 제공",
    details: [
      "다양한 차트 타입",
      "실시간 시각화",
      "인터랙티브 대시보드"
    ]
  },
  {
    icon: FileText,
    title: "자동 문서화",
    description: "각 모듈별 PowerPoint 프레젠테이션 자동 생성",
    details: [
      "PPT 자동 생성",
      "AI 기반 설명",
      "코드 생성"
    ]
  }
]

const modules = [
  {
    category: "데이터 처리",
    items: ["데이터 로드 (CSV, Excel)", "결측치 처리", "정규화", "인코딩", "데이터 필터링 및 변환", "데이터 조인 및 결합"]
  },
  {
    category: "데이터 분석",
    items: ["기술 통계량 분석", "상관관계 분석", "이상치 탐지", "가설 검정", "정규성 검정"]
  },
  {
    category: "머신러닝 모델",
    items: ["지도 학습 (회귀, 분류)", "비지도 학습 (클러스터링, PCA)", "통계 모델 (OLS, 포아송 등)", "고급 모델 (사망률 예측)"]
  },
  {
    category: "모델 평가",
    items: ["성능 지표 계산", "혼동 행렬 시각화", "예측 결과 분석"]
  }
]

const useCases = [
  {
    icon: TrendingUp,
    title: "비즈니스 분석",
    examples: ["고객 이탈 예측", "매출 예측", "고객 세분화", "시장 분석"]
  },
  {
    icon: BookOpen,
    title: "연구 및 학술",
    examples: ["통계 분석", "가설 검정", "데이터 탐색", "실험 결과 분석"]
  },
  {
    icon: Shield,
    title: "보험 및 액추어리",
    examples: ["사망률 예측", "리스크 모델링", "손실 예측", "재보험 분석"]
  },
  {
    icon: Users,
    title: "교육",
    examples: ["머신러닝 학습", "데이터 과학 교육", "실습 프로젝트", "개념 이해"]
  }
]

const quickStartSteps = [
  {
    step: "1",
    title: "데이터 로드",
    description: "Toolbox에서 'Load Data' 모듈을 Canvas로 드래그하고 CSV 파일을 선택하세요."
  },
  {
    step: "2",
    title: "파이프라인 구성",
    description: "필요한 모듈을 추가하고 연결하여 데이터 처리 및 모델 훈련 파이프라인을 구성하세요."
  },
  {
    step: "3",
    title: "실행 및 결과 확인",
    description: "'Run' 버튼을 클릭하면 자동으로 실행되고, 'View Details'로 상세 결과를 확인하세요."
  }
]

export function MLAutoFlowSection() {
  return (
    <section id="ml-auto-flow" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* 헤더 */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            ML Auto Flow
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl text-balance mb-4">
            머신러닝 워크플로우를{" "}
            <span className="text-primary">시각적으로</span> 구성하세요
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            복잡한 코딩 없이 드래그 앤 드롭만으로 데이터 분석부터 머신러닝 모델 구축까지 
            완전한 파이프라인을 만들 수 있습니다.
          </p>
        </div>

        {/* 주요 특징 */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            주요 특징
          </h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {mainFeatures.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card 
                  key={index}
                  className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/50"
                >
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {feature.details.map((detail, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* 모듈 라이브러리 */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              70개 이상의 전문 모듈
            </h3>
            <p className="text-muted-foreground">
              데이터 분석의 모든 단계를 지원하는 풍부한 모듈 라이브러리
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {modules.map((module, index) => (
              <Card key={index} className="border-2">
                <CardHeader>
                  <CardTitle className="text-lg">{module.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {module.items.map((item, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* 빠른 시작 */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              빠른 시작
            </h3>
            <p className="text-muted-foreground">
              3단계로 시작하는 ML Auto Flow
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {quickStartSteps.map((step, index) => (
              <Card key={index} className="relative overflow-hidden border-2 hover:border-primary/50 transition-all">
                <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-bl-full" />
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mb-4">
                    {step.step}
                  </div>
                  <CardTitle className="text-xl">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* 사용 사례 */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              사용 사례
            </h3>
            <p className="text-muted-foreground">
              다양한 분야에서 활용되는 ML Auto Flow
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {useCases.map((useCase, index) => {
              const Icon = useCase.icon
              return (
                <Card key={index} className="border-2 hover:shadow-lg transition-all">
                  <CardHeader>
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{useCase.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {useCase.examples.map((example, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          {example}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Card className="bg-gradient-to-br from-primary/10 via-primary/5 to-background border-2 border-primary/20">
            <CardContent className="pt-12 pb-12">
              <Brain className="w-16 h-16 text-primary mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-foreground mb-4">
                지금 시작하세요
              </h3>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                ML Auto Flow로 복잡한 코딩 없이 머신러닝 파이프라인을 구축하고, 
                데이터에서 인사이트를 발견하세요.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="gap-2">
                  <PlayCircle className="w-5 h-5" />
                  지금 사용해보기
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="gap-2">
                  <BookOpen className="w-5 h-5" />
                  사용 가이드 보기
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
