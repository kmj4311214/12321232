"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { ArrowLeft, ArrowRight, BookOpen, Clock, Save, Palette, RotateCcw, Users } from "lucide-react"
import Link from "next/link"

interface TestQuestion {
  id: string
  section: "language" | "visual" | "physical"
  type: "usage" | "consequence" | "improvement" | "circle" | "line" | "shape" | "robot" | "dance" | "wind"
  question: string
  instruction: string
  placeholder?: string
  drawingPrompt?: {
    type: "circles" | "lines" | "shapes"
    elements: Array<{ x: number; y: number; width?: number; height?: number; type?: string }>
  }
  physicalPrompt?: {
    checklistItems: string[]
    descriptionPrompt: string
  }
}

interface TestProgress {
  currentSection: string
  currentQuestion: number
  answers: Record<string, string>
  startTime: string
}

interface UserInfo {
  name: string
  age: string
  gender: string
  testDate: string
}

const languageQuestions: TestQuestion[] = [
  {
    id: "lang_usage",
    section: "language",
    type: "usage",
    question: "종이컵으로 할 수 있는 일들을 최대한 많이 말해보세요",
    instruction: "종이컵을 사용해서 할 수 있는 모든 일들을 생각해보세요. 평범한 것부터 특별한 것까지 모두 적어주세요.",
    placeholder: "예: 물을 마신다, 화분으로 사용한다, 전화기로 놀이한다...",
  },
  {
    id: "lang_consequence",
    section: "language",
    type: "consequence",
    question: "만약 구름이 땅에 떨어진다면 어떤 일이 일어날까요?",
    instruction: "상상력을 발휘해서 구름이 땅에 떨어졌을 때 일어날 수 있는 모든 일들을 생각해보세요.",
    placeholder: "예: 땅이 푹신해진다, 비가 많이 온다, 사람들이 구름 위에서 놀 수 있다...",
  },
  {
    id: "lang_improvement",
    section: "language",
    type: "improvement",
    question: "장난감을 더 재미있게 만들려면 어떻게 하면 좋을까요?",
    instruction: "여러분이 좋아하는 장난감을 더욱 재미있고 특별하게 만드는 방법들을 생각해보세요.",
    placeholder: "예: 소리가 나게 한다, 색깔이 변하게 한다, 친구와 함께 놀 수 있게 한다...",
  },
]

const visualQuestions: TestQuestion[] = [
  {
    id: "visual_circle",
    section: "visual",
    type: "circle",
    question: "원들을 이용해서 재미있는 그림을 완성해보세요",
    instruction:
      "아래에 있는 원들을 사용해서 상상력을 발휘해 멋진 그림을 그려보세요. 원 안에도 그리고, 원 밖에도 그릴 수 있어요.",
    drawingPrompt: {
      type: "circles",
      elements: [
        { x: 100, y: 100, width: 80, height: 80 },
        { x: 250, y: 150, width: 60, height: 60 },
        { x: 150, y: 250, width: 100, height: 100 },
        { x: 350, y: 200, width: 70, height: 70 },
        { x: 200, y: 350, width: 90, height: 90 },
      ],
    },
  },
  {
    id: "visual_line",
    section: "visual",
    type: "line",
    question: "선들을 이용해서 창의적인 그림을 그려보세요",
    instruction: "주어진 선들을 활용해서 자유롭게 그림을 완성해보세요. 선을 연결하거나 새로운 선을 추가해도 좋아요.",
    drawingPrompt: {
      type: "lines",
      elements: [
        { x: 50, y: 100, width: 200, height: 2, type: "horizontal" },
        { x: 150, y: 50, width: 2, height: 150, type: "vertical" },
        { x: 300, y: 200, width: 150, height: 2, type: "diagonal" },
        { x: 100, y: 300, width: 100, height: 2, type: "curve" },
      ],
    },
  },
  {
    id: "visual_shape",
    section: "visual",
    type: "shape",
    question: "도형들을 조합해서 새로운 그림을 만들어보세요",
    instruction:
      "여러 가지 도형들을 자유롭게 조합해서 상상 속의 그림을 만들어보세요. 도형을 움직이거나 새로 그려도 됩니다.",
    drawingPrompt: {
      type: "shapes",
      elements: [
        { x: 80, y: 80, width: 60, height: 60, type: "square" },
        { x: 200, y: 120, width: 80, height: 80, type: "circle" },
        { x: 150, y: 250, width: 100, height: 60, type: "triangle" },
        { x: 320, y: 180, width: 70, height: 40, type: "rectangle" },
      ],
    },
  },
]

