# InsureAutoFlow_Web → GitHub Insure-Auto-Flow 푸시 방법

GitHub에 있는 **Insure-Auto-Flow** 저장소의 내용을 모두 지우고, 현재 **InsureAutoFlow_Web** 프로젝트로 덮어쓰는 방법입니다.

## 이미 완료된 단계

- [x] `InsureAutoFlow_Web` 폴더에 Git 저장소 초기화
- [x] 모든 파일 스테이징 및 첫 커밋 생성 (`main` 브랜치)
- [x] `origin` 원격 추가 (아래에서 URL만 수정하면 됨)

## 남은 작업 (직접 실행)

### 1. 원격 URL을 본인 GitHub 저장소로 수정

GitHub 사용자명(또는 조직명)과 실제 저장소 이름에 맞게 다음 중 하나를 실행하세요.

**HTTPS 예시 (사용자명이 `myusername`이고 저장소가 `Insure-Auto-Flow`인 경우):**
```powershell
cd "C:\cursor\00 My Project\InsureAutoFlow_Web"
git remote set-url origin https://github.com/myusername/Insure-Auto-Flow.git
```

**SSH 예시:**
```powershell
git remote set-url origin git@github.com:myusername/Insure-Auto-Flow.git
```

### 2. 원격 내용을 지우고 현재 프로젝트로 강제 푸시

아래 명령은 **GitHub Insure-Auto-Flow 저장소의 기존 히스토리와 파일을 모두 제거**하고, 로컬 InsureAutoFlow_Web 내용으로 교체합니다.

```powershell
cd "C:\cursor\00 My Project\InsureAutoFlow_Web"
git push -u origin main --force
```

- `--force`: 원격의 기존 브랜치를 로컬 `main`으로 덮어씁니다.  
- GitHub에서 해당 저장소에 대한 푸시 권한이 있어야 합니다.

### 3. (선택) 푸시 후 확인

- GitHub 웹에서 `https://github.com/사용자명/Insure-Auto-Flow` 저장소를 열어 파일이 InsureAutoFlow_Web과 동일한지 확인하세요.

## 주의사항

- **`git push --force`**는 원격 저장소의 기존 커밋 이력을 삭제합니다. Insure-Auto-Flow에 남겨둘 히스토리가 있다면 미리 백업하세요.
- 푸시 전에 `git remote -v`로 `origin` URL이 올바른지 확인하는 것을 권장합니다.
