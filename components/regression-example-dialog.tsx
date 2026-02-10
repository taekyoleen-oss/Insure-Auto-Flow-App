"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Separator } from "@/components/ui/separator"
import { 
  Database, 
  BarChart3, 
  Split, 
  AlertCircle, 
  TrendingUp, 
  Activity,
  Target,
  Play,
  CheckCircle2
} from "lucide-react"
import { PipelineDiagram } from "@/components/pipeline-diagram"

interface RegressionExampleDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function RegressionExampleDialog({ open, onOpenChange }: RegressionExampleDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">California 데이터셋 선형회귀 분석 예제</DialogTitle>
          <DialogDescription className="text-base">
            캘리포니아 주택 가격 데이터를 활용한 선형 회귀 모델 구축 과정
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* 데이터셋 분석 섹션 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5" />
                데이터셋 분석
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="data-types">
                  <AccordionTrigger>1. 컬럼 타입</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">
                        모든 컬럼(x1~x8, y)이 연속적인 수치형(numeric) 데이터입니다.
                      </p>
                      <div className="grid grid-cols-2 gap-2 mt-3">
                        <div className="p-2 bg-muted rounded-md">
                          <Badge variant="outline" className="mb-1">실수형</Badge>
                          <p className="text-xs text-muted-foreground mt-1">x1, x2, x8</p>
                        </div>
                        <div className="p-2 bg-muted rounded-md">
                          <Badge variant="outline" className="mb-1">정수형</Badge>
                          <p className="text-xs text-muted-foreground mt-1">x3, x4, x5, x6, x7, y</p>
                        </div>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="statistics">
                  <AccordionTrigger>2. 통계적 특성</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">
                        각 컬럼의 값 범위가 매우 다릅니다. 예를 들어, x2는 30대 값을 가지는 반면, 
                        x4는 수천, y는 수십만 단위의 값을 가집니다.
                      </p>
                      <div className="mt-3 p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-md border border-yellow-200 dark:border-yellow-900">
                        <p className="text-sm font-medium text-yellow-900 dark:text-yellow-100">
                          ⚠️ 피처 간의 스케일 차이가 크므로 모델 학습 전에 스케일링이 반드시 필요합니다.
                        </p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="missing">
                  <AccordionTrigger>3. 결측치 현황</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">
                        제공된 샘플 데이터 내에서는 결측치(null, NaN)가 발견되지 않았습니다.
                      </p>
                      <div className="mt-3 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-md border border-blue-200 dark:border-blue-900">
                        <p className="text-sm text-muted-foreground">
                          하지만 전체 데이터셋에는 결측치가 존재할 수 있으므로, 
                          파이프라인에 결측치 처리 단계를 포함하여 안정성을 높이는 것이 좋습니다.
                        </p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="outliers">
                  <AccordionTrigger>4. 이상치 여부</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">
                        y 컬럼의 값 중 500001과 같은 특정 상한값으로 보이는 데이터가 존재할 수 있습니다.
                      </p>
                      <div className="mt-3 p-3 bg-orange-50 dark:bg-orange-950/20 rounded-md border border-orange-200 dark:border-orange-900">
                        <p className="text-sm text-muted-foreground">
                          Statistics 모듈을 통해 데이터 분포를 확인하고 이상치 처리 여부를 결정하는 것이 중요합니다.
                        </p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="scaling">
                  <AccordionTrigger>5. 스케일링 필요 여부</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">
                        피처들 간의 단위와 값의 범위가 매우 상이합니다. 
                        이는 선형 회귀와 같은 거리 기반 알고리즘의 성능에 부정적인 영향을 미칠 수 있습니다.
                      </p>
                      <div className="mt-3 p-3 bg-green-50 dark:bg-green-950/20 rounded-md border border-green-200 dark:border-green-900">
                        <p className="text-sm font-medium text-green-900 dark:text-green-100">
                          ✅ 모든 독립 변수(x1~x8)에 대해 표준화(Standardization) 스케일링을 적용하여 
                          평균이 0, 표준편차가 1인 분포로 변환하는 것이 필수적입니다.
                        </p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="encoding">
                  <AccordionTrigger>6. 인코딩 필요 여부</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">
                        데이터셋에 범주형 변수가 없으므로 범주형 인코딩은 필요하지 않습니다.
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="analysis-type">
                  <AccordionTrigger>7. 분석 방식 적합성 판단</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">
                        사용자의 목표는 'y'라는 연속적인 값을 예측하는 '회귀모형'을 만드는 것입니다.
                      </p>
                      <div className="mt-3 p-3 bg-primary/10 rounded-md">
                        <p className="text-sm font-medium">
                          이는 지도학습(Supervised Learning) 중 회귀(Regression) 문제에 해당합니다.
                        </p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="label">
                  <AccordionTrigger>8. Label 특성 분석</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2">
                      <div className="space-y-1">
                        <p className="text-sm font-medium">Label: y</p>
                        <p className="text-sm text-muted-foreground">범주형/연속형 여부: 연속형 변수</p>
                      </div>
                      <div className="mt-3 p-3 bg-muted rounded-md">
                        <p className="text-sm text-muted-foreground">
                          주택 가격과 같은 데이터는 일반적으로 오른쪽으로 꼬리가 긴(right-skewed) 분포를 가질 가능성이 높습니다. 
                          필요하다면 로그 변환(log transformation)을 통해 분포를 정규분포에 가깝게 만들어 모델 성능을 향상시킬 수 있습니다.
                        </p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          {/* 파이프라인 설계 섹션 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                파이프라인 설계
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-3">단계별 모듈 선택 및 이유</h4>
                  <div className="space-y-3">
                    {[
                      { 
                        name: "LoadData", 
                        reason: "california.csv 파일을 로드하여 파이프라인을 시작합니다.",
                        icon: Database
                      },
                      { 
                        name: "Statistics", 
                        reason: "데이터의 기본적인 통계 정보를 확인하여 데이터 특성을 파악하고 이상치 존재 여부를 시각적으로 검토합니다.",
                        icon: BarChart3
                      },
                      { 
                        name: "SplitData", 
                        reason: "모델 학습과 평가를 위해 데이터를 학습용(Training set)과 테스트용(Test set)으로 분리합니다. 데이터 유출(Data Leakage)을 방지하기 위해 전처리 이전에 분리하는 것이 중요합니다.",
                        icon: Split
                      },
                      { 
                        name: "HandleMissingValues", 
                        reason: "데이터에 존재할 수 있는 결측치를 처리합니다. 샘플에는 없었지만 안정적인 모델을 위해 포함합니다. 평균값으로 대체하는 방식을 사용합니다.",
                        icon: AlertCircle
                      },
                      { 
                        name: "ScalingTransform", 
                        reason: "데이터 스케일 차이 문제를 해결하기 위해 표준화 스케일링을 적용합니다. SplitData 이후에 적용하여 테스트 데이터의 정보가 학습 과정에 영향을 주지 않도록 합니다.",
                        icon: TrendingUp
                      },
                      { 
                        name: "LinearRegression", 
                        reason: "사용자가 요청한 '회귀모형'을 생성하기 위해 선형 회귀 알고리즘을 선택합니다.",
                        icon: Target
                      },
                      { 
                        name: "TrainModel", 
                        reason: "ScalingTransform을 거친 학습용 데이터를 사용하여 LinearRegression 모델을 학습시킵니다.",
                        icon: Play
                      },
                      { 
                        name: "ScoreModel", 
                        reason: "학습된 모델을 사용하여 ScalingTransform을 거친 테스트용 데이터의 'y' 값을 예측합니다.",
                        icon: Activity
                      },
                      { 
                        name: "EvaluateModel", 
                        reason: "예측 결과와 실제 값을 비교하여 모델의 성능(MSE, R-squared 등)을 평가합니다.",
                        icon: CheckCircle2
                      },
                    ].map((module, index) => {
                      const Icon = module.icon
                      return (
                        <div key={index} className="flex gap-3 p-3 bg-muted/50 rounded-md">
                          <div className="flex-shrink-0 mt-0.5">
                            <Icon className="w-4 h-4 text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="secondary" className="text-xs">{module.name}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{module.reason}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <Separator className="my-6" />

                <div>
                  <h4 className="font-semibold mb-3">파이프라인 실행 순서</h4>
                  <div className="space-y-3">
                    {[
                      { step: 1, name: "Load Data", desc: "california.csv 데이터셋을 로드합니다.", output: "원본 데이터" },
                      { step: 2, name: "Statistics", desc: "로드된 데이터의 기본 통계량을 계산합니다.", input: "Load Data의 출력" },
                      { step: 3, name: "Split Data", desc: "데이터를 학습용(80%)과 테스트용(20%)으로 분할합니다.", input: "Load Data의 출력", output: "학습 데이터, 테스트 데이터" },
                      { step: 4, name: "Handle Missing Values", desc: "학습 및 테스트 데이터의 결측치를 처리합니다.", input: "Split Data의 출력", output: "결측치 처리된 학습/테스트 데이터" },
                      { step: 5, name: "Scaling Transform", desc: "결측치 처리된 데이터의 피처 스케일을 표준화합니다.", input: "Handle Missing Values의 출력", output: "스케일링된 학습/테스트 데이터" },
                      { step: 6, name: "Linear Regression", desc: "선형 회귀 모델 알고리즘을 정의합니다.", output: "모델 정의" },
                      { step: 7, name: "Train Model", desc: "스케일링된 학습 데이터를 이용해 선형 회귀 모델을 학습시킵니다.", input: "Scaling Transform의 학습 데이터, Linear Regression의 모델 정의", output: "학습된 모델" },
                      { step: 8, name: "Score Model", desc: "학습된 모델을 사용하여 스케일링된 테스트 데이터의 값을 예측합니다.", input: "Train Model의 학습된 모델, Scaling Transform의 테스트 데이터", output: "예측값이 포함된 데이터" },
                      { step: 9, name: "Evaluate Model", desc: "예측 결과와 실제 값을 비교하여 모델의 성능을 평가합니다.", input: "Score Model의 출력", output: "평가 결과 리포트" },
                    ].map((item) => (
                      <div key={item.step} className="flex gap-4 p-4 bg-card border rounded-lg">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                          {item.step}
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center gap-2">
                            <h5 className="font-semibold">{item.name}</h5>
                          </div>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                          {item.input && (
                            <p className="text-xs text-blue-600 dark:text-blue-400">
                              📥 입력: {item.input}
                            </p>
                          )}
                          {item.output && (
                            <p className="text-xs text-green-600 dark:text-green-400">
                              📤 출력: {item.output}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 파이프라인 시각화 섹션 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                파이프라인 시각화
              </CardTitle>
              <CardDescription>
                아래 다이어그램은 전체 파이프라인의 흐름을 시각적으로 보여줍니다.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <PipelineDiagram />
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
