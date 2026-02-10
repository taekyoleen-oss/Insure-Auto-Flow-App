"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Blocks, 
  Zap, 
  Shield, 
  BarChart3, 
  Users, 
  Cloud,
  GitBranch,
  RefreshCw
} from "lucide-react"

const features = [
  {
    icon: Blocks,
    title: "드래그 앤 드롭 파이프라인",
    description: "직관적인 노드 기반 인터페이스로 복잡한 분석 워크플로우를 쉽게 구성할 수 있습니다.",
  },
  {
    icon: GitBranch,
    title: "모듈형 설계",
    description: "50개 이상의 분석 모듈을 자유롭게 연결하여 맞춤형 분석 파이프라인을 구축하세요.",
  },
  {
    icon: Zap,
    title: "실시간 처리",
    description: "대용량 데이터도 빠르게 처리하며, 분석 결과를 실시간으로 확인할 수 있습니다.",
  },
  {
    icon: RefreshCw,
    title: "자동화된 워크플로우",
    description: "반복적인 분석 작업을 자동화하고 스케줄링하여 업무 효율을 높입니다.",
  },
  {
    icon: Shield,
    title: "엔터프라이즈 보안",
    description: "금융 규제를 준수하는 강력한 보안 기능으로 민감한 데이터를 안전하게 보호합니다.",
  },
  {
    icon: BarChart3,
    title: "고급 시각화",
    description: "분석 결과를 다양한 차트와 대시보드로 시각화하여 인사이트를 쉽게 파악하세요.",
  },
  {
    icon: Users,
    title: "협업 기능",
    description: "팀원들과 분석 프로젝트를 공유하고, 실시간으로 협업할 수 있습니다.",
  },
  {
    icon: Cloud,
    title: "클라우드 네이티브",
    description: "확장 가능한 클라우드 인프라로 언제 어디서나 안정적인 분석 환경을 제공합니다.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">특징</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            파이프라인 기반 분석의 강력한 기능
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            코딩 없이도 전문적인 보험 분석을 수행할 수 있는 다양한 기능을 제공합니다
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group border-0 bg-card shadow-sm hover:shadow-md transition-all duration-300"
              >
                <CardContent className="pt-6">
                  <div className="mb-4 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
