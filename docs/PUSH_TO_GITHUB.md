# InsureAutoFlow_Web → GitHub Insure-Auto-Flow 푸시 방법

GitHub에 있는 **Insure-Auto-Flow** 저장소의 기존 내용을 모두 지우고, 현재 **InsureAutoFlow_Web** 프로젝트로 덮어쓰는 방법입니다.

## 이미 완료된 단계

- [x] `InsureAutoFlow_Web` 폴더에 Git 저장소 초기화
- [x] 모든 파일 스테이징 및 첫 커밋 생성 (`main` 브랜치)
- [x] `origin` 원격을 **https://github.com/Insure-Auto-Flow/Insure-Auto-Flow.git** 로 설정

## 푸시 실행

아래 명령은 **GitHub Insure-Auto-Flow 저장소의 기존 히스토리와 파일을 모두 제거**하고, 로컬 InsureAutoFlow_Web 내용으로 교체합니다.

```powershell
cd "C:\cursor\00 My Project\InsureAutoFlow_Web"
git push -u origin main --force
```

- `--force`: 원격의 기존 브랜치를 로컬 `main`으로 덮어씁니다.
- GitHub 계정 **Insure-Auto-Flow** 로 로그인되어 있거나, 해당 저장소에 대한 푸시 권한이 있어야 합니다.

## 푸시 후 확인

- GitHub 웹에서 **https://github.com/Insure-Auto-Flow/Insure-Auto-Flow** 저장소를 열어 파일이 InsureAutoFlow_Web과 동일한지 확인하세요.

## 주의사항

- **`git push --force`**는 원격 저장소의 기존 커밋 이력을 삭제합니다. Insure-Auto-Flow에 남겨둘 히스토리가 있다면 미리 백업하세요.
- 원격 URL 확인: `git remote -v` → `origin` 이 `https://github.com/Insure-Auto-Flow/Insure-Auto-Flow.git` 를 가리키면 됩니다.
