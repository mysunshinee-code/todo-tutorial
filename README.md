# Todo Tutorial

[Claude Code Playbook](https://docs.claude-hunt.com) 강의에서 작은 할 일 앱을 직접 만들어 보며 Claude Code 쓰는 법을 배우는 연습용 저장소입니다.

## 관련 링크

- 강의 본문: https://docs.claude-hunt.com
- 수강생 결과물 공유: https://claude-hunt.com

## 기술 스택

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS v4
- shadcn/ui (radix-maia 스타일, taupe 베이스)
- TypeScript / ESLint / Prettier
- 패키지 매니저: bun 1.3.6

## 시작하기

처음 받은 컴퓨터에서 아래 순서대로 따라 하면 앱이 실행됩니다.

### 1. 필요한 프로그램 설치

| 프로그램 | 버전                 | 확인 명령       |
| -------- | -------------------- | --------------- |
| Git      | 아무 버전            | `git --version` |
| Node.js  | 20.9 이상 (LTS 권장) | `node -v`       |
| bun      | 1.3.6 이상           | `bun -v`        |

- Node.js: [nodejs.org](https://nodejs.org)에서 LTS 버전을 설치합니다. 명령은 bun으로 실행하지만, Next.js 개발 서버와 빌드는 Node.js 위에서 돌아가므로 Node.js도 꼭 있어야 합니다.
- bun: 운영체제에 맞는 명령으로 설치한 뒤 **터미널을 새로 열어** `bun -v`가 나오는지 확인합니다.

  ```bash
  # macOS / Linux
  curl -fsSL https://bun.sh/install | bash
  ```

  ```powershell
  # Windows (PowerShell)
  powershell -c "irm bun.sh/install.ps1 | iex"
  ```

### 2. 저장소 받기

```bash
git clone https://github.com/mysunshinee-code/todo-tutorial.git
cd todo-tutorial
```

### 3. 의존성 설치

```bash
bun install
```

`bun.lock`에 적힌 버전 그대로 패키지가 설치됩니다. 따로 만들어야 하는 환경 변수(`.env`) 파일은 없습니다.

### 4. 개발 서버 실행

```bash
bun dev
```

터미널에 `✓ Ready`가 나오면 브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다. "오늘의 할 일" 화면이 보이면 성공입니다. 서버를 끌 때는 터미널에서 `Ctrl + C`를 누릅니다.

> 3000 포트를 다른 프로그램이 쓰고 있으면 `Port 3000 is in use ... using available port 3001 instead.`처럼 다른 포트로 자동으로 열립니다. 이때는 터미널의 `- Local:` 줄에 나온 주소로 접속하세요.

### 5. 잘 받았는지 확인 (선택)

```bash
bun run test       # 테스트 실행 (Vitest)
bun run lint       # ESLint 검사
bun run typecheck  # 타입 검사 (tsc --noEmit)
```

세 명령이 모두 오류 없이 끝나면 준비가 끝난 것입니다.

### 그 밖의 스크립트

```bash
bun run test:watch # 파일을 고칠 때마다 테스트 다시 실행
bun run build      # 프로덕션 빌드
bun run start      # 빌드 결과 실행 (먼저 build 필요, 기본 포트 3000)
bun run start -- -p 3001  # 3000 포트가 사용 중일 때 다른 포트로 실행
bun run format     # Prettier로 .ts/.tsx 파일 포맷팅 (파일을 직접 고침)
```

## 레슨별 시작 브랜치

레슨마다 시작 시점의 코드를 `lesson/<레슨 이름>` 브랜치로 제공합니다. 레슨 본문이 안내하는 브랜치로 바꾼 뒤 따라가세요.

```shell
git checkout lesson/claude-md
```

## 컴포넌트 추가

shadcn/ui 컴포넌트는 다음과 같이 추가합니다.

```bash
bunx --bun shadcn@latest add button
```

`components/ui` 디렉토리에 컴포넌트가 추가됩니다.

## 컴포넌트 사용

```tsx
import { Button } from "@/components/ui/button";
```
