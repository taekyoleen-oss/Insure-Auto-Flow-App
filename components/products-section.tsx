"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Brain, TrendingUp, Heart, ArrowRight, Sparkles } from "lucide-react"

const products = [
  {
    id: "ml-auto-flow",
    title: "ML Auto Flow",
    description: "시각적 머신러닝 파이프라인 빌더 - 드래그 앤 드롭으로 ML 모델 구축",
    icon: Brain,
    color: "bg-indigo-500",
    features: [
      "20개 이상의 머신러닝 및 통계분석 모듈",
      "브라우저 내 Python 실행으로 검증 용이(Python 코딩 제시로 투명화)",
      "AI 기반의 파이프라인 설계로 자동 실행(데이터 입력후 자동 모델 설계 가능)",
      "실시간 결과 시각화 및 문서화",
    ],
    useCases: ["손해율 예측", "고객 이탈 분석", "사기 탐지", "리스크 스코어링", "사망률 예측"],
  },
  {
    id: "dfa-auto-flow",
    title: "DFA Auto Flow",
    description: "DFA 및 재보험 프라이싱 지원",
    icon: TrendingUp,
    color: "bg-teal-500",
    features: [
      "Dynamic Financial Analysis 구축 자동화(VaR, TVaR 등 리스크량 산출)",
      "비비례재보험 등 프라이싱 모듈 제공",
      "빈도-심도 분포 적합 및 모델링 지원",
      "브라우저 내 Python 실행으로 검증 용이",
      "다양한 분포 적합을 통한 활용성 증대",
    ],
    useCases: ["재보험 가격 산정", "자본 관리", "ALM 분석", "IFRS17 대응"],
  },
  {
    id: "life-auto-flow",
    title: "Life Matrix Flow",
    description: "생명보험 보험료 산출 자동화",
    icon: Heart,
    color: "bg-rose-500",
    features: [
      "계리적 순보험료 및 영업보험료 산출",
      "단계별 프로세스 정립을 통해 단계별 다양한 보장 적용 가능",
      "시산보험료 외에 전 연령, 기간 등 테이블 생성 기능",
      "테이블 형태의 구조를 통해 검증가능성 향상",
    ],
    useCases: ["신상품 개발", "보험료 재산정", "책임준비금 평가", "수익성 분석"],
  },
]

export function ProductsSection() {
  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">제품 소개</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            Why Insure Auto Flow?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            다양한 보험 분석 니즈를 충족하는 세 가지 핵심 모듈을 제공합니다
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const Icon = product.icon
            return (
              <Card 
                key={product.id} 
                id={product.id}
                className="group relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <CardHeader>
                  <div className={`w-14 h-14 rounded-xl ${product.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <CardTitle className="text-xl">{product.title}</CardTitle>
                  <CardDescription className="text-base">{product.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-primary" />
                      주요 기능
                    </h4>
                    <ul className="space-y-2">
                      {product.features.map((feature, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-3">활용 분야</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.useCases.map((useCase, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {useCase}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button variant="ghost" className="w-full group/btn">
                    자세히 알아보기
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
