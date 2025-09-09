"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ArrowLeft, ArrowRight, User, Calendar, Users } from "lucide-react"
import Link from "next/link"

interface UserInfo {
  name: string
  age: string
  gender: string
  testDate: string
}

export default function RegisterPage() {
  const [userInfo, setUserInfo] = useState<UserInfo>({
    name: "",
    age: "",
    gender: "",
    testDate: new Date().toISOString(),
  })

  const [errors, setErrors] = useState<Partial<UserInfo>>({})

  const validateForm = (): boolean => {
    const newErrors: Partial<UserInfo> = {}

    if (!userInfo.name.trim()) {
      newErrors.name = "아동의 이름을 입력해주세요."
    }

    if (!userInfo.age) {
      newErrors.age = "나이를 선택해주세요."
    }

    if (!userInfo.gender) {
      newErrors.gender = "성별을 선택해주세요."
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = () => {
    if (validateForm()) {
      // Save user info to localStorage
      localStorage.setItem("k-cctyc-user-info", JSON.stringify(userInfo))

      // Initialize test progress
      const testProgress = {
        currentSection: "language",
        currentQuestion: 0,
        answers: {},
        startTime: new Date().toISOString(),
      }
      localStorage.setItem("k-cctyc-test-progress", JSON.stringify(testProgress))

      // Navigate to test page
      window.location.href = "/test"
    }
  }

  const ageOptions = [
    { value: "3", label: "만 3세" },
    { value: "4", label: "만 4세" },
    { value: "5", label: "만 5세" },
    { value: "6", label: "만 6세" },
    { value: "7", label: "만 7세" },
    { value: "8", label: "만 8세" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-accent/10">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="mr-2 h-4 w-4" />
              돌아가기
            </Button>
          </Link>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-primary">K-CCTYC</h1>
            <p className="text-sm text-muted-foreground">유아 창의성 검사</p>
          </div>
          <div className="w-20" /> {/* Spacer for center alignment */}
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          {/* Progress Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold">
                1
              </div>
              <div className="w-12 h-1 bg-muted"></div>
              <div className="w-8 h-8 bg-muted text-muted-foreground rounded-full flex items-center justify-center text-sm">
                2
              </div>
              <div className="w-12 h-1 bg-muted"></div>
              <div className="w-8 h-8 bg-muted text-muted-foreground rounded-full flex items-center justify-center text-sm">
                3
              </div>
            </div>
            <p className="text-center text-sm text-muted-foreground">정보 입력 → 검사 진행 → 결과 확인</p>
          </div>

          {/* Registration Form */}
          <Card className="border-2 border-primary/20">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-xl">아동 정보를 입력해주세요</CardTitle>
              <CardDescription>정확한 검사 결과를 위해 아동의 기본 정보가 필요합니다.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Name Input */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium flex items-center gap-2">
                  <User className="h-4 w-4" />
                  아동 이름
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="예: 김창의"
                  value={userInfo.name}
                  onChange={(e) => setUserInfo({ ...userInfo, name: e.target.value })}
                  className={`child-friendly-button ${errors.name ? "border-destructive" : ""}`}
                />
                {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
              </div>

              {/* Age Selection */}
              <div className="space-y-2">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  나이
                </Label>
                <Select value={userInfo.age} onValueChange={(value) => setUserInfo({ ...userInfo, age: value })}>
                  <SelectTrigger className={`child-friendly-button ${errors.age ? "border-destructive" : ""}`}>
                    <SelectValue placeholder="나이를 선택해주세요" />
                  </SelectTrigger>
                  <SelectContent>
                    {ageOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.age && <p className="text-sm text-destructive">{errors.age}</p>}
              </div>

              {/* Gender Selection */}
              <div className="space-y-3">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  성별
                </Label>
                <RadioGroup
                  value={userInfo.gender}
                  onValueChange={(value) => setUserInfo({ ...userInfo, gender: value })}
                  className="flex gap-6"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="male" id="male" />
                    <Label htmlFor="male" className="cursor-pointer">
                      남아
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="female" id="female" />
                    <Label htmlFor="female" className="cursor-pointer">
                      여아
                    </Label>
                  </div>
                </RadioGroup>
                {errors.gender && <p className="text-sm text-destructive">{errors.gender}</p>}
              </div>

              {/* Test Date Display */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-muted-foreground">검사 일시</Label>
                <div className="p-3 bg-muted/50 rounded-md text-sm">
                  {new Date().toLocaleDateString("ko-KR", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    weekday: "long",
                  })}
                </div>
              </div>

              {/* Submit Button */}
              <Button
                onClick={handleSubmit}
                size="lg"
                className="w-full child-friendly-button text-lg py-6 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                다음 단계로
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </CardContent>
          </Card>

          {/* Information Note */}
          <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
            <p className="text-sm text-center text-muted-foreground leading-relaxed">
              입력하신 정보는 검사 결과 분석에만 사용되며, 개인정보보호법에 따라 안전하게 관리됩니다.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
