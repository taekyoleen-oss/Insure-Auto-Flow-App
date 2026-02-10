"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Insure Auto Flow 도입 후 손해율 예측 정확도가 15% 향상되었고, 분석 시간은 70% 단축되었습니다. 파이프라인 방식이 분석 프로세스를 혁신적으로 개선했습니다.",
    name: "김영수",
    title: "계리팀장",
    company: "OO손해보험",
    initials: "김",
  },
  {
    quote: "복잡한 재보험 구조 분석을 시각적으로 할 수 있어 의사결정이 빨라졌습니다. 특히 시나리오 분석 기능이 매우 유용합니다.",
    name: "이정민",
    title: "리스크관리팀 부장",
    company: "OO재보험",
    initials: "이",
  },
  {
    quote: "IFRS17 대응을 위한 책임준비금 산출 작업이 자동화되어 결산 작업 효율이 크게 개선되었습니다. 기술 지원도 매우 만족스럽습니다.",
    name: "박서연",
    title: "재무기획팀 과장",
    company: "OO생명보험",
    initials: "박",
  },
]

const partners = [
  "삼성화재", "현대해상", "KB손해보험", "DB손해보험", "메리츠화재",
  "한화생명", "교보생명", "신한라이프", "농협생명", "미래에셋생명"
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">고객 사례</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            금융, 보험 분야의 많은 고객이 <br className="hidden sm:inline" />
            Insure Auto Flow로 비즈니스 가치를 높이고 있습니다
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3 mb-16">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative">
              <CardContent className="pt-8 pb-6">
                <Quote className="absolute top-4 left-4 w-8 h-8 text-primary/20" />
                <p className="text-muted-foreground mb-6 leading-relaxed relative z-10">
                  {`"${testimonial.quote}"`}
                </p>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.title}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Partner logos */}
        <div className="border-t pt-12">
          <p className="text-center text-sm text-muted-foreground mb-8">
            국내 주요 보험사가 신뢰하는 분석 플랫폼
          </p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
            {partners.map((partner, index) => (
              <span 
                key={index} 
                className="text-lg font-medium text-muted-foreground/60 hover:text-muted-foreground transition-colors"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
