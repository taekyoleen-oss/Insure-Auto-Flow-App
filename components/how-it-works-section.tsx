"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Upload, 
  Puzzle, 
  Play, 
  FileBarChart,
  ArrowDown
} from "lucide-react"

const steps = [
  {
    step: 1,
    icon: Upload,
    title: "데이터 업로드",
    description: "분석할 데이터를 업로드하세요. CSV, Excel, 데이터베이스 연결 등 다양한 형식을 지원합니다.",
    details: ["드래그 앤 드롭으로 간편하게", "자동 데이터 유형 인식", "대용량 데이터 지원"],
  },
  {
    step: 2,
    icon: Puzzle,
    title: "파이프라인 구성",
    description: "분석 모듈을 드래그하여 파이프라인을 구성하세요. 모듈 간 연결로 데이터 흐름을 정의합니다.",
    details: ["50+ 분석 모듈 제공", "시각적 워크플로우 편집", "템플릿으로 빠른 시작"],
  },
  {
    step: 3,
    icon: Play,
    title: "분석 실행",
    description: "파이프라인을 실행하면 각 모듈이 순차적으로 동작하며 분석을 수행합니다.",
    details: ["실시간 진행 상황 확인", "병렬 처리로 빠른 실행", "오류 자동 감지 및 알림"],
  },
  {
    step: 4,
    icon: FileBarChart,
    title: "결과 확인 및 리포트",
    description: "분석 결과를 시각화하고, 맞춤형 리포트를 생성하여 공유하세요.",
    details: ["인터랙티브 대시보드", "PDF/Excel 리포트 출력", "자동 리포트 스케줄링"],
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">사용방법</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            4단계로 시작하는 간편한 분석
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            복잡한 보험 분석도 직관적인 파이프라인으로 쉽게 수행하세요
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={step.step} className="relative">
                  <Card className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex flex-col md:flex-row">
                        {/* Step indicator */}
                        <div className="flex-shrink-0 bg-primary/5 p-6 md:p-8 flex flex-col items-center justify-center md:w-48">
                          <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-3">
                            <Icon className="w-8 h-8 text-primary-foreground" />
                          </div>
                          <Badge variant="secondary" className="text-lg font-bold">
                            STEP {step.step}
                          </Badge>
                        </div>

                        {/* Content */}
                        <div className="flex-1 p-6 md:p-8">
                          <h3 className="text-xl font-bold text-foreground mb-3">
                            {step.title}
                          </h3>
                          <p className="text-muted-foreground mb-4">
                            {step.description}
                          </p>
                          <ul className="space-y-2">
                            {step.details.map((detail, i) => (
                              <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                                {detail}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Connector arrow */}
                  {index < steps.length - 1 && (
                    <div className="flex justify-center py-2">
                      <ArrowDown className="w-6 h-6 text-muted-foreground/50" />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
