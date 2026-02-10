"use client"

import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { APPS, type AppId } from "@/lib/apps-config"
import { Brain, TrendingUp, Heart, ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useRef, useEffect } from "react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"

const APP_ICONS: Record<AppId, React.ComponentType<{ className?: string }>> = {
  "ml-auto-flow": Brain,
  "dfa-auto-flow": TrendingUp,
  "life-auto-flow": Heart,
}

function buildAppUrlWithTheme(baseUrl: string, theme: "light" | "dark"): string {
  const url = new URL(baseUrl)
  url.searchParams.set("theme", theme)
  return url.toString()
}

export default function AppsPage() {
  const [selectedAppId, setSelectedAppId] = useState<AppId>(APPS[0].id)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const { resolvedTheme } = useTheme()
  const theme = (resolvedTheme === "dark" ? "dark" : "light") as "light" | "dark"

  const selectedApp = APPS.find((a) => a.id === selectedAppId) ?? APPS[0]
  const iframeSrc = buildAppUrlWithTheme(selectedApp.url, theme)

  // 부모 테마 변경 시 iframe에 postMessage로 전달 (앱이 수신하면 리로드 없이 테마 적용 가능)
  useEffect(() => {
    const iframe = iframeRef.current
    if (!iframe?.contentWindow) return
    try {
      iframe.contentWindow.postMessage(
        { type: "INSURE_AUTO_FLOW_THEME", theme },
        new URL(selectedApp.url).origin
      )
    } catch {
      // cross-origin 등으로 실패 시 무시 (URL 쿼리로만 전달)
    }
  }, [theme, selectedApp.url])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex flex-1 overflow-hidden">
        {/* 좌측 메뉴바 - 화살표로 감추기/보이기 */}
        <aside
          className={cn(
            "flex flex-col border-r bg-muted/30 transition-all duration-300 overflow-hidden",
            sidebarOpen ? "w-56 min-w-[14rem]" : "w-0 min-w-0"
          )}
        >
          <div className="p-3 flex flex-col gap-2">
            <div className="flex items-center justify-between px-2 py-2">
              <span className="text-sm font-semibold text-foreground">앱 선택</span>
            </div>
            {APPS.map((app) => {
              const Icon = APP_ICONS[app.id]
              const isSelected = selectedAppId === app.id
              return (
                <Button
                  key={app.id}
                  variant={isSelected ? "secondary" : "ghost"}
                  className={cn(
                    "justify-start gap-3 h-auto py-3 px-3",
                    isSelected && "bg-primary/10 text-primary font-medium"
                  )}
                  onClick={() => setSelectedAppId(app.id)}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <div className="text-left truncate">
                    <div className="text-sm font-medium">{app.title}</div>
                    <div className="text-xs text-muted-foreground truncate">
                      {app.description}
                    </div>
                  </div>
                </Button>
              )
            })}
          </div>
        </aside>

        {/* 사이드바 토글 버튼 */}
        <button
          type="button"
          onClick={() => setSidebarOpen((o) => !o)}
          className={cn(
            "flex items-center justify-center w-8 h-12 border border-r-0 rounded-r-md bg-background hover:bg-accent transition-colors shrink-0 z-10",
            !sidebarOpen && "rounded-l-md border-l"
          )}
          aria-label={sidebarOpen ? "메뉴 접기" : "메뉴 펼치기"}
        >
          {sidebarOpen ? (
            <ChevronLeft className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          )}
        </button>

        {/* 우측 앱 표시 영역 */}
        <main className="flex-1 flex flex-col min-w-0 bg-background">
          <div className="flex items-center gap-2 px-4 py-2 border-b bg-muted/20">
            <span className="text-sm font-medium text-foreground">{selectedApp.title}</span>
            <span className="text-xs text-muted-foreground">— {selectedApp.description}</span>
          </div>
          <div className="flex-1 relative min-h-0">
            <iframe
              ref={iframeRef}
              key={`${selectedApp.id}-${theme}`}
              src={iframeSrc}
              title={selectedApp.title}
              className="absolute inset-0 w-full h-full border-0"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
          </div>
        </main>
      </div>
    </div>
  )
}
