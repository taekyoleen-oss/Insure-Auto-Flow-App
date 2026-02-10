# 프로젝트 변경 이력

이 파일은 프로젝트의 주요 변경 사항을 자동으로 기록합니다.

## 자동 기록 규칙

1. 모든 주요 기능 추가/수정 시 이 파일에 기록됩니다.
2. 각 항목은 날짜, 변경 유형, 설명을 포함합니다.
3. 변경 사항은 최신순으로 기록됩니다.

---

## 변경 이력

### 2026-01-26 - 회귀모형 예제 기능 추가

**변경 유형**: 기능 추가

**설명**: 
- California 데이터셋 선형회귀 분석 예제를 웹페이지에 추가
- 회귀모형 예제 카드를 ExamplesSection에 추가
- 회귀모형 예제 다이얼로그 컴포넌트 생성 (regression-example-dialog.tsx)
- 파이프라인 다이어그램 컴포넌트 생성 (pipeline-diagram.tsx)
- 데이터셋 분석, 파이프라인 설계, 파이프라인 실행 순서를 상세히 설명하는 UI 구현

**추가된 파일**:
- `components/regression-example-dialog.tsx`: 회귀모형 예제 상세 다이얼로그
- `components/pipeline-diagram.tsx`: 파이프라인 시각화 컴포넌트

**수정된 파일**:
- `components/examples-section.tsx`: 회귀모형 예제 카드 추가 및 다이얼로그 연결

**주요 기능**:
1. 데이터셋 분석 섹션 (8개 항목)
   - 컬럼 타입 분석
   - 통계적 특성
   - 결측치 현황
   - 이상치 여부
   - 스케일링 필요 여부
   - 인코딩 필요 여부
   - 분석 방식 적합성 판단
   - Label 특성 분석

2. 파이프라인 설계 섹션
   - 단계별 모듈 선택 및 이유 (9개 모듈)
   - 파이프라인 실행 순서 (9단계)

3. 파이프라인 시각화
   - 전체 파이프라인 흐름을 시각적으로 표현
   - 각 모듈의 상태 표시 (완료/Pending)

---

## 복원 명령어

특정 날짜의 변경사항을 복원하려면 다음 명령어를 사용하세요:

```bash
# Git을 사용한 복원
git log --since="2026-01-26" --until="2026-01-27" --oneline
git checkout <commit-hash> -- <file-path>

# 특정 파일 복원 예시
git checkout <commit-hash> -- components/regression-example-dialog.tsx
git checkout <commit-hash> -- components/pipeline-diagram.tsx
git checkout <commit-hash> -- components/examples-section.tsx
```

---

## 수동 기록 방법

새로운 변경사항을 기록할 때는 다음 형식을 따르세요:

```markdown
### YYYY-MM-DD - 변경 제목

**변경 유형**: 기능 추가 / 버그 수정 / 리팩토링 / 문서 업데이트

**설명**: 
- 변경 사항에 대한 상세 설명

**추가된 파일**:
- 파일 경로 1
- 파일 경로 2

**수정된 파일**:
- 파일 경로 1
- 파일 경로 2

**주요 기능**:
1. 기능 1 설명
2. 기능 2 설명
```
