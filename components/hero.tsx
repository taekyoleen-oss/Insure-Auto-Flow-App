"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Play } from "lucide-react"
import { PipelineVisual } from "@/components/pipeline-visual"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background py-20 md:py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          <div className="flex flex-col gap-6">
            <Badge variant="secondary" className="w-fit">
              파이프라인 기반 보험 분석 플랫폼
            </Badge>
            
            <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              보험 분석의 모든 것,{" "}
              <span className="text-primary">Insure Auto Flow</span>
            </h1>
            
            <p className="text-lg text-muted-foreground md:text-xl leading-relaxed max-w-xl">
              머신러닝, DFA/재보험 프라이싱, 생명보험 보험료 산출까지.
              직관적인 파이프라인 인터페이스로 복잡한 보험 분석을 쉽고 빠르게 수행하세요.
            </p>
          </div>

          <div className="relative">
            <PipelineVisual />
          </div>
        </div>
      </div>
    </section>
  )
}
