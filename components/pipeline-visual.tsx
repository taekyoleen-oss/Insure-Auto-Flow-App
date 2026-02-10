"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useState, useEffect } from "react"
import Image from "next/image"

const images = [
  "/Images/MLAutoFlow.png",
  "/Images/MLAutoFlow-1.png",
  "/Images/MLAutoFlow-2.png",
  "/Images/MLAutoFlow-3.png",
  "/Images/MLAutoFlow-4.png",
]

export function PipelineVisual() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true)
      
      // 슬라이드 아웃 후 이미지 변경
      setTimeout(() => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length)
        // 짧은 딜레이 후 transition 종료
        setTimeout(() => {
          setIsTransitioning(false)
        }, 50)
      }, 600) // 600ms 슬라이드 아웃 시간
    }, 5000) // 5초 간격

    return () => clearInterval(interval)
  }, [])

  return (
    <Card className="relative w-full aspect-[4/3] overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 border-2 shadow-lg">
      <div className="absolute top-3 left-3 z-10">
        <Badge variant="secondary" className="text-xs">ML Auto Flow 파이프라인</Badge>
      </div>
      
      {/* 이미지 슬라이더 */}
      <div className="absolute inset-0 overflow-hidden">
        {/* 현재 이미지 - 오른쪽으로 사라짐 */}
        <div
          key={`current-${currentImageIndex}`}
          className={`absolute inset-0 transition-all duration-600 ease-in-out ${
            isTransitioning
              ? "translate-x-full opacity-30"
              : "translate-x-0 opacity-100"
          }`}
        >
          <Image
            src={images[currentImageIndex]}
            alt="ML Auto Flow Pipeline"
            fill
            className="object-contain"
            priority={currentImageIndex === 0}
          />
        </div>
        
        {/* 다음 이미지 - 왼쪽에서 나타남 */}
        <div
          key={`next-${(currentImageIndex + 1) % images.length}`}
          className={`absolute inset-0 transition-all duration-600 ease-in-out ${
            isTransitioning
              ? "translate-x-0 opacity-100"
              : "-translate-x-full opacity-0"
          }`}
        >
          <Image
            src={images[(currentImageIndex + 1) % images.length]}
            alt="ML Auto Flow Pipeline"
            fill
            className="object-contain"
          />
        </div>
      </div>

      {/* Animated data flow indicator */}
      <div className="absolute bottom-3 right-3 flex items-center gap-2 z-10">
        <div className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
        <span className="text-xs text-slate-600 font-medium">실시간 분석 중</span>
      </div>
    </Card>
  )
}
