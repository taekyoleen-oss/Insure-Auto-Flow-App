"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RegressionExampleDialog } from "@/components/regression-example-dialog"
import { 
  TrendingUp, 
  Shield, 
  Calculator, 
  Users,
  ArrowRight,
  Eye
} from "lucide-react"

const examples = {
  ml: [
    {
      title: "California 데이터셋 선형회귀 분석",
      description: "캘리포니아 주택 가격 데이터를 활용한 선형 회귀 모델 구축 과정을 단계별로 설명합니다. 데이터 분석부터 파이프라인 설계까지 전체 프로세스를 확인할 수 있습니다.",
      tags: ["Linear Regression", "Data Analysis", "Pipeline"],
      views: 1520,
      isRegressionExample: true,
    },
    {
      title: "자동차보험 손해율 예측",
      description: "고객 특성과 운전 이력 데이터를 활용하여 손해율을 예측하고, 위험 세분화를 통한 정교한 요율 산정에 활용합니다.",
      tags: ["XGBoost", "Random Forest", "Regression"],
      views: 1250,
    },
    {
      title: "보험 사기 탐지 모델",
      description: "과거 청구 데이터의 패턴을 학습하여 의심스러운 청구를 자동으로 탐지하고 우선순위를 부여합니다.",
      tags: ["Anomaly Detection", "Classification", "Deep Learning"],
      views: 980,
    },
    {
      title: "고객 이탈 예측",
      description: "갱신 시점의 이탈 가능성을 예측하여 선제적인 고객 유지 활동을 지원합니다.",
      tags: ["Logistic Regression", "Survival Analysis"],
      views: 876,
    },
  ],
  dfa: [
    {
      title: "재보험 최적 구조 설계",
      description: "다양한 재보험 구조를 시뮬레이션하여 비용 대비 리스크 전가 효과가 최적인 구조를 도출합니다.",
      tags: ["Quota Share", "Excess of Loss", "Optimization"],
      views: 720,
    },
    {
      title: "자본 적정성 분석",
      description: "K-ICS 기준 요구자본을 산출하고, 스트레스 시나리오별 자본 변동을 분석합니다.",
      tags: ["K-ICS", "Solvency", "Stress Test"],
      views: 650,
    },
    {
      title: "ALM 갭 분석",
      description: "자산-부채 간 듀레이션 갭과 금리 민감도를 분석하여 금리 리스크를 관리합니다.",
      tags: ["Duration", "Interest Rate Risk", "Gap Analysis"],
      views: 590,
    },
  ],
  life: [
    {
      title: "종신보험 보험료 산출",
      description: "경험생명표와 이자율을 반영하여 종신보험의 순보험료 및 영업보험료를 산출합니다.",
      tags: ["Whole Life", "Premium Calculation", "Mortality"],
      views: 840,
    },
    {
      title: "변액보험 수익성 분석",
      description: "다양한 시장 시나리오에서 변액보험 상품의 수익성을 몬테카를로 시뮬레이션으로 분석합니다.",
      tags: ["Variable Insurance", "Monte Carlo", "Profitability"],
      views: 720,
    },
    {
      title: "책임준비금 평가",
      description: "IFRS17 기준의 책임준비금(BEL, RA, CSM)을 산출하고 변동 요인을 분석합니다.",
      tags: ["IFRS17", "Reserve", "CSM"],
      views: 680,
    },
  ],
}

export function ExamplesSection() {
  const [isRegressionDialogOpen, setIsRegressionDialogOpen] = useState(false)

  return (
    <section id="examples" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">예제</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            다양한 분석 예제를 활용하세요
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Pre-built 분석 템플릿으로 빠르게 시작하고, 필요에 맞게 커스터마이징하세요
          </p>
        </div>

        <Tabs defaultValue="ml" className="max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="ml" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              <span className="hidden sm:inline">ML Auto Flow</span>
              <span className="sm:hidden">ML</span>
            </TabsTrigger>
            <TabsTrigger value="dfa" className="gap-2">
              <Shield className="w-4 h-4" />
              <span className="hidden sm:inline">DFA Auto Flow</span>
              <span className="sm:hidden">DFA</span>
            </TabsTrigger>
            <TabsTrigger value="life" className="gap-2">
              <Calculator className="w-4 h-4" />
              <span className="hidden sm:inline">Life Matrix Flow</span>
              <span className="sm:hidden">Life</span>
            </TabsTrigger>
          </TabsList>

          {Object.entries(examples).map(([key, items]) => (
            <TabsContent key={key} value={key}>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {items.map((example, index) => (
                  <Card 
                    key={index} 
                    className="group hover:shadow-lg transition-all duration-300 cursor-pointer"
                    onClick={() => {
                      if (example.isRegressionExample) {
                        setIsRegressionDialogOpen(true)
                      }
                    }}
                  >
                    <CardHeader>
                      <CardTitle className="text-lg group-hover:text-primary transition-colors">
                        {example.title}
                      </CardTitle>
                      <CardDescription className="line-clamp-3">
                        {example.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {example.tags.map((tag, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Eye className="w-4 h-4" />
                          <span>{example.views.toLocaleString()}</span>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="gap-1 group/btn"
                          onClick={(e) => {
                            e.stopPropagation()
                            if (example.isRegressionExample) {
                              setIsRegressionDialogOpen(true)
                            }
                          }}
                        >
                          자세히 보기
                          <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline">
            모든 예제 보기
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>

      <RegressionExampleDialog 
        open={isRegressionDialogOpen} 
        onOpenChange={setIsRegressionDialogOpen} 
      />
    </section>
  )
}
