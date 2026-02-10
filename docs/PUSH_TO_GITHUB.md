# InsureAutoFlow_Web → GitHub 푸시 방법

현재 **InsureAutoFlow_Web** 프로젝트를 GitHub 저장소에 푸시하는 방법입니다.

## 원격 저장소

- **URL:** https://github.com/taekyoleen-oss/Insure-Auto-Flow-App.git  
- **웹:** https://github.com/taekyoleen-oss/Insure-Auto-Flow-App  

`origin` 원격이 위 URL로 설정되어 있습니다. 확인: `git remote -v`

## 이미 완료된 단계

- [x] Git 저장소 초기화 및 첫 커밋
- [x] `origin`을 **taekyoleen-oss/Insure-Auto-Flow-App** 로 설정
- [x] `main` 브랜치 푸시 완료

## 이후 푸시 방법

### 일반 업데이트 (추가 커밋 반영)

```powershell
cd "C:\cursor\00 My Project\InsureAutoFlow_Web"
git add .
git commit -m "커밋 메시지"
git push
```

### 원격 내용을 로컬로 완전히 덮어쓸 때 (주의)

원격의 기존 히스토리를 지우고 로컬 내용으로 교체할 때만 사용하세요.

```powershell
git push -u origin main --force
```

- **`--force`** 사용 시 원격 저장소의 기존 커밋 이력이 삭제됩니다. 필요하면 미리 백업하세요.

## 주의사항

- 푸시 권한이 있는 GitHub 계정으로 로그인되어 있어야 합니다.
- 원격 URL 변경이 필요하면: `git remote set-url origin https://github.com/taekyoleen-oss/Insure-Auto-Flow-App.git`
