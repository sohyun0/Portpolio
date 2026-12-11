# PORTFOLIO-04 · 공통 컴포넌트

**이슈** · [#5 공통 컴포넌트 구현](https://github.com/sohyun0/Portpolio/issues/5)  
**시안** · Figma `2026 포트폴리오` / `포트폴리오 작업 공간` / `공통 컴포넌트` (`312:23748`)

## 사용 흐름

```mermaid
flowchart TD
  Read["공통 컴포넌트 선택"] --> State["문구·아이콘·상태 전달"]
  State --> Render["공통 토큰으로 렌더링"]
  Render --> Interaction{"사용자 조작"}
  Interaction -->|필터| Select["선택 값 변경"]
  Interaction -->|검색| Search["상위 폼에 제출"]
  Interaction -->|버튼·링크| Action["전달된 동작 실행"]
```

## 시안과 구현 대응

| Figma 항목                         | 구현                                                |
| ---------------------------------- | --------------------------------------------------- |
| Button / Button Text / Button Top  | `Button`, `IconButton`, `TextButton`, `TopButton`   |
| Link / logo / icon                 | `ContactLink`, `Logo`, `Icon` 및 Figma의 GitHub SVG |
| Filter / filter-group / Tab-filter | `Filter`, `FilterGroup`, `TabFilter`                |
| search bar / Tab-search / counter  | `SearchBar`, `TabSearch`, `Counter`                 |
| tag / badge / shadow               | `Tag`, `Badge`, 디자인 토큰 Storybook의 그림자      |

검색 버튼은 상위 폼을 제출하며 실제 검색 로직은 사용하는 화면에서 전달한다. 상단 버튼의 스크롤 동작은 페이지 조합에서 전달하며 애니메이션은 페이지 구현 전 논의한다. 선택 필터는 현재 값과 변경 함수를 받아 화면에서 상태를 관리한다. 좁은 화면에서는 필터가 줄바꿈한다.

## 확인과 남은 사항

- 정적 Storybook에서 필터 선택 상태 전환과 연락처 링크·GitHub 아이콘 렌더링을 확인했다.
- Storybook 상호작용 테스트에 묶음 필터 선택 전환을 추가했다.
- `design` 브랜치에서 현재 토큰 JSON을 유지한 채 Outfit 생성기를 갱신하고 토큰 생성·검증을 통과했다 (`5f690c3`).
- 전체 시안의 픽셀 단위 비교, 모든 화면 폭의 반응형·키보드 검수, 외부 폰트의 실사용 환경 다운로드는 추가 확인이 필요하다.

## 리뷰 반영과 접근성

- CodeRabbit의 버튼 단위 테스트 요청을 반영하고 기본·제출 버튼, 접근성 속성, 아이콘 순서, 외부·내부 링크 출력을 검증한다.
- SUIT는 공통 CSS의 `@font-face`, Outfit은 앱의 `next/font/google`과 Storybook의 Google Fonts 연결을 사용한다. 리뷰는 이 연결을 추가하기 전 커밋을 기준으로 한다.
- Button은 동작, 외부 이동, 내부 이동을 각각 button, a, Next.js Link로 렌더링한다. 링크에는 버튼의 disabled를 지원하지 않는다.
- Storybook 전역 Autodocs와 접근성 검사를 활성화한다. 자동 검사는 모든 접근성 문제를 보장하지 않으므로 키보드와 시안 확인을 함께 진행한다.
- 필터 묶음의 선택되지 않은 텍스트는 Figma의 gray-500과 gray-100 배경 조합이 3.47:1로 부족해, 접근성 확보를 위해 gray-600으로 조정했다.
