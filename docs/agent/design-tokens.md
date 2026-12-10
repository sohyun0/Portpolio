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
| Token storage location  | 초기 제안은 화면에 입력한 `tokens/design-token.json` 단일 파일이다.                                                                               |
| Personal Access Token   | Fine-grained PAT를 사용할 때 `Portpolio`만 선택한다. 읽기에는 `Contents: Read`를, 플러그인에서 푸시할 때는 `Contents: Read and write`를 사용한다. |
| Base URL                | GitHub.com이므로 비워 둔다.                                                                                                                       |

2026-12-11 확인 결과, GitHub의 기본 브랜치 설정은 `main`이지만 원격 브랜치 목록이 비어 있고 `main` 커밋 조회는 `Git Repository is empty`를 반환했다. `List branches` 오류를 조사할 때는 `Repository` 값부터 확인하고, 원격 첫 커밋과 대상 브랜치의 존재 여부를 대조한다. 토큰의 쓰기 권한은 실제 푸시에서 확인한다. 대상 파일에 기존 데이터가 있으면 초기 동기화 화면에서 차이를 확인한 뒤 동기화 방향을 결정한다. [Tokens Studio GitHub 연결 공식 가이드](https://docs.tokens.studio/token-storage/remote/sync-git-github) · [GitHub 브랜치 기준](https://docs.github.com/en/pull-requests/reference/branches)

## 코드에 연결하는 방식

GitHub JSON을 버전 관리할 원본으로 삼고, 실제 값과 모드 구조를 확인한 뒤 웹용 CSS로 변환한다. 앱과 Storybook이 같은 CSS를 가져다 쓰도록 한다. 컬러는 CSS 변수로, 텍스트 스타일은 관련 속성을 묶어, 그림자는 CSS `box-shadow`로 사용한다. 변환 도구와 Tailwind 연결 방식은 실제 JSON을 확보한 뒤 결정한다. [Tokens Studio 토큰 변환 문서](https://docs.tokens.studio/transform-tokens/style-dictionary)
