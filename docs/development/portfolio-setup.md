# PORTFOLIO-01 · 프로젝트 기반 세팅

**현재 단계** · 기반 구성 완료, 환경 제약으로 일부 검증 보류

**마지막 실행** · 2026-12-11 · Node 24.22.1과 npm 11.19.1 환경에서 설치, 정적 앱 및 Storybook 산출물 확인

**다음 행동** · 1차 결과를 사용자가 확인한다. 로컬 포트와 Chromium 실행이 가능한 환경에서 기본 빌드와 브라우저 검증을 재실행한다.

## 1. 작업 범위와 선택한 스킬

- 1차 완료 조건은 새 작업 경로에서 `npm ci`로 의존성을 설치하고, 템플릿 홈과 샘플 컴포넌트가 앱·Storybook에서 실행되며 템플릿의 품질 검사가 통과하는 것이다.
- `ponytail`을 적용해 기존 Next.js 앱, 컴포넌트, Storybook·Vitest·Playwright와 CI 구성으로 시작한다. `verification-before-completion`을 적용해 검사를 실행한 작업 사본과 결과를 기록한다.
- 2차 화면 작업에 사용할 스킬과 Figwright 호출 기준은 [프로젝트 지침](../../AGENTS.md)에 둔다.

## 2. 작업 흐름

```mermaid
flowchart TD
  Start["공통 지침 확인"] --> Copy["프론트엔드 템플릿 복사"]
  Copy --> Install["잠금 파일로 설치"]
  Install --> Verify["앱·Storybook 실행과 품질 검사"]
  Verify --> Result{"검사 통과?"}
  Result -->|실패| Fix["실패 원인 확인과 수정"]
  Fix --> Install
  Result -->|통과| Review["1차 세팅 사용자 확인"]
  Review -->|확인 후| Design["Figwright로 구현할 프레임 확인"]
```

## 3. 구성 선택

| 결정                                    | 근거                                                                                                                              |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `AI/Project/portfolio`를 앱 루트로 사용 | 요청된 경로에서 `templates/frontend`의 설정과 앱을 직접 사용한다. 공통 생성기는 `AI-Workspace/projects/<id>/frontend`에 생성한다. |
| Next.js App Router와 템플릿 잠금 파일   | 공통 스택과 테스트·문서 구성을 그대로 재사용한다. 완성된 콘텐츠와 공개 에셋은 앱에서 관리한다.                                    |
| Next.js 기본 빌드, Vercel 대상          | `npm run build`를 배포 기준으로 확인한다. Vercel 프로젝트·배포는 화면 구현 이후에 진행한다.                                       |

## 4. 실제 진입점

| 확인 대상                      | 위치                                                                                              |
| ------------------------------ | ------------------------------------------------------------------------------------------------- |
| 앱 홈                          | `src/app/page.tsx` → `src/shared/components/PageHeading/index.tsx`                                |
| 컴포넌트 스토리와 테스트       | `.storybook/main.ts` → `src/shared/components/PageHeading/index.stories.tsx` → `vitest.config.ts` |
| 로컬 명령과 에이전트 작업 기준 | [README](../../README.md) · [AGENTS](../../AGENTS.md) · [CONTEXT](../../CONTEXT.md)               |

## 5. 검증 기록

| 확인 항목                               | 실행과 관찰                                                                                                                                                                                                                      | 판정      |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| 템플릿 잠금 파일과 설치                 | 공식 레지스트리 DNS 조회가 실패했다. 기존 캐시 두 곳에서 현재 환경에 필요한 tarball을 무결성 해시로 대조해 임시 캐시에 모은 뒤 `npm ci --offline`을 실행했다. 648개 패키지 설치 완료. 원본의 의존성과 잠금 파일 버전은 유지했다. | 통과      |
| 공통 검사                               | `npm run lint`, `npm run typecheck`, `npm run format:check` 성공.                                                                                                                                                                | 통과      |
| 기본 Next.js 빌드                       | `npm run build`에서 Turbopack의 PostCSS 처리 중 내부 포트 개설이 `EPERM`으로 거부됐다. 별도 소켓 검사에서 IPv4·IPv6 루프백 포트 개설도 거부됐다.                                                                                 | 환경 제약 |
| Next.js 정적 홈                         | `npm run build -- --webpack` 성공. 생성된 `/`의 HTML에서 `<h1>프로젝트 홈</h1>`을 확인했다. 기본 빌드 설정은 템플릿과 같다.                                                                                                      | 통과      |
| Storybook 정적 빌드                     | `npm run build-storybook` 성공. `shared-components-pageheading--default`가 등록됐고 두 공개 에셋 디렉터리가 빌드 산출물에 복사됐다.                                                                                              | 통과      |
| Storybook 브라우저 테스트와 라이브 화면 | `npm test`에서 Vitest 브라우저 서버 포트 개설이 `EPERM`으로 거부됐다. Chromium 단독 실행도 macOS 권한 오류로 종료됐다. 앱과 Storybook을 서버로 띄우는 브라우저 검증은 포트 사용이 가능한 환경에서 실행할 수 있다.                | 보류      |
| 로컬 Git                                | `main`으로 초기화했고 npm 설치 과정에서 Husky 경로를 설정했다.                                                                                                                                                                   | 확인      |

## 6. 배포와 인계

빌드·배포 진입점은 [시작 방법](../../README.md#git과-배포)을 따른다. 이 기록의 범위는 1차 로컬 세팅이며, Figwright를 통한 실제 프레임 대조는 [2차 화면 구현](../../CONTEXT.md)의 첫 작업이다.
