"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowRight, Mail, MessageCircle } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Free trial CTA */}
          <Card className="bg-primary text-primary-foreground overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/80" />
            <CardContent className="relative z-10 p-8 md:p-12">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-balance">
                Insure Auto Flow를 <br />무료로 체험해보세요
              </h3>
              <p className="text-primary-foreground/80 mb-6 leading-relaxed">
                30일 무료 체험으로 파이프라인 기반 보험 분석의 강력함을 경험하세요. 
                신용카드 없이 바로 시작할 수 있습니다.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Input 
                  type="email" 
                  placeholder="이메일 주소 입력" 
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                />
                <Button variant="secondary" className="gap-2 whitespace-nowrap">
                  무료 체험 시작
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Contact CTA */}
          <Card className="overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 text-balance">
                더 궁금한 점이 있으신가요?
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                전문 컨설턴트가 귀사의 분석 니즈에 맞는 솔루션을 제안해 드립니다.
                언제든지 문의해 주세요.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button variant="outline" className="gap-2 flex-1 bg-transparent">
                  <Mail className="w-4 h-4" />
                  이메일 문의
                </Button>
                <Button variant="outline" className="gap-2 flex-1 bg-transparent">
                  <MessageCircle className="w-4 h-4" />
                  상담 신청
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
