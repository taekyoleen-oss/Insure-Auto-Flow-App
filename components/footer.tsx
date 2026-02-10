import Link from "next/link"
import { Workflow } from "lucide-react"

const footerLinks = {
  제품: [
    { label: "ML Auto Flow", href: "#ml-auto-flow" },
    { label: "DFA Auto Flow", href: "#dfa-auto-flow" },
    { label: "Life Matrix Flow", href: "#life-auto-flow" },
    { label: "가격 정책", href: "#" },
  ],
  리소스: [
    { label: "문서", href: "#" },
    { label: "튜토리얼", href: "#" },
    { label: "예제", href: "#examples" },
    { label: "API 레퍼런스", href: "#" },
  ],
  회사: [
    { label: "회사 소개", href: "#" },
    { label: "블로그", href: "#" },
    { label: "채용", href: "#" },
    { label: "문의하기", href: "#" },
  ],
  법적고지: [
    { label: "이용약관", href: "#" },
    { label: "개인정보처리방침", href: "#" },
    { label: "쿠키 정책", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-6">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Workflow className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Insure Auto Flow</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              파이프라인 기반 보험 분석 자동화 플랫폼. 
              머신러닝, DFA/재보험, 생명보험 분석을 하나의 플랫폼에서.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-foreground mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link 
                      href={link.href} 
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 Insure Auto Flow. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              LinkedIn
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              GitHub
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              YouTube
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
