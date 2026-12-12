# 포트폴리오 코딩 에이전트 지침

`AI/Project/portfolio`는 독립 Next.js 앱이다. 세션을 시작할 때 [공통 지침](../../AI-Workspace/AGENTS.md)과 [현재 범위](CONTEXT.md)를 확인한다. 현재 요청과 실제 브랜치를 대조하고 해당 작업에 필요한 원본만 연다. 이전 작업의 예시나 완료 보고를 새 요구사항으로 해석하지 않는다.

## 구현 요청을 받으면

짧은 화면 구현·수정 요청에도 [코드 작성 원칙](docs/conventions/coding-style.md#코드-작성-원칙)을 적용한다. 화면 변경에는 [웹 표준·접근성·반응형 검수](docs/conventions/screen-implementation.md)를 기본 적용한다. 확정 시안이 있으면 [시안 구현 루프](docs/conventions/screen-implementation.md#확정-시안-구현-루프)를 따른다. 한쪽 폭만 있어도 나머지 구간을 먼저 구현해 보여준다. 검토만 요청한 경우에는 코드를 변경하지 않는다.

## 작업별 원본

- 시안과 화면 구현은 [도구와 Figwright](docs/agent/tooling.md), [화면 구현 기준](docs/agent/implementation.md), [CSS](docs/conventions/css.md)를 따른다. 토큰 추출과 변환은 [디자인 토큰](docs/agent/design-tokens.md)에서 확인한다.
- 코드 변경 전 [폴더 구조](docs/conventions/folder-structure.md), [네이밍](docs/conventions/naming.md), [코딩 스타일](docs/conventions/coding-style.md)을 확인한다. API 연동이 필요하면 [API와 데이터](docs/conventions/api-and-data.md)를 읽는다. 필요한 기능에서만 서버 상태에 TanStack Query, 공유 UI 상태에 Zustand, 폼 검증에 React Hook Form과 Zod를 사용한다.
- 기존 스택과 잠금 파일을 유지한다. Next.js API는 설치 버전의 `node_modules/next/dist/docs/`에서 확인한다. Server Component를 기본으로 두고 이벤트·브라우저 API가 필요한 경계에만 `"use client"`를 붙인다.
- 기능 구현 전 [프로젝트 시작 흐름](docs/setup-flow.md)에 따라 기존 부품과 라이브러리를 검토하고 해당 기능 기록에 흐름과 선택 이유를 남긴다. [실행·검증 명령](README.md#검증)을 실행하고 변경한 화면의 실패 상태와 접근성·반응형을 확인한다. 이슈·커밋·PR은 [Git과 CI](docs/conventions/git-workflow.md)를 따른다.

## 지침 변경

반복 요청은 [지침과 작업 기록](../../AI-Workspace/AGENTS.md#지침과-작업-기록)을 따른다. 공통 원본에 접근할 수 없는 경우에도 개별 작업 지시는 제외하고, 같은 작업 방식에 대한 요청을 두 번 이상 확인한 경우에만 현재 기준과 변경안을 한 줄로 제안한다. 사용자가 직접 요청하거나 승인한 지침 변경만 담당 문서 한 곳에 반영한다.

작업별 요구와 검증은 해당 이슈·PR 또는 기능 기록에서 관리한다. 재개 지점이 달라졌을 때만 [현재 범위](CONTEXT.md)의 해당 항목을 교체한다. 마감 전에 이번 변경분에 작업 일지나 중복 지침이 섞이지 않았는지 확인한다.
