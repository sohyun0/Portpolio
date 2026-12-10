# 포트폴리오

`AI/Project/portfolio`에서 작업하는 Next.js 포트폴리오다. [AGENTS.md](AGENTS.md)에서 에이전트 지침을, [CONTEXT.md](CONTEXT.md)에서 현재 작업 단계를 확인할 수 있다.

## 실행

Node.js 24와 npm을 사용한다. `nvm`을 쓰는 환경에서는 설치된 버전에 `nvm use`로 전환한다.

```sh
npm ci
npm run dev
```

앱의 기본 주소는 [localhost:3000](http://localhost:3000)이다. 컴포넌트를 열려면 `npm run storybook`을 실행하고 [localhost:6006](http://localhost:6006)에 접속한다.

## 검증

```sh
npm run lint
npm run typecheck
npm run format:check
npx playwright install chromium
npm test
npm run build
npm run build-storybook
```

홈과 Storybook의 샘플 제목은 초기 세팅 검증에 사용한다. 스토리의 단언은 Vitest와 실제 Chromium에서 실행된다. 컴포넌트와 공개 이미지 경로는 [화면 구현 기준](docs/agent/implementation.md)을 따른다.

## Git과 배포

`npm run prepare`로 템플릿의 Husky 훅을 설치할 수 있다. GitHub에서 `develop` 또는 `main`을 대상으로 PR을 열면 [템플릿 CI](.github/workflows/ci.yml)가 적용된다.

배포 대상은 Vercel이다. 배포 단계에서 이 저장소를 연결하고 프로젝트 루트에 Next.js 프리셋과 Node.js 24를 사용한다. 기본 빌드 명령은 `npm run build`다. [Vercel Next.js 가이드](https://vercel.com/docs/frameworks/full-stack/nextjs)
