# PORTFOLIO-02 · 디자인 토큰 동기화

**설계일** · 2026-12-11

**현재 단계** · 로컬 구현과 검증 완료, GitHub 초기 반영

**요구** · Figma 변경을 Tokens Studio에서 GitHub `design`으로 푸시하면 포트폴리오와 Storybook이 사용하는 CSS를 재생성하고 `develop`으로 반영할 PR을 준비한다.

## 구현 흐름

```mermaid
flowchart TD
  F["Tokens Studio에서 design에 푸시"] --> J["Tokens Studio JSON"]
  J --> V{"토큰 구조와 참조 유효?"}
  V -->|실패| R["변환 오류 보고"]
  V -->|통과| C["Tailwind v4용 CSS 생성"]
  C --> P["develop 대상 PR"]
  P --> M["병합 후 앱과 Storybook 반영"]
```

두 예제의 JSON 변환·동기화 흐름을 적용한다. 현재 프로젝트가 Tailwind v4를 사용하므로 생성 경계는 `tailwind.config.js` 대신 CSS의 `@theme`과 `@utility`를 사용한다. 공통 디자인 토큰 구조를 적용하고, 실제 내보내기 형식에 맞는 작은 변환 스크립트와 CI 검증으로 이름 중복, 참조 누락·순환, CSS 재현성을 확인한다. [Tailwind 테마 문서](https://tailwindcss.com/docs/theme)

## 원본과 변환 결과

2026-12-11의 사용자 내보내기는 두 세트가 각각 `Mode 1`을 사용하며 `$themes`는 비어 있다. 단일 GitHub 파일에 세트 구성과 참조를 보존했다. 수집된 161개 토큰에서 컬러 65개, 텍스트 스타일 25개, 그림자 6개를 CSS로 노출했다. 나머지는 복합 텍스트 스타일이 참조하는 입력이다.

## 확인한 결과

| 검사            | 결과                                                                                                                                                                                                                                |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| JSON 비교       | 내보낸 세트 및 메타데이터와 단일 JSON의 내용이 일치했다.                                                                                                                                                                            |
| 변환 검증       | 실제 팔레트의 `primary-blue.500`을 바꾸자 CSS 값만 바뀌고 `primary.default` 참조가 보존됐다. 중복된 Figma Web 이름을 가진 두 테두리 변수는 별도 이름으로 생성됐다.                                                                  |
| 실패와 재실행   | 누락·순환 참조가 각각 실패하고 이전 CSS가 보존됐다. 임시 Git 저장소에서 CSS 갱신 커밋과 변경 없는 재실행을 확인했다. PR 명령은 모의 `gh`로 테스트해 열린 PR이 있으면 새 PR을 만들지 않음을 확인했다.                                |
| 빌드            | `npm run lint`, `npm run typecheck`, `npm run format:check`, `npm run tokens:check`, `npm run build -- --webpack`, `npm run build-storybook` 통과. Next.js와 Storybook CSS 산출물에서 같은 `text-text-primary` 유틸리티가 생성됐다. |
| 브라우저 테스트 | `npm test`의 로컬 포트 바인딩이 `EPERM`으로 거부됐다.                                                                                                                                                                               |
| 원격 실행       | 토큰 구현 착수 시 GitHub `design`에는 초기 세팅 커밋만 있었다. [초기 반영과 원격 권한](../agent/design-tokens.md#깃허브-액션)을 적용한 뒤 실제 Tokens Studio 푸시와 PR 생성을 확인한다.                                             |
