# 화면 구현 기준

## 시안과 레이아웃

- [Figwright 인계 절차](tooling.md#figwright-인계-절차)로 대상 노드를 확인하고 [확정 시안 구현 루프](../conventions/screen-implementation.md#확정-시안-구현-루프)를 따른다. [한쪽 시안 보완](../conventions/screen-implementation.md#시안이-한쪽만-있을-때)에서도 아래 프로젝트 설정을 우선한다.
- [공통 Container](../../src/shared/components/Container/style.module.css)의 최대 전체 폭은 90rem이다. 좌우 패딩은 기본 2.5rem, 64rem 이하 1.25rem, 36rem 이하 1rem이다. 기본 글꼴 16px 기준으로 1023·1024·1025px과 575·576·577px에서 전환을 확인한다. [Header](../../src/shared/layout/Header/style.module.css) 등 개별 요소는 자체 경계도 확인한다.
- 토큰·글꼴·단위·상태 스타일은 [CSS 컨벤션](../conventions/css.md)을 따른다. 긴 원고와 큰 이미지가 함께 놓이면 필요에 따라 `min-width: 0`, 유동 너비, 그리드·플렉스 줄바꿈을 적용한다.

## 컴포넌트와 Storybook

- 한 번만 쓰는 레이아웃은 별도 컴포넌트로 추출하지 않는다. 공용·기능 전용 부품의 위치는 [폴더 구조](../conventions/folder-structure.md)를 따른다.
- Header는 전역 루트 레이아웃에서 제공한다. Footer는 공유 레이아웃을 재사용하되 메인과 프로젝트 등 도메인별 페이지에서 필요한 변형을 선택한다. 페이지 구현은 재사용 컴포넌트 폴더 밖에 두고, 메인페이지 데이터는 기능의 constants에 모은다.
- [웹 표준과 접근성](../conventions/screen-implementation.md#웹-표준과-접근성)에 따라 스토리와 실제 페이지에서 키보드·포커스·스크린리더 동작을 확인한다.
- 공통 Button은 동작에는 button, 외부 주소에는 a, 내부 경로에는 Next.js Link를 사용한다. 링크에는 유효한 목적지를 제공하고 버튼 전용 속성을 전달하지 않는다.
- 재사용 컴포넌트마다 Storybook 스토리를 작성하고 기본적으로 Autodocs를 생성한다. 실제 디자인의 대표 상태와 배리언트를 재현하고 주요 상호작용을 테스트한다. 스토리와 페이지는 같은 컴포넌트를 가져다 쓴다.
- 애니메이션과 인터랙션은 적합하고 검증된 라이브러리를 우선 활용한다. 추가 요구는 설정과 확장으로 처리하고 충족할 수 없는 동작만 직접 구현한다. 시안에 없는 모션은 해당 화면에서 합의한 범위를 따른다.

## 공개 에셋

| 사용 범위             | 위치                            | URL 예시                               |
| --------------------- | ------------------------------- | -------------------------------------- |
| 한 곳에서만 사용      | `public/assets/pages/<페이지>/` | `/assets/pages/classcloud/refund.webp` |
| 두 곳 이상에서 재사용 | `public/assets/shared/`         | `/assets/shared/portfolio-mark.svg`    |

같은 파일을 추가 화면에서 사용하게 되면 공유 위치로 옮기고 참조를 함께 갱신한다. 앱과 Storybook은 같은 공개 경로를 사용한다. 파일명은 용도가 드러나는 소문자 케밥 케이스를 쓴다.