const physicalQuestions: TestQuestion[] = [
  {
    id: "physical_robot",
    section: "physical",
    type: "robot",
    question: "로봇이 되어 움직여보세요",
    instruction:
      "로봇이 된 것처럼 상상해서 어떻게 움직일지 생각해보세요. 로봇의 특별한 동작들을 설명하고, 어떤 소리를 내는지도 적어보세요.",
    physicalPrompt: {
      checklistItems: [
        "팔과 다리를 로봇처럼 딱딱하게 움직인다",
        "로봇 소리를 낸다 (삐삐, 위잉 등)",
        "로봇만의 특별한 동작을 만든다",
        "로봇의 기능을 흉내낸다 (청소, 요리 등)",
        "다른 사람과 다른 독특한 로봇 동작을 한다",
      ],
      descriptionPrompt: "여러분만의 특별한 동작과 표현을 자세히 설명해주세요...",
    },
  },
  {
    id: "physical_dance",
    section: "physical",
    type: "dance",
    question: "새로운 춤을 만들어보세요",
    instruction:
      "세상에 없던 새로운 춤을 만들어보세요. 어떤 동작들로 이루어져 있는지, 어떤 느낌의 춤인지 설명해주세요.",
    physicalPrompt: {
      checklistItems: [
        "팔 동작이 창의적이고 독특하다",
        "다리 동작이 리듬감 있다",
        "온몸을 사용해서 춤을 춘다",
        "춤에 이야기나 의미가 있다",
        "다른 사람이 따라할 수 있을 만큼 체계적이다",
      ],
      descriptionPrompt: "여러분이 만든 춤은 어떤 춤인가요? 춤의 이름과 특징을 설명해주세요.",
    },
  },
  {
    id: "physical_wind",
    section: "physical",
    type: "wind",
    question: "바람이 부는 모습을 몸으로 표현해보세요",
    instruction:
      "여러 가지 바람(미풍, 강풍, 회오리바람 등)을 몸으로 표현해보세요. 바람의 세기와 방향에 따라 어떻게 다르게 움직일지 생각해보세요.",
    physicalPrompt: {
      checklistItems: [
        "바람의 세기를 몸으로 잘 표현한다",
        "바람의 방향을 동작으로 보여준다",
        "바람에 날리는 것들을 표현한다 (나뭇잎, 머리카락 등)",
        "여러 종류의 바람을 다르게 표현한다",
        "바람의 소리도 함께 표현한다",
      ],
      descriptionPrompt: "어떤 바람들을 표현했나요? 각각의 바람은 어떻게 다르게 움직였나요?",
    },
  },
]

