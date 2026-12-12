# 코딩 스타일 & 컴포넌트 컨벤션

## 코드 작성 원칙

### 구현 전 판단

1. 현재 요청에서 바꿀 동작과 유지할 동작을 구분한다. 확정 시안과 원고에서 화면 구성·상태·반응형 차이를 읽고 실제 라우트에서 데이터 원본, 컴포넌트, 스타일, 스토리와 테스트까지 따라간다. 이미 확인 가능한 값을 사용자에게 다시 묻지 않는다.
2. 기존 구현의 사용처와 공개 속성을 확인한다. 의미·동작·접근성이 같으면 그대로 쓰고, 차이가 크기나 강조 등 일관된 변형이면 기존 변형을 활용하거나 확장한다. 내용과 배치만 다르면 조합으로 해결한다. 서로 다른 동작을 수많은 조건으로 묶지 않는다.
3. 단순한 일회성 배치는 페이지에 둔다. 반복되는 구조나 독립적으로 검증할 동작은 기능 안에서 분리한다. 여러 기능에서 같은 책임으로 쓰이는 부분만 공용으로 옮긴다. 공용 코드를 바꾸면 기존 사용처와 기본값도 검증한다.
4. 기존 패턴으로 결정할 수 있는 구현 세부사항은 직접 처리한다. 시안끼리 충돌하거나 원고·제품 동작·공개 계약을 바꿔야 하면 영향과 추천안을 묶어 묻고, 독립된 작업은 계속한다. 확정 시안에 임의로 문구나 기능을 더하지 않는다.

### React와 데이터 흐름

- 화면은 데이터를 받아 표시하고 이벤트는 동작의 책임이 있는 곳으로 전달한다. 표시 문구와 반복 항목은 실제 데이터 원본에서 가져온다. 목록의 키는 정렬·필터 후에도 유지되는 식별자를 사용한다.
- 상태는 필요한 가장 가까운 컴포넌트가 소유한다. 여러 곳에서 함께 바뀌면 공통 부모로 올린다. 주소로 재현해야 하는 값은 URL을 기준으로 삼는다. 서버 응답을 전역 상태에 다시 복사하지 않는다.
- 필터 결과, 개수, 선택 여부는 원본에서 계산한다. 사용자 동작은 이벤트에서 처리하고 Effect는 외부 시스템 동기화에 사용한다. 구독·타이머는 해제하고 오래된 비동기 응답이 최신 결과를 덮지 않게 한다.
- 외부 데이터의 누락·오류를 경계에서 처리한다. 동시에 성립할 수 없는 상태는 TypeScript 유니온으로 구분한다. 타입 단언이나 임의의 기본값으로 계약 오류를 감추지 않는다.
- 실제 요청이 있을 때만 로딩·빈 결과·실패·재시도·성공을 구분한다. 저장 동작은 중복 제출과 실패 후 입력 보존을 확인한다. 정적 화면에는 불필요한 요청이나 상태 관리 도구를 추가하지 않는다.

### 화면과 검증

