# 포트폴리오 디자인 토큰

## 추출 범위

| Figma 원본              | Tokens Studio에서 가져올 대상          | 검토할 내용                                                                                                                      |
| ----------------------- | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Variables의 컬러 컬렉션 | `Import Variables` → `Color Variables` | 컬렉션·모드별 값, 투명도, 변수 간 참조가 유지됐는지 확인한다.                                                                    |
| Text Styles             | `Import Styles` → `Text Styles`        | 글꼴, 굵기, 크기, 행간·자간이 들어간 `typography` 복합 토큰을 확인한다.                                                          |
| Effect Styles의 그림자  | `Import Styles` → `Shadows`            | `boxShadow`의 방향, 색상과 투명도, 인셋 여부, 여러 그림자 레이어의 순서를 확인한다. 블러처럼 그림자 외의 효과는 별도로 확인한다. |

토큰화는 기존 Figma 시안에서 시작한다. 컬러 변수를 먼저 가져오고 텍스트와 그림자 스타일을 이어서 가져온다. 스타일 안에서 변수를 참조한 관계는 자동으로 복원되지 않을 수 있으므로, 실제 Figma 정의와 대조해 필요한 참조를 연결한다. 처음에는 플러그인에서 가져오기 결과와 차이를 검토하고 GitHub에 토큰을 저장한다. [Figma 가져오기 가이드](https://docs.tokens.studio/figma/import/) · [스타일 가져오기와 변수 참조](https://docs.tokens.studio/figma/import/styles)

## GitHub 연결

| Tokens Studio 필드      | 값                                                                                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Repository (owner/repo) | `sohyun0/Portpolio`                                                                                                                               |
| Branch                  | `design` · 최초 `main` 커밋에서 파생한다.                                                                                                         |
| Token storage location  | `tokens/design-token.json` 단일 파일.                                                                                                             |
| Personal Access Token   | Fine-grained PAT를 사용할 때 `Portpolio`만 선택한다. 읽기에는 `Contents: Read`를, 플러그인에서 푸시할 때는 `Contents: Read and write`를 사용한다. |
| Base URL                | GitHub.com이므로 비워 둔다.                                                                                                                       |

`List branches` 오류는 `Repository` 값과 원격 `design` 존재 여부부터 확인한다. 동기화 대상에 토큰이 있으면 변경 목록을 보고 방향을 결정한다. [Tokens Studio GitHub 연결 공식 가이드](https://docs.tokens.studio/token-storage/remote/sync-git-github)

`Repository rule violations found: Changes must be made through a pull request`가 표시되면 **Settings → Rulesets → Target branches**에서 `design`이 PR 필수 규칙의 대상인지 확인한다. Tokens Studio와 CSS 생성 워크플로는 `design`에 일반 푸시하고, `develop`은 그 변경을 PR로 받는다. [GitHub 브랜치 규칙](https://github.com/sohyun0/Portpolio/settings/rules)

## 코드에 연결하는 방식

Figma 내보내기의 `Global`, `Portfolio / Primitives/Mode 1`, `Portfolio / Semantic/Mode 1`을 하나의 Tokens Studio JSON에 보존한다. `Primitives`는 직접 지정한 값, `Semantic`은 목적별 참조다. 두 세트 모두 현재 `Mode 1`을 사용한다. 추가 모드가 들어오면 웹의 테마 적용 규칙을 먼저 결정하고 변환을 확장한다.

`npm run tokens:build`는 그룹 경로를 CSS 이름으로 바꾸고 토큰 참조를 확인해 `src/shared/styles/design-tokens.css`를 생성한다. `npm run tokens:check`는 원본과 생성 파일의 일치 여부를 검사한다. 생성 파일은 직접 수정하지 않는다. 앱과 Storybook은 같은 전역 CSS에서 가져온다.

| 값 종류       | 사용 예                                                                                                   |
| ------------- | --------------------------------------------------------------------------------------------------------- |
| 컬러          | `text-text-primary`, `bg-surface-canvas`, `border-border-strong`                                          |
| 텍스트 스타일 | `type-heading-xl`, `type-body-m`. `--type-paragraph-spacing`은 여러 문단의 간격을 줄 요소에서 쓸 수 있다. |
| 그림자        | `shadow-soft`, `shadow-mock-up-default`                                                                   |

예를 들어 `primary.default`는 `primary-blue.500`을 참조하고, CSS에서도 `--color-primary-default: var(--portfolio-primary-blue-500)`으로 관계를 보존한다. Tailwind에서 `bg-primary-default`로 쓴다. `border.default`와 `border.strong`의 Figma Web 코드 이름이 같아 CSS 이름은 토큰 경로에서 각각 생성한다. 글꼴 토큰에는 이름과 굵기가 들어 있다. 실제 폰트 로딩은 폰트 파일 또는 웹폰트를 연결하는 작업에서 설정한다.

## 깃허브 액션

1. 최초 설정은 변환 코드와 워크플로가 들어 있는 변경을 `develop`에 반영하고, 같은 변경을 `design`에도 반영한다. `design`에 워크플로가 있어야 해당 브랜치의 토큰 푸시를 감지한다.
2. Figma에서 Variables나 Styles를 고쳤으면 Tokens Studio에서 해당 항목을 다시 가져온다. Tokens Studio에서 토큰을 고쳤다면 가져오기는 생략한다. 그다음 플러그인에서 변경 내용을 확인하고 `design`에 푸시한다. 커밋 메시지는 `chore: #0 포트폴리오 디자인 토큰의 변경 사항을 반영함` 형식을 따른다. [Tokens Studio 푸시 안내](https://docs.tokens.studio/token-storage/remote-push-pull-changes)
3. GitHub Actions가 토큰을 검증하고, 생성 CSS가 바뀌면 `design`에 갱신 커밋을 만든다. `develop`에 반영할 토큰 변경이 있으면 기존 PR을 사용하거나 PR을 생성한다. `develop`에 병합한 빌드에서 앱과 Storybook에 반영되며 프로덕션은 기존 `develop` → `main` 릴리스 흐름을 따른다.

자동 PR을 쓰려면 GitHub 저장소의 **Settings → Actions → General → Allow GitHub Actions to create and approve pull requests**가 활성화되어 있어야 한다. 워크플로가 만든 PR의 기존 CI 실행에 GitHub가 승인을 표시하면 PR에서 승인한다. 워크플로는 PR을 승인하거나 병합하지 않는다. [GitHub Actions 권한 설정](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository) · [GITHUB_TOKEN 이벤트 동작](https://docs.github.com/en/actions/concepts/security/github_token)
