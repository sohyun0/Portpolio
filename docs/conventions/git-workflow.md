# Git / 브랜치 / 커밋 / PR / CI 컨벤션

## 1. 브랜치 전략 & 네이밍

```
main      # 배포 브랜치 (GitHub 기본 브랜치)
develop   # 개발 통합 브랜치
design    # 디자인 토큰 동기화 브랜치
```

- 작업 브랜치는 `develop`에서 파생하고, 작업 완료 후 `develop`으로 PR을 올린다. 디자인 토큰 동기화는 `design`에서 `develop`으로 직접 PR을 올린다. [디자인 토큰 동기화](../agent/design-tokens.md#깃허브-액션)
- `release/*`, `hotfix/*` 브랜치는 추후 필요할 때 도입한다.

### 브랜치 네이밍 규칙

형식: `{기능종류}/#{이슈번호}-{작업설명}`

- `feature`는 약어 `feat`로 사용 가능하다.
- 작업 설명은 영문 소문자 `kebab-case`로 작성한다.

```
feature/#10-ci-workflow
feat/#12-note-editor
fix/#15-empty-note-crash
refactor/#18-query-key-structure
chore/#20-storybook-config
```

### 병합(Merge) 방식

| PR 방향                 | 기본 병합 방식            | 이유                                                              |
| ----------------------- | ------------------------- | ----------------------------------------------------------------- |
| 작업 브랜치 → `develop` | **Create a merge commit** | 작업 중 만든 목적별 커밋과 PR의 병합 지점을 모두 보존한다.        |
| `develop` → `main`      | **Create a merge commit** | 배포 단위와 두 브랜치가 합쳐진 시점을 히스토리에 명확하게 남긴다. |

- 모든 PR은 기본적으로 **Create a merge commit**으로 병합한다.
- 독립 저장소의 GitHub Ruleset에는 작업 흐름의 유연성을 위해 **Squash and merge**도 허용한다. 다만 여러 커밋을 하나로 정리해야 하는 예외 상황에서만 선택하고, PR 본문 `변경 내용`에 Squash를 선택한 이유를 적는다.
- **Rebase and merge**는 허용하지 않는다. 브랜치에서 작업한 이력을 보존하고, 강제 푸시가 필요한 상황을 만들지 않기 위해서다.

## 2. 커밋 메시지 컨벤션

형식: `타입: #이슈번호 한글 설명`

```
fix: #15 aa 기능에 대해서 xx 버그가 발생하여 bb 로 수정함
refactor: #10 노트 상세 조회 쿼리 키 구조를 상수 객체로 분리함
feat: #12 항목 작성 폼 컴포넌트와 유효성 검사 로직을 추가함
```

연결할 이슈가 없는 최초 커밋과 토큰 동기화에서는 `#0`을 사용한다.

### 핵심 규칙 (`husky` + `commitlint` 자동 검사)

1. **프리픽스(타입)는 영어 소문자**만 사용한다 (`feat`, `fix`, `ui`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`, `build`, `ci`, `asset`, `deploy`, `revert`).
2. **설명 맨 앞에 `#이슈번호`를 포함**한다. (예: `refactor: #10 ...`)
3. **설명은 반드시 한글로 작성**하며, 간결하게 줄이지 않고 **무엇을 왜 어떻게 수정했는지 15자 이상 길게 풀어서** 작성한다.
4. 본문(두 번째 문단 이후) 줄 길이 제한은 없으므로 필요한 배경을 자세히 적는다.

## 3. 이슈 & PR 컨벤션

### 큰 작업 단위의 이슈 관리

- 컴포넌트 구축, 메인 페이지, 개별 프로젝트 상세 페이지처럼 독립적인 결과와 완료 조건이 있는 큰 작업을 시작할 때 에이전트가 GitHub 이슈를 생성한다. 사용자가 승인한 범위와 현재 자료를 기준으로 작성한다.
- 생성 전에 열린 이슈와 PR을 검색해 같은 작업이 있으면 기존 이슈를 이어서 사용한다. 자료가 아직 확인되지 않은 미래 작업은 실제 착수 시 생성한다.
- 이슈에는 작업 배경·범위, 체크리스트, 완료 조건, 확인한 Figma 프레임이나 자료 링크를 기록한다. 아직 확인하지 못한 사항은 미결로 표시하고 추측으로 채우지 않는다.
- 이슈 번호로 작업 브랜치를 만들고 커밋과 PR에 연결한다. 완료 전까지 작업 진행, 판단 변경, 검증 결과와 남은 사항을 이슈 본문 또는 필요한 경우 댓글에 갱신한다.
- 하나의 이슈에서 여러 PR이 필요하면 각 PR에는 `Related #이슈번호`를 사용한다. 최종 완료 PR에서만 `Closes #이슈번호`를 사용한다. 병합 후에도 작업이 남거나 검증이 보류되면 이슈를 열린 상태로 유지한다.
- 작성한 이슈와 PR에는 사용자가 나중에 작업 의도와 검증 근거를 이해할 수 있을 만큼 구체적인 내용을 남긴다.

- **이슈 템플릿 (`.github/ISSUE_TEMPLATE/`)**: 작업 성격에 맞춰 7가지 대분류 템플릿(`feat`, `ui`, `fix`, `refactor`, `chore`, `docs`, `test`)과 예외 작업용 `general` 템플릿을 사용한다. 일반 템플릿에 없는 예외 상황에서는 빈 Issue를 만들 수 있다. 템플릿의 라벨은 GitHub 저장소에 등록된 `labels.json` 기준 라벨과 일치해야 한다.
- **PR 제목**: `타입: #이슈번호 한글 설명` 형식을 사용하고, 설명은 `구성 반영`, `오류 수정`처럼 명사형으로 마무리한다. CI에서 PR 제목도 검사한다.
- **이슈 자동 연결**: GitHub는 PR 제목의 `#이슈번호`만으로는 이슈를 자동으로 닫아주지 않는다. 반드시 PR 본문(템플릿의 `## 관련 이슈` 영역)에 아래 키워드를 적어야 병합 시 자동 연결/종료된다.
  - 병합 시 이슈 자동 종료: `Closed #이슈번호` (또는 `Closes #10`, `Fixes #10`)
  - 단순 참조 연결(종료 안 함): `Related #이슈번호`
- `.github/PULL_REQUEST_TEMPLATE.md` 양식을 채워 작성한다.

## 4. CI / 배포 파이프라인

- 모든 검증은 `develop`, `main`으로 향하는 **PR 단계(GitHub Actions CI)에서 완료**하고, 배포 환경는 오직 배포만 담당한다.
- `.github/workflows/ci.yml` 검증 항목:
  1. `commitlint`: PR 내 커밋 메시지 및 PR 제목 컨벤션 검사
  2. `branch-flow`: `작업 브랜치 → develop`, `develop → main` 흐름과 브랜치 이름 검사
  3. `lint`: ESLint 검사 (폴더 간 의존 경계, `no-explicit-any` 등 포함)
  4. `typecheck`: `tsc --noEmit` 타입 검사
  5. `format`: Prettier 포맷 확인
  6. `test`: Vitest + Storybook 브라우저 테스트
  7. `build`: Next.js 프로덕션 빌드 확인
  8. `build-storybook`: Storybook 정적 빌드 확인
  9. `ci-success`: 위 검사가 모두 통과했는지 확인하는 최종 게이트

- CI는 PR에서 자동 실행된다. 초기 설정처럼 PR을 만들지 않는 상태에서도 GitHub Ruleset에 `CI 통과` 상태 검사를 등록해야 할 때는 Actions 화면에서 `workflow_dispatch`로 수동 실행할 수 있다. 수동 실행에서는 PR 전용 검사인 `commitlint`, `branch-flow`가 건너뛰어지고 나머지 품질 검사가 실행된다.

## 관련 문서

- [폴더 구조](./folder-structure.md)
- [네이밍 컨벤션](./naming.md)
- [코딩 스타일](./coding-style.md)
- [API / 데이터 컨벤션](./api-and-data.md)
- [컨벤션 목차](../../AGENTS.md)