- 모든 화면에서 [웹 표준과 접근성](screen-implementation.md#웹-표준과-접근성), [반응형 검수](screen-implementation.md#반응형-검수)를 완료 조건으로 삼는다. [시안이 한쪽만 있을 때](screen-implementation.md#시안이-한쪽만-있을-때)는 제공된 방향에서 나머지 폭으로 확장한다.
- 프로젝트의 [CSS 컨벤션](css.md)과 [레이아웃·컴포넌트·에셋 기준](../agent/implementation.md)을 함께 적용한다.
- 데이터 변환은 단위 테스트, 상태 전환은 컴포넌트 테스트, 실제 이동과 레이아웃은 브라우저에서 확인한다. 변경 전 실패 사례와 기존 정상 경로를 다시 실행한다. 실행하지 못한 검증은 사유와 함께 구분한다.

## 1. 함수 작성 스타일

- **페이지 / 컴포넌트 함수**: 함수 선언문(`function Comp() {}`)을 사용한다.
- **그 외 모든 함수 (훅, 유틸리티, API, 핸들러 등)**: 화살표 함수(`const fn = () => {}`)를 사용한다.

```tsx
// 컴포넌트: 함수 선언문
export default function NoteCard({ title, isLocked }: NoteCardProps) {
  // 핸들러 / 내부 함수: 화살표 함수
  const handleCardClick = () => {
    // ...
  };

  return <article onClick={handleCardClick}>{title}</article>;
}

// 훅 / 유틸 / API: 화살표 함수
export const useNoteDetail = (noteId: string) => {
  // ...
};
```

## 2. TypeScript 규칙

- `tsconfig.json`의 **`strict: true`** 모드를 사용한다.
- **`any` 사용을 금지**한다 (`@typescript-eslint/no-explicit-any: "error"`). 타입을 알 수 없는 경우 `unknown`으로 받고 타입 가드로 좁혀서 사용한다.
- 객체 형태 정의는 **`interface`를 우선** 사용한다. `type`은 유니온(`|`), 교차(`&`), 유틸리티 타입 조합 시에만 사용한다.
- 컴포넌트의 **Props `interface`는 같은 파일, 컴포넌트 함수 바로 위에 선언**한다.
- 여러 곳에서 동일하게 반복 사용되는 타입은 `types/` 폴더(`features/<기능명>/types/` 또는 `shared/types/`)로 분리해 공유한다.
- 타입만 가져올 때는 반드시 `import type`을 사용한다 (`@typescript-eslint/consistent-type-imports`).

```tsx
interface NoteCardProps {
  title: string;
  isLocked?: boolean;
}

export default function NoteCard({ title, isLocked = false }: NoteCardProps) {
  // ...
}
```

## 3. 컴포넌트 구조

- `'use client'` 지시어는 필요한 경우 **파일 최상단 첫 줄**에만 작성한다.
- 컴포넌트는 **폴더 단위**로 관리한다:
  - `ComponentName/index.tsx` (컴포넌트 본체)
  - 스타일의 적용 범위와 단위는 [CSS 컨벤션](css.md)을 따른다.
  - `ComponentName/index.test.tsx` (테스트)
  - `ComponentName/index.stories.tsx` (Storybook 스토리)
- **Props destructuring은 함수 파라미터에서** 바로 수행한다.
- 중첩 삼항 연산자나 복잡한 조건부 렌더링 대신 **Early Return**을 우선 활용한다.

```tsx
"use client";

interface NoteListProps {
  notes: Note[];
  isLoading: boolean;
}

export default function NoteList({ notes, isLoading }: NoteListProps) {
  if (isLoading) {
    return <Skeleton />;
  }

  if (notes.length === 0) {
    return <EmptyState />;
  }

  return (
    <ul>
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} />
      ))}
    </ul>
  );
}
```

## 4. 가독성 규칙

- **매직 넘버 금지**: 의미 있는 숫자는 `UPPER_SNAKE_CASE` 상수로 선언해 사용한다.
  ```ts
  // Bad
  if (members.length >= 5) { ... }

  // Good
  const MAX_MEMBERS = 5;
  if (members.length >= MAX_MEMBERS) { ... }
  ```
- **복잡한 조건식 변수화**: 조건식이 길거나 논리 연산자가 섞이면 `is`/`has`로 시작하는 boolean 변수로 추출한다.
  ```ts
  // Bad
  if ((a && b) || c) { ... }

  // Good
  const isEligible = (a && b) || c;
  if (isEligible) { ... }
  ```

## 5. Import 순서 (`eslint-plugin-simple-import-sort` 자동 정렬)

그룹 사이에 빈 줄을 두고 아래 5단계 순서를 지킨다.
에디터 저장(`Ctrl+S` / `Cmd+S`) 및 커밋(`lint-staged`) 시 `eslint --fix`가 자동으로 이 순서대로 정렬한다.

1. **React / Next.js** (`react`, `next/*`)
2. **외부 라이브러리** (`@tanstack/*`, `zustand`, `zod`, `axios` 등)
3. **내부 모듈** (`@/features/*`, `@/shared/*` 등)
4. **상대 경로** (`./`, `../`)
5. **타입 import** (`import type ...`)

```tsx
import { useState } from "react";
import Image from "next/image";

import { useQuery } from "@tanstack/react-query";

import { Button } from "@/shared/components/Button";

import { getLabel } from "./labels";

import type { Note } from "../../types/notes";
```

## 관련 문서

- [폴더 구조](./folder-structure.md)
- [네이밍 컨벤션](./naming.md)
- [API / 데이터 컨벤션](./api-and-data.md)
- [컨벤션 목차](../../AGENTS.md)
