# 앱 실행 화면 개선 아이디어 (검토용)

현재 구현: 상단 헤더 + 좌측 접이식 메뉴(ML Auto Flow / DFA Auto Flow / Life Matrix Flow) + 우측 iframe 앱 영역.

## iframe 앱 Light/Dark 테마 연동 (구현됨)

부모(InsureAutoFlow_Web)의 Light/Dark 모드가 iframe 안 앱(ML Auto Flow 등)에도 반영되도록 다음 두 가지를 사용합니다.

1. **URL 쿼리 파라미**  
   - iframe `src`에 `?theme=light` 또는 `?theme=dark`를 붙여서 로드합니다.  
   - 테마 전환 시 iframe이 해당 파라미가 포함된 URL로 다시 로드됩니다.  
   - **ML Auto Flow(및 DFA/Life) 앱에서**: 페이지 로드 시 `URLSearchParams`로 `theme` 값을 읽어, 해당 값에 맞춰 테마를 적용해 주세요.

2. **postMessage (선택)**  
   - 부모에서 테마 변경 시 iframe에 `postMessage`로 `{ type: "INSURE_AUTO_FLOW_THEME", theme: "light" | "dark" }`를 보냅니다.  
   - **ML Auto Flow 앱에서**: `window.addEventListener("message", (e) => { if (e.data?.type === "INSURE_AUTO_FLOW_THEME") { ... 테마 적용 } })` 를 구현하면, iframe 리로드 없이 즉시 테마가 바뀌게 할 수 있습니다.  
   - 수신 시 `e.origin`을 검사해 부모 도메인만 허용하는 것을 권장합니다.

둘 중 **URL 쿼리만** 적용해도 테마는 연동됩니다. postMessage는 리로드 없이 전환을 원할 때만 추가하면 됩니다.

---

## 추가 제안 (선택 적용)

1. **마지막 선택 앱 기억**
   - `localStorage`에 `lastSelectedAppId` 저장 후 다음 방문 시 해당 앱 자동 선택.
   - 사용성이 좋아짐.

2. **모바일 대응**
   - 좌측 메뉴가 좁을 때: 상단 탭(ML Auto Flow | DFA Auto Flow | Life Matrix Flow) 또는 햄버거 메뉴로 앱 선택.
   - iframe 높이를 `100vh - 헤더 높이` 등으로 고정해 스크롤/레이아웃 깨짐 방지.

3. **로딩/에러 표시**
   - iframe 로드 중 스피너, 로드 실패 시 "앱을 불러올 수 없습니다" 메시지 + 새로고침 버튼.
   - `iframe.onload` / `iframe.onerror`로 처리 가능.

4. **앱 URL 설정**
   - `lib/apps-config.ts`에서 DFA / Life Matrix Flow 실제 배포 URL로 변경.
   - 환경 변수(`NEXT_PUBLIC_APP_ML_URL` 등)로 분리하면 환경별로 다른 URL 사용 가능.

5. **iframe 대안 (동일 도메인일 때)**
   - ML/DFA/Life가 같은 프로젝트의 라우트라면 iframe 대신 Next.js 라우트로 해당 페이지를 렌더링하면 SEO·공유·접근성에 유리함.

6. **새 탭 열기 옵션**
   - "새 탭에서 열기" 링크를 각 앱 버튼 옆에 두면, 전체 화면으로 쓰고 싶을 때 편함.

원하시는 항목만 골라 적용하시면 됩니다.
