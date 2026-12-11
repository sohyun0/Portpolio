# PORTFOLIO-03 · 디자인 토큰 Storybook

**현재 단계** · 구현

**이슈** · [#4 디자인 토큰 Storybook 구축](https://github.com/sohyun0/Portpolio/issues/4)

**작업 범위** · 실제 토큰을 Storybook에서 색상·타이포그래피·그림자로 확인하고, 토큰 이름과 사용 예시를 표시한다.

```mermaid
flowchart TD
  Open["Storybook 토큰 화면"] --> Source["토큰 JSON과 생성 CSS 읽기"]
  Source --> View["색상·타이포그래피·그림자 표시"]
  View --> Update{"토큰이 변경되었나?"}
  Update -->|예| Build["CSS 재생성 후 화면 갱신"]
  Update -->|아니요| Read["토큰 이름과 사용 예시 확인"]
```

기존 JSON과 생성 CSS를 재사용한다. 기존 앱의 CSS를 Storybook에서 가져오며, Figma 파일과 토큰의 대응은 시안과 대조한다.
