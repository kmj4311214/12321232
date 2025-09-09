"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  BookOpen,
  Palette,
  Users,
  Download,
  Share2,
  RotateCcw,
  Trophy,
  Star,
  Lightbulb,
  Target,
  Zap,
  Sparkles,
} from "lucide-react"
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts"

interface UserInfo {
  name: string
  age: string
  gender: string
  testDate: string
}

interface TestProgress {
  currentSection: string
  currentQuestion: number
  answers: Record<string, string>
  startTime: string
}

interface CreativityScores {
  language: {
    fluency: number
    flexibility: number
    originality: number
    elaboration: number
    total: number
  }
  visual: {
    fluency: number
    flexibility: number
    originality: number
    elaboration: number
    total: number
  }
  physical: {
    fluency: number
    flexibility: number
    originality: number
    elaboration: number
    total: number
  }
  overall: number
}

export default function ResultsPage() {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null)
  const [testProgress, setTestProgress] = useState<TestProgress | null>(null)
  const [scores, setScores] = useState<CreativityScores | null>(null)
  const [testDuration, setTestDuration] = useState<number>(0)

  useEffect(() => {
    const savedUserInfo = localStorage.getItem("k-cctyc-user-info")
    const savedProgress = localStorage.getItem("k-cctyc-test-progress")

    if (!savedUserInfo || !savedProgress) {
      window.location.href = "/"
      return
    }

    const userInfoData = JSON.parse(savedUserInfo)
    const progressData = JSON.parse(savedProgress)

    setUserInfo(userInfoData)
    setTestProgress(progressData)

    // Calculate test duration
    const startTime = new Date(progressData.startTime).getTime()
    const endTime = new Date().getTime()
    setTestDuration(Math.floor((endTime - startTime) / 1000))

    // Calculate creativity scores
    const calculatedScores = calculateCreativityScores(progressData.answers)
    setScores(calculatedScores)
  }, [])

  const calculateCreativityScores = (answers: Record<string, string>): CreativityScores => {
    // Simple scoring algorithm for demonstration
    const calculateTextScore = (text: string) => {
      if (!text) return { fluency: 0, flexibility: 0, originality: 0, elaboration: 0 }

      const words = text.split(/\s+/).filter((word) => word.length > 0)
      const sentences = text.split(/[.!?]+/).filter((sentence) => sentence.trim().length > 0)
      const uniqueWords = new Set(words.map((word) => word.toLowerCase()))

      // Fluency: number of ideas/responses
      const fluency = Math.min(Math.floor(sentences.length * 1.5), 10)

      // Flexibility: variety of categories/approaches
      const flexibility = Math.min(Math.floor((uniqueWords.size / words.length) * 15), 10)

      // Originality: uniqueness (simplified - based on uncommon words)
      const commonWords = new Set(["그리고", "그래서", "하지만", "또한", "그런데", "그러면", "이것", "저것"])
      const uncommonWords = Array.from(uniqueWords).filter((word) => !commonWords.has(word))
      const originality = Math.min(Math.floor((uncommonWords.length / uniqueWords.size) * 12), 10)

      // Elaboration: detail and complexity
      const elaboration = Math.min(Math.floor(text.length / 50), 10)

      return { fluency, flexibility, originality, elaboration }
    }

    const calculateDrawingScore = (drawingData: string) => {
      if (!drawingData) return { fluency: 0, flexibility: 0, originality: 0, elaboration: 0 }

      // Simplified scoring for drawings (in real implementation, would use image analysis)
      const dataLength = drawingData.length
      const complexity = Math.min(Math.floor(dataLength / 10000), 10)

      return {
        fluency: Math.min(complexity + 2, 10),
        flexibility: Math.min(complexity + 1, 10),
        originality: Math.min(complexity + 3, 10),
        elaboration: complexity,
      }
    }

    const calculatePhysicalScore = (physicalData: string) => {
      if (!physicalData) return { fluency: 0, flexibility: 0, originality: 0, elaboration: 0 }

      try {
        const parsed = JSON.parse(physicalData)
        const checklistCount = Object.values(parsed.checklist || {}).filter(Boolean).length
        const descriptionScore = calculateTextScore(parsed.description || "")

        return {
          fluency: Math.min(checklistCount * 2 + descriptionScore.fluency, 10),
          flexibility: Math.min(checklistCount + descriptionScore.flexibility, 10),
          originality: Math.min(checklistCount + descriptionScore.originality, 10),
          elaboration: Math.min(checklistCount + descriptionScore.elaboration, 10),
        }
      } catch {
        return calculateTextScore(physicalData)
      }
    }

    // Calculate scores for each section
    const languageAnswers = [answers.lang_usage, answers.lang_consequence, answers.lang_improvement].filter(Boolean)
    const visualAnswers = [answers.visual_circle, answers.visual_line, answers.visual_shape].filter(Boolean)
    const physicalAnswers = [answers.physical_robot, answers.physical_dance, answers.physical_wind].filter(Boolean)

    // Language scores
    const languageScores = languageAnswers.map(calculateTextScore)
    const language = {
      fluency: Math.round(languageScores.reduce((sum, score) => sum + score.fluency, 0) / languageScores.length || 0),
      flexibility: Math.round(
        languageScores.reduce((sum, score) => sum + score.flexibility, 0) / languageScores.length || 0,
      ),
      originality: Math.round(
        languageScores.reduce((sum, score) => sum + score.originality, 0) / languageScores.length || 0,
      ),
      elaboration: Math.round(
        languageScores.reduce((sum, score) => sum + score.elaboration, 0) / languageScores.length || 0,
      ),
      total: 0,
    }
    language.total = Math.round(
      (language.fluency + language.flexibility + language.originality + language.elaboration) / 4,
    )

    // Visual scores
    const visualScores = visualAnswers.map(calculateDrawingScore)
    const visual = {
      fluency: Math.round(visualScores.reduce((sum, score) => sum + score.fluency, 0) / visualScores.length || 0),
      flexibility: Math.round(
        visualScores.reduce((sum, score) => sum + score.flexibility, 0) / visualScores.length || 0,
      ),
      originality: Math.round(
        visualScores.reduce((sum, score) => sum + score.originality, 0) / visualScores.length || 0,
      ),
      elaboration: Math.round(
        visualScores.reduce((sum, score) => sum + score.elaboration, 0) / visualScores.length || 0,
      ),
      total: 0,
    }
    visual.total = Math.round((visual.fluency + visual.flexibility + visual.originality + visual.elaboration) / 4)

    // Physical scores
    const physicalScores = physicalAnswers.map(calculatePhysicalScore)
    const physical = {
      fluency: Math.round(physicalScores.reduce((sum, score) => sum + score.fluency, 0) / physicalScores.length || 0),
      flexibility: Math.round(
        physicalScores.reduce((sum, score) => sum + score.flexibility, 0) / physicalScores.length || 0,
      ),
      originality: Math.round(
        physicalScores.reduce((sum, score) => sum + score.originality, 0) / physicalScores.length || 0,
      ),
      elaboration: Math.round(
        physicalScores.reduce((sum, score) => sum + score.elaboration, 0) / physicalScores.length || 0,
      ),
      total: 0,
    }
    physical.total = Math.round(
      (physical.fluency + physical.flexibility + physical.originality + physical.elaboration) / 4,
    )

    const overall = Math.round((language.total + visual.total + physical.total) / 3)

    return { language, visual, physical, overall }
  }

  const getScoreLevel = (score: number): { level: string; color: string; description: string } => {
    if (score >= 9) return { level: "매우 우수", color: "text-green-600", description: "창의성이 매우 뛰어납니다" }
    if (score >= 7) return { level: "우수", color: "text-blue-600", description: "창의성이 우수합니다" }
    if (score >= 5) return { level: "보통", color: "text-yellow-600", description: "평균적인 창의성을 보입니다" }
    if (score >= 3) return { level: "발달 필요", color: "text-orange-600", description: "창의성 발달이 필요합니다" }
    return { level: "관심 필요", color: "text-red-600", description: "창의성 개발에 관심이 필요합니다" }
  }

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}분 ${secs}초`
  }

  const handleDownloadPDF = () => {
    // In a real implementation, this would generate and download a PDF
    alert("PDF 다운로드 기능은 실제 구현에서 제공됩니다.")
  }

  const handleShare = () => {
    // In a real implementation, this would provide sharing options
    alert("결과 공유 기능은 실제 구현에서 제공됩니다.")
  }

  const handleRetakeTest = () => {
    localStorage.removeItem("k-cctyc-user-info")
    localStorage.removeItem("k-cctyc-test-progress")
    window.location.href = "/"
  }

  if (!userInfo || !scores) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-accent/10 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">결과를 분석하고 있습니다...</p>
        </div>
      </div>
    )
  }

  const radarData = [
    {
      subject: "유창성",
      language: scores.language.fluency,
      visual: scores.visual.fluency,
      physical: scores.physical.fluency,
    },
    {
      subject: "융통성",
      language: scores.language.flexibility,
      visual: scores.visual.flexibility,
      physical: scores.physical.flexibility,
    },
    {
      subject: "독창성",
      language: scores.language.originality,
      visual: scores.visual.originality,
      physical: scores.physical.originality,
    },
    {
      subject: "정교성",
      language: scores.language.elaboration,
      visual: scores.visual.elaboration,
      physical: scores.physical.elaboration,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-accent/10">
      {/* Header */}
      <header className="container mx-auto px-4 py-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Trophy className="h-8 w-8 text-primary bounce-gentle" />
          <h1 className="text-3xl font-bold text-primary">검사 완료!</h1>
          <Trophy className="h-8 w-8 text-primary bounce-gentle" />
        </div>
        <p className="text-xl text-foreground mb-2">{userInfo.name}님의 창의성 결과</p>
        <p className="text-muted-foreground">
          검사 소요시간: {formatTime(testDuration)} | 검사일: {new Date(userInfo.testDate).toLocaleDateString("ko-KR")}
        </p>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Overall Score */}
          <Card className="border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-accent/5">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl flex items-center justify-center gap-2">
                <Sparkles className="h-6 w-6 text-primary" />
                종합 창의성 점수
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="text-6xl font-bold text-primary mb-4">{scores.overall}/10</div>
              <Badge
                className={`text-lg px-4 py-2 ${getScoreLevel(scores.overall).color} bg-transparent border-current`}
              >
                {getScoreLevel(scores.overall).level}
              </Badge>
              <p className="text-muted-foreground mt-2">{getScoreLevel(scores.overall).description}</p>
            </CardContent>
          </Card>

          {/* Section Scores */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-2 border-primary/20">
              <CardHeader className="text-center">
                <BookOpen className="h-8 w-8 text-primary mx-auto mb-2" />
                <CardTitle>언어적 창의성</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{scores.language.total}/10</div>
                  <Badge className={`${getScoreLevel(scores.language.total).color} bg-transparent border-current`}>
                    {getScoreLevel(scores.language.total).level}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm flex items-center gap-1">
                      <Zap className="h-3 w-3" />
                      유창성
                    </span>
                    <span className="font-medium">{scores.language.fluency}/10</span>
                  </div>
                  <Progress value={scores.language.fluency * 10} className="h-2" />
                  <div className="flex justify-between items-center">
                    <span className="text-sm flex items-center gap-1">
                      <Target className="h-3 w-3" />
                      융통성
                    </span>
                    <span className="font-medium">{scores.language.flexibility}/10</span>
                  </div>
                  <Progress value={scores.language.flexibility * 10} className="h-2" />
                  <div className="flex justify-between items-center">
                    <span className="text-sm flex items-center gap-1">
                      <Lightbulb className="h-3 w-3" />
                      독창성
                    </span>
                    <span className="font-medium">{scores.language.originality}/10</span>
                  </div>
                  <Progress value={scores.language.originality * 10} className="h-2" />
                  <div className="flex justify-between items-center">
                    <span className="text-sm flex items-center gap-1">
                      <Star className="h-3 w-3" />
                      정교성
                    </span>
                    <span className="font-medium">{scores.language.elaboration}/10</span>
                  </div>
                  <Progress value={scores.language.elaboration * 10} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-accent/20">
              <CardHeader className="text-center">
                <Palette className="h-8 w-8 text-accent mx-auto mb-2" />
                <CardTitle>도형적 창의성</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent">{scores.visual.total}/10</div>
                  <Badge className={`${getScoreLevel(scores.visual.total).color} bg-transparent border-current`}>
                    {getScoreLevel(scores.visual.total).level}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm flex items-center gap-1">
                      <Zap className="h-3 w-3" />
                      유창성
                    </span>
                    <span className="font-medium">{scores.visual.fluency}/10</span>
                  </div>
                  <Progress value={scores.visual.fluency * 10} className="h-2" />
                  <div className="flex justify-between items-center">
                    <span className="text-sm flex items-center gap-1">
                      <Target className="h-3 w-3" />
                      융통성
                    </span>
                    <span className="font-medium">{scores.visual.flexibility}/10</span>
                  </div>
                  <Progress value={scores.visual.flexibility * 10} className="h-2" />
                  <div className="flex justify-between items-center">
                    <span className="text-sm flex items-center gap-1">
                      <Lightbulb className="h-3 w-3" />
                      독창성
                    </span>
                    <span className="font-medium">{scores.visual.originality}/10</span>
                  </div>
                  <Progress value={scores.visual.originality * 10} className="h-2" />
                  <div className="flex justify-between items-center">
                    <span className="text-sm flex items-center gap-1">
                      <Star className="h-3 w-3" />
                      정교성
                    </span>
                    <span className="font-medium">{scores.visual.elaboration}/10</span>
                  </div>
                  <Progress value={scores.visual.elaboration * 10} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-chart-2/20">
              <CardHeader className="text-center">
                <Users className="h-8 w-8 text-chart-2 mx-auto mb-2" />
                <CardTitle>신체적 창의성</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-chart-2">{scores.physical.total}/10</div>
                  <Badge className={`${getScoreLevel(scores.physical.total).color} bg-transparent border-current`}>
                    {getScoreLevel(scores.physical.total).level}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm flex items-center gap-1">
                      <Zap className="h-3 w-3" />
                      유창성
                    </span>
                    <span className="font-medium">{scores.physical.fluency}/10</span>
                  </div>
                  <Progress value={scores.physical.fluency * 10} className="h-2" />
                  <div className="flex justify-between items-center">
                    <span className="text-sm flex items-center gap-1">
                      <Target className="h-3 w-3" />
                      융통성
                    </span>
                    <span className="font-medium">{scores.physical.flexibility}/10</span>
                  </div>
                  <Progress value={scores.physical.flexibility * 10} className="h-2" />
                  <div className="flex justify-between items-center">
                    <span className="text-sm flex items-center gap-1">
                      <Lightbulb className="h-3 w-3" />
                      독창성
                    </span>
                    <span className="font-medium">{scores.physical.originality}/10</span>
                  </div>
                  <Progress value={scores.physical.originality * 10} className="h-2" />
                  <div className="flex justify-between items-center">
                    <span className="text-sm flex items-center gap-1">
                      <Star className="h-3 w-3" />
                      정교성
                    </span>
                    <span className="font-medium">{scores.physical.elaboration}/10</span>
                  </div>
                  <Progress value={scores.physical.elaboration * 10} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Radar Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="text-center">창의성 프로필 차트</CardTitle>
              <CardDescription className="text-center">각 영역별 세부 능력 분석</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" />
                    <PolarRadiusAxis angle={90} domain={[0, 10]} />
                    <Radar name="언어적" dataKey="language" stroke="#fbbf24" fill="#fbbf24" fillOpacity={0.1} />
                    <Radar name="도형적" dataKey="visual" stroke="#4ade80" fill="#4ade80" fillOpacity={0.1} />
                    <Radar name="신체적" dataKey="physical" stroke="#60a5fa" fill="#60a5fa" fillOpacity={0.1} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle>창의성 발달 권장사항</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium text-primary flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    언어적 창의성
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• 다양한 책 읽기와 이야기 만들기</li>
                    <li>• 단어 연상 게임하기</li>
                    <li>• 상상력을 키우는 질문하기</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-accent flex items-center gap-2">
                    <Palette className="h-4 w-4" />
                    도형적 창의성
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• 자유로운 그림 그리기</li>
                    <li>• 블록이나 레고 놀이</li>
                    <li>• 만들기 활동 참여</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-chart-2 flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    신체적 창의성
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• 자유로운 춤과 율동</li>
                    <li>• 역할놀이와 연극활동</li>
                    <li>• 다양한 운동과 게임</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={handleDownloadPDF} size="lg" className="child-friendly-button">
              <Download className="mr-2 h-5 w-5" />
              결과 PDF 다운로드
            </Button>
            <Button onClick={handleShare} variant="outline" size="lg" className="child-friendly-button bg-transparent">
              <Share2 className="mr-2 h-5 w-5" />
              결과 공유하기
            </Button>
            <Button
              onClick={handleRetakeTest}
              variant="outline"
              size="lg"
              className="child-friendly-button bg-transparent"
            >
              <RotateCcw className="mr-2 h-5 w-5" />
              다시 검사하기
            </Button>
          </div>

          {/* Footer Note */}
          <Card className="bg-muted/50">
            <CardContent className="pt-6">
              <p className="text-sm text-center text-muted-foreground leading-relaxed">
                본 검사 결과는 아동의 창의성 발달을 위한 참고자료입니다. 정확한 평가를 위해서는 전문가의 상담을 받으시기
                바랍니다. 창의성은 지속적인 활동과 경험을 통해 발달할 수 있습니다.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
