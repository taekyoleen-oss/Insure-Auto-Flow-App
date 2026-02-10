"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Database, 
  BarChart3, 
  Split, 
  AlertCircle, 
  TrendingUp, 
  Target,
  Play,
  Activity,
  CheckCircle2,
  ArrowRight
} from "lucide-react"

const modules = [
  { id: 1, name: "Load California Data", shortName: "LoadData", icon: Database, status: "completed" },
  { id: 2, name: "Data Statistics", shortName: "Statistics", icon: BarChart3, status: "pending" },
  { id: 3, name: "Split Train/Test", shortName: "SplitData", icon: Split, status: "pending" },
  { id: 4, name: "Impute Missing Values", shortName: "HandleMissingValues", icon: AlertCircle, status: "pending" },
  { id: 5, name: "Standardize Features", shortName: "ScalingTransform", icon: TrendingUp, status: "pending" },
  { id: 6, name: "Define Linear Regression", shortName: "LinearRegression", icon: Target, status: "pending" },
  { id: 7, name: "Train Regression Model", shortName: "TrainModel", icon: Play, status: "pending" },
  { id: 8, name: "Predict on Test Data", shortName: "ScoreModel", icon: Activity, status: "pending" },
  { id: 9, name: "Evaluate Performance", shortName: "EvaluateModel", icon: CheckCircle2, status: "pending" },
]

export function PipelineDiagram() {
  return (
    <div className="w-full p-6 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 rounded-lg border-2">
      <div className="mb-6">
        <Badge variant="secondary" className="text-xs">파이프라인 실행 흐름</Badge>
      </div>
      
      <div className="space-y-4">
        {/* Row 1: LoadData */}
        <div className="flex justify-center">
          <PipelineModule module={modules[0]} />
        </div>

        {/* Row 2: Statistics (left) and SplitData (center) */}
        <div className="flex justify-center gap-12">
          <PipelineModule module={modules[1]} isSideBranch={true} />
          <div className="flex flex-col items-center">
            <ArrowDown />
            <PipelineModule module={modules[2]} />
          </div>
        </div>

        {/* Row 3: HandleMissingValues */}
        <div className="flex justify-center">
          <div className="flex flex-col items-center">
            <ArrowDown />
            <PipelineModule module={modules[3]} />
          </div>
        </div>

        {/* Row 4: ScalingTransform (left) and LinearRegression (right) */}
        <div className="flex justify-center gap-12">
          <div className="flex flex-col items-center">
            <ArrowDown />
            <PipelineModule module={modules[4]} />
          </div>
          <div className="flex flex-col items-center">
            <PipelineModule module={modules[5]} isSideBranch={true} />
          </div>
        </div>

        {/* Row 5: TrainModel */}
        <div className="flex justify-center">
          <div className="flex flex-col items-center">
            <ArrowDown />
            <PipelineModule module={modules[6]} />
          </div>
        </div>

        {/* Row 6: ScoreModel */}
        <div className="flex justify-center">
          <div className="flex flex-col items-center">
            <ArrowDown />
            <PipelineModule module={modules[7]} />
          </div>
        </div>

        {/* Row 7: EvaluateModel */}
        <div className="flex justify-center">
          <div className="flex flex-col items-center">
            <ArrowDown />
            <PipelineModule module={modules[8]} />
          </div>
        </div>
      </div>

      {/* 연결선 설명 */}
      <div className="mt-6 pt-4 border-t border-slate-300 dark:border-slate-700">
        <div className="text-xs text-muted-foreground space-y-1">
          <p>• LoadData → Statistics (독립 분석)</p>
          <p>• LoadData → SplitData → HandleMissingValues → ScalingTransform</p>
          <p>• ScalingTransform → TrainModel (학습 데이터)</p>
          <p>• ScalingTransform → ScoreModel (테스트 데이터)</p>
          <p>• LinearRegression → TrainModel (모델 정의)</p>
          <p>• TrainModel → ScoreModel (학습된 모델)</p>
          <p>• ScoreModel → EvaluateModel (예측 결과 평가)</p>
        </div>
      </div>
    </div>
  )
}

function ArrowDown() {
  return (
    <div className="flex flex-col items-center my-2">
      <ArrowRight className="w-4 h-4 text-slate-400 rotate-90" />
    </div>
  )
}

interface PipelineModuleProps {
  module: typeof modules[0]
  isSideBranch?: boolean
}

function PipelineModule({ module, isSideBranch = false }: PipelineModuleProps) {
  const Icon = module.icon
  const isCompleted = module.status === "completed"
  
  return (
    <Card 
      className={`
        relative w-52 p-3 transition-all duration-300
        ${isCompleted 
          ? "bg-green-50 dark:bg-green-950/20 border-green-300 dark:border-green-800 shadow-md" 
          : "bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700"
        }
        ${isSideBranch ? "opacity-90 border-dashed" : ""}
      `}
    >
      <div className="flex items-start gap-3">
        <div className={`
          flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
          ${isCompleted 
            ? "bg-green-500 text-white" 
            : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
          }
        `}>
          <Icon className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Badge 
              variant={isCompleted ? "default" : "secondary"} 
              className="text-xs"
            >
              {module.shortName}
            </Badge>
            {isCompleted && (
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            )}
          </div>
          <p className="text-xs font-medium text-slate-700 dark:text-slate-300 leading-tight">
            {module.name}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {module.status === "completed" ? "완료" : "Pending"}
          </p>
        </div>
      </div>
    </Card>
  )
}
