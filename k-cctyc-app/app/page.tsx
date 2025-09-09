"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Lightbulb, Puzzle, Rainbow, Star, Clock, Users, BookOpen, Palette } from "lucide-react"

export default function HomePage() {
  const [consentChecked, setConsentChecked] = useState(false)

  const handleStartTest = () => {
    if (consentChecked) {
      // Navigate to user registration - will implement in next task
      window.location.href = "/register"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-accent/10">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-8 w-8 text-primary bounce-gentle" />
            <Puzzle className="h-6 w-6 text-accent" />
            <Rainbow className="h-7 w-7 text-chart-2" />
            <Star className="h-6 w-6 text-chart-4" />
          </div>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-2">K-CCTYC</h1>
        <p className="text-xl md:text-2xl text-center text-muted-foreground font-medium">유아 종합 창의성 검사</p>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-6">
            <Star className="h-6 w-6 text-primary animate-pulse" />
            <h2 className="text-2xl md:text-3xl font-bold text-primary">우리 아이의 창의력을 알아보세요!</h2>
            <Star className="h-6 w-6 text-primary animate-pulse" />
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            3세부터 8세까지의 유아를 대상으로 하는 종합적인 창의성 검사입니다. 언어적, 도형적, 신체적 창의성을 통해
            아이의 잠재력을 발견해보세요.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors">
            <CardHeader className="text-center">
              <BookOpen className="h-12 w-12 text-primary mx-auto mb-2" />
              <CardTitle className="text-lg">언어적 창의성</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                용도, 결과, 개선 과제를 통해 언어적 사고력과 표현력을 측정합니다.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-2 border-accent/20 hover:border-accent/40 transition-colors">
            <CardHeader className="text-center">
              <Palette className="h-12 w-12 text-accent mx-auto mb-2" />
              <CardTitle className="text-lg">도형적 창의성</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                원, 선, 도형 조합 과제로 시각적 상상력과 표현 능력을 평가합니다.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-2 border-chart-2/20 hover:border-chart-2/40 transition-colors">
            <CardHeader className="text-center">
              <Users className="h-12 w-12 text-chart-2 mx-auto mb-2" />
              <CardTitle className="text-lg">신체적 창의성</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                신체 표현과 동작 창안을 통해 운동적 창의성을 측정합니다.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Test Information */}
        <Card className="max-w-2xl mx-auto mb-8 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Clock className="h-5 w-5 text-primary" />
              검사 안내
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="bg-primary/20 text-foreground border-primary/30">
                소요시간
              </Badge>
              <span className="text-foreground">약 30-40분</span>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="bg-accent/20 text-foreground border-accent/30">
                대상연령
              </Badge>
              <span className="text-foreground">만 3세 ~ 8세</span>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="bg-chart-2/20 text-foreground border-chart-2/30">
                검사영역
              </Badge>
              <span className="text-foreground">언어적, 도형적, 신체적 창의성 (총 3개 영역)</span>
            </div>
          </CardContent>
        </Card>

        {/* Usage Instructions */}
        <Card className="max-w-2xl mx-auto mb-8">
          <CardHeader>
            <CardTitle className="text-xl">이용 방법</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3 text-foreground">
              <li className="flex items-start gap-3">
                <Badge className="bg-primary text-primary-foreground min-w-6 h-6 rounded-full flex items-center justify-center text-sm">
                  1
                </Badge>
                <span>아동의 기본 정보를 입력해주세요.</span>
              </li>
              <li className="flex items-start gap-3">
                <Badge className="bg-primary text-primary-foreground min-w-6 h-6 rounded-full flex items-center justify-center text-sm">
                  2
                </Badge>
                <span>3개 영역의 검사를 순서대로 진행합니다.</span>
              </li>
              <li className="flex items-start gap-3">
                <Badge className="bg-primary text-primary-foreground min-w-6 h-6 rounded-full flex items-center justify-center text-sm">
                  3
                </Badge>
                <span>검사 완료 후 결과를 확인하고 다운로드할 수 있습니다.</span>
              </li>
            </ol>
          </CardContent>
        </Card>

        {/* Consent and Start Button */}
        <div className="max-w-md mx-auto space-y-6">
          <div className="flex items-start space-x-3 p-4 bg-muted/50 rounded-lg">
            <Checkbox id="consent" checked={consentChecked} onCheckedChange={setConsentChecked} className="mt-1" />
            <label htmlFor="consent" className="text-sm leading-relaxed cursor-pointer">
              본 검사는 교육 및 연구 목적으로 사용되며, 개인정보는 안전하게 보호됩니다. 검사 결과는 아동의 창의성 발달을
              위한 참고자료로만 활용됩니다.
            </label>
          </div>

          <Button
            onClick={handleStartTest}
            disabled={!consentChecked}
            size="lg"
            className="w-full child-friendly-button text-xl py-6 bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Lightbulb className="mr-2 h-6 w-6" />
            검사 시작하기
          </Button>

          {!consentChecked && (
            <p className="text-sm text-muted-foreground text-center">검사를 시작하려면 위의 동의사항을 확인해주세요.</p>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 mt-12 border-t border-border">
        <div className="text-center text-muted-foreground">
          <p className="mb-2">K-CCTYC 유아 종합 창의성 검사</p>
          <p className="text-sm">아이의 창의적 잠재력을 발견하는 첫걸음</p>
        </div>
      </footer>
    </div>
  )
}