export default function TestPage() {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null)
  const [testProgress, setTestProgress] = useState<TestProgress | null>(null)
  const [currentAnswer, setCurrentAnswer] = useState("")
  const [timeElapsed, setTimeElapsed] = useState(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [drawingData, setDrawingData] = useState<string>("")
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const savedUserInfo = localStorage.getItem("k-cctyc-user-info")
    const savedProgress = localStorage.getItem("k-cctyc-test-progress")

    if (!savedUserInfo) {
      window.location.href = "/register"
      return
    }

    setUserInfo(JSON.parse(savedUserInfo))

    if (savedProgress) {
      const progress = JSON.parse(savedProgress)
      setTestProgress(progress)
      setCurrentAnswer(progress.answers[getCurrentQuestionId(progress.currentQuestion)] || "")
    }
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      if (testProgress) {
        const startTime = new Date(testProgress.startTime).getTime()
        const now = new Date().getTime()
        setTimeElapsed(Math.floor((now - startTime) / 1000))
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [testProgress])

  const getCurrentQuestionId = (questionIndex: number): string => {
    const totalLanguageQuestions = languageQuestions.length
    const totalVisualQuestions = visualQuestions.length
    const totalPhysicalQuestions = physicalQuestions.length

    if (questionIndex < totalLanguageQuestions) {
      return languageQuestions[questionIndex].id
    } else if (questionIndex < totalLanguageQuestions + totalVisualQuestions) {
      return visualQuestions[questionIndex - totalLanguageQuestions].id
    } else if (questionIndex < totalLanguageQuestions + totalVisualQuestions + totalPhysicalQuestions) {
      return physicalQuestions[questionIndex - totalLanguageQuestions - totalVisualQuestions].id
    }
    return ""
  }

  const getCurrentQuestion = (): TestQuestion | null => {
    if (!testProgress) return null

    const totalLanguageQuestions = languageQuestions.length
    const totalVisualQuestions = visualQuestions.length
    const totalPhysicalQuestions = physicalQuestions.length

    if (testProgress.currentQuestion < totalLanguageQuestions) {
      return languageQuestions[testProgress.currentQuestion]
    } else if (testProgress.currentQuestion < totalLanguageQuestions + totalVisualQuestions) {
      return visualQuestions[testProgress.currentQuestion - totalLanguageQuestions]
    } else if (testProgress.currentQuestion < totalLanguageQuestions + totalVisualQuestions + totalPhysicalQuestions) {
      return physicalQuestions[testProgress.currentQuestion - totalLanguageQuestions - totalVisualQuestions]
    }

    return null
  }

  const initializeCanvas = (question: TestQuestion) => {
    const canvas = canvasRef.current
    if (!canvas || !question.drawingPrompt) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    ctx.strokeStyle = "#e5e7eb"
    ctx.lineWidth = 2

    question.drawingPrompt.elements.forEach((element) => {
      if (question.drawingPrompt?.type === "circles") {
        ctx.beginPath()
        ctx.arc(
          element.x + (element.width || 0) / 2,
          element.y + (element.height || 0) / 2,
          (element.width || 0) / 2,
          0,
          2 * Math.PI,
        )
        ctx.stroke()
      } else if (question.drawingPrompt?.type === "lines") {
        ctx.beginPath()
        ctx.moveTo(element.x, element.y)
        if (element.type === "horizontal") {
          ctx.lineTo(element.x + (element.width || 0), element.y)
        } else if (element.type === "vertical") {
          ctx.lineTo(element.x, element.y + (element.height || 0))
        } else if (element.type === "diagonal") {
          ctx.lineTo(element.x + (element.width || 0), element.y + (element.height || 0))
        } else if (element.type === "curve") {
          ctx.quadraticCurveTo(
            element.x + (element.width || 0) / 2,
            element.y - 50,
            element.x + (element.width || 0),
            element.y,
          )
        }
        ctx.stroke()
      } else if (question.drawingPrompt?.type === "shapes") {
        if (element.type === "square" || element.type === "rectangle") {
          ctx.strokeRect(element.x, element.y, element.width || 0, element.height || 0)
        } else if (element.type === "circle") {
          ctx.beginPath()
          ctx.arc(
            element.x + (element.width || 0) / 2,
            element.y + (element.height || 0) / 2,
            (element.width || 0) / 2,
            0,
            2 * Math.PI,
          )
          ctx.stroke()
        } else if (element.type === "triangle") {
          ctx.beginPath()
          ctx.moveTo(element.x + (element.width || 0) / 2, element.y)
          ctx.lineTo(element.x, element.y + (element.height || 0))
          ctx.lineTo(element.x + (element.width || 0), element.y + (element.height || 0))
          ctx.closePath()
          ctx.stroke()
        }
      }
    })
  }

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true)
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.strokeStyle = "#374151"
    ctx.lineWidth = 3
    ctx.lineCap = "round"
    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.lineTo(x, y)
    ctx.stroke()
  }

  const stopDrawing = () => {
    setIsDrawing(false)
    const canvas = canvasRef.current
    if (!canvas) return

    const dataURL = canvas.toDataURL()
    setDrawingData(dataURL)
  }

  const clearCanvas = () => {
    const currentQuestion = getCurrentQuestion()
    if (currentQuestion) {
      initializeCanvas(currentQuestion)
      setDrawingData("")
    }
  }

  useEffect(() => {
    const currentQuestion = getCurrentQuestion()
    if (currentQuestion?.section === "visual" && currentQuestion.drawingPrompt) {
      setTimeout(() => initializeCanvas(currentQuestion), 100)
    }
  }, [testProgress?.currentQuestion])

  const saveAnswer = () => {
    if (!testProgress) return

    const questionId = getCurrentQuestionId(testProgress.currentQuestion)
    const currentQuestion = getCurrentQuestion()

    let answerData = ""
    if (currentQuestion?.section === "visual") {
      answerData = drawingData
    } else if (currentQuestion?.section === "physical") {
      answerData = JSON.stringify({
        checklist: checkedItems,
        description: currentAnswer,
      })
    } else {
      answerData = currentAnswer
    }

    const updatedProgress = {
      ...testProgress,
      answers: {
        ...testProgress.answers,
        [questionId]: answerData,
      },
    }

    setTestProgress(updatedProgress)
    localStorage.setItem("k-cctyc-test-progress", JSON.stringify(updatedProgress))
  }

  const handleNext = () => {
    if (!testProgress) return

    saveAnswer()

    const nextQuestion = testProgress.currentQuestion + 1
    const totalQuestions = languageQuestions.length + visualQuestions.length + physicalQuestions.length

    if (nextQuestion >= totalQuestions) {
      window.location.href = "/results"
      return
    }

    const updatedProgress = {
      ...testProgress,
      currentQuestion: nextQuestion,
    }

    setTestProgress(updatedProgress)

    const newQuestion = getCurrentQuestion()
    if (newQuestion?.section === "visual") {
      const savedDrawing = updatedProgress.answers[getCurrentQuestionId(nextQuestion)]
      if (savedDrawing) {
        setDrawingData(savedDrawing)
        setTimeout(() => {
          const canvas = canvasRef.current
          if (canvas) {
            const ctx = canvas.getContext("2d")
            const img = new Image()
            img.onload = () => {
              ctx?.clearRect(0, 0, canvas.width, canvas.height)
              ctx?.drawImage(img, 0, 0)
            }
            img.src = savedDrawing
          }
        }, 100)
      } else {
        setDrawingData("")
      }
      setCurrentAnswer("")
      setCheckedItems({})
    } else if (newQuestion?.section === "physical") {
      const savedAnswer = updatedProgress.answers[getCurrentQuestionId(nextQuestion)]
      if (savedAnswer) {
        try {
          const parsed = JSON.parse(savedAnswer)
          setCheckedItems(parsed.checklist || {})
          setCurrentAnswer(parsed.description || "")
        } catch {
          setCurrentAnswer(savedAnswer)
          setCheckedItems({})
        }
      } else {
        setCurrentAnswer("")
        setCheckedItems({})
      }
      setDrawingData("")
    } else {
      setCurrentAnswer(updatedProgress.answers[getCurrentQuestionId(nextQuestion)] || "")
      setDrawingData("")
      setCheckedItems({})
    }

    localStorage.setItem("k-cctyc-test-progress", JSON.stringify(updatedProgress))
  }

  const handlePrevious = () => {
    if (!testProgress || testProgress.currentQuestion <= 0) return

    saveAnswer()

    const prevQuestion = testProgress.currentQuestion - 1
    const updatedProgress = {
      ...testProgress,
      currentQuestion: prevQuestion,
    }

    setTestProgress(updatedProgress)

    const prevQuestionData = getCurrentQuestion()
    if (prevQuestionData?.section === "visual") {
      const savedDrawing = updatedProgress.answers[getCurrentQuestionId(prevQuestion)]
      if (savedDrawing) {
        setDrawingData(savedDrawing)
      } else {
        setDrawingData("")
      }
      setCurrentAnswer("")
      setCheckedItems({})
    } else if (prevQuestionData?.section === "physical") {
      const savedAnswer = updatedProgress.answers[getCurrentQuestionId(prevQuestion)]
      if (savedAnswer) {
        try {
          const parsed = JSON.parse(savedAnswer)
          setCheckedItems(parsed.checklist || {})
          setCurrentAnswer(parsed.description || "")
        } catch {
          setCurrentAnswer(savedAnswer)
          setCheckedItems({})
        }
      } else {
        setCurrentAnswer("")
        setCheckedItems({})
      }
      setDrawingData("")
    } else {
      setCurrentAnswer(updatedProgress.answers[getCurrentQuestionId(prevQuestion)] || "")
      setDrawingData("")
      setCheckedItems({})
    }

    localStorage.setItem("k-cctyc-test-progress", JSON.stringify(updatedProgress))
  }

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const currentQuestion = getCurrentQuestion()
  const totalQuestions = languageQuestions.length + visualQuestions.length + physicalQuestions.length
  const progressPercentage = testProgress ? ((testProgress.currentQuestion + 1) / totalQuestions) * 100 : 0

  if (!userInfo || !testProgress || !currentQuestion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-accent/10 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">검사를 준비하고 있습니다...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-accent/10">
      <header className="container mx-auto px-4 py-4 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/register">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                <ArrowLeft className="mr-2 h-4 w-4" />
                이전
              </Button>
            </Link>
            <div>
              <h1 className="text-lg font-bold text-primary">K-CCTYC 검사</h1>
              <p className="text-sm text-muted-foreground">{userInfo.name}님의 창의성 검사</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              {formatTime(timeElapsed)}
            </div>
            <Button variant="outline" size="sm" onClick={saveAnswer}>
              <Save className="mr-2 h-4 w-4" />
              저장
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">
              진행률: {testProgress.currentQuestion + 1}/{totalQuestions}
            </span>
            <span className="text-sm text-muted-foreground">{Math.round(progressPercentage)}% 완료</span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-center mb-6">
            <Badge
              className={`px-4 py-2 ${
                currentQuestion?.section === "language"
                  ? "bg-primary/10 text-primary border-primary/20"
                  : currentQuestion?.section === "visual"
                    ? "bg-accent/10 text-accent border-accent/20"
                    : "bg-chart-2/10 text-chart-2 border-chart-2/20"
              }`}
            >
              {currentQuestion?.section === "language" ? (
                <>
                  <BookOpen className="mr-2 h-4 w-4" />
                  언어적 창의성 검사
                </>
              ) : currentQuestion?.section === "visual" ? (
                <>
                  <Palette className="mr-2 h-4 w-4" />
                  도형적 창의성 검사
                </>
              ) : (
                <>
                  <Users className="mr-2 h-4 w-4" />
                  신체적 창의성 검사
                </>
              )}
            </Badge>
          </div>

          <Card className="border-2 border-primary/20 mb-8">
            <CardHeader>
              <CardTitle className="text-xl text-center">{currentQuestion.question}</CardTitle>
              <CardDescription className="text-center leading-relaxed">{currentQuestion.instruction}</CardDescription>
            </CardHeader>
            <CardContent>
              {currentQuestion?.section === "language" ? (
                <div className="space-y-4">
                  <Textarea
                    value={currentAnswer}
                    onChange={(e) => setCurrentAnswer(e.target.value)}
                    placeholder={currentQuestion.placeholder}
                    className="min-h-40 text-base leading-relaxed resize-none"
                    maxLength={1000}
                  />
                  <div className="flex justify-between items-center text-sm text-muted-foreground">
                    <span>생각나는 대로 자유롭게 적어주세요</span>
                    <span>{currentAnswer.length}/1000</span>
                  </div>
                </div>
              ) : currentQuestion?.section === "visual" ? (
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-muted-foreground/30 rounded-lg p-4 bg-card">
                    <canvas
                      ref={canvasRef}
                      width={500}
                      height={400}
                      className="w-full h-auto border border-border rounded cursor-crosshair"
                      onMouseDown={startDrawing}
                      onMouseMove={draw}
                      onMouseUp={stopDrawing}
                      onMouseLeave={stopDrawing}
                    />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">마우스로 자유롭게 그려보세요</span>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={clearCanvas}>
                        <RotateCcw className="mr-2 h-4 w-4" />
                        다시 그리기
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="font-medium text-foreground">동작 체크리스트</h4>
                    <p className="text-sm text-muted-foreground">실제로 움직여보면서 해당하는 항목들을 체크해주세요:</p>
                    <div className="space-y-3">
                      {currentQuestion.physicalPrompt?.checklistItems.map((item, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <Checkbox
                            id={`check-${index}`}
                            checked={checkedItems[`item-${index}`] || false}
                            onCheckedChange={(checked) =>
                              setCheckedItems((prev) => ({
                                ...prev,
                                [`item-${index}`]: checked as boolean,
                              }))
                            }
                          />
                          <Label htmlFor={`check-${index}`} className="text-sm leading-relaxed cursor-pointer">
                            {item}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium text-foreground">동작 설명</h4>
                    <p className="text-sm text-muted-foreground">{currentQuestion.physicalPrompt?.descriptionPrompt}</p>
                    <Textarea
                      value={currentAnswer}
                      onChange={(e) => setCurrentAnswer(e.target.value)}
                      placeholder="여러분만의 특별한 동작과 표현을 자세히 설명해주세요..."
                      className="min-h-32 text-base leading-relaxed resize-none"
                      maxLength={500}
                    />
                    <div className="flex justify-between items-center text-sm text-muted-foreground">
                      <span>동작의 특징과 느낌을 설명해주세요</span>
                      <span>{currentAnswer.length}/500</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={testProgress.currentQuestion <= 0}
              className="child-friendly-button bg-transparent"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              이전 문제
            </Button>

            <Button
              onClick={handleNext}
              className="child-friendly-button bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {testProgress.currentQuestion + 1 >= totalQuestions ? "검사 완료" : "다음 문제"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="mt-8 p-4 bg-accent/10 rounded-lg border border-accent/20">
            <p className="text-sm text-center text-muted-foreground leading-relaxed">
              {currentQuestion?.section === "language"
                ? "정답이 없는 문제입니다. 자유롭게 상상하고 생각나는 모든 것을 적어주세요. 많이 적을수록, 다양하게 적을수록, 독특하게 적을수록 좋습니다."
                : currentQuestion?.section === "visual"
                  ? "자유롭게 상상해서 그림을 그려보세요. 주어진 도형을 활용하거나 새로운 것을 추가해도 좋습니다. 창의적이고 독특한 그림일수록 좋습니다."
                  : "실제로 몸을 움직여보면서 창의적인 동작을 만들어보세요. 다른 사람과 다른 독특하고 재미있는 움직임일수록 좋습니다."}
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
