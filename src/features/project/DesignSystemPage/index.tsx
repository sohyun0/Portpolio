import Image from "next/image";

import { Tag } from "@/shared/components/Tag";
import { Footer } from "@/shared/layout/Footer";

import { Breadcrumb } from "../components/Breadcrumb";
import { Caption } from "../components/Caption";
import { Carousel } from "../components/Carousel";
import { Closing } from "../components/Closing";
import { DescriptionCard } from "../components/DescriptionCard";
import { ProjectInformationSection } from "../components/ProjectInformationSection";
import { ProjectTable } from "../components/ProjectTable";
import { ProjectTitle } from "../components/ProjectTitle";
import { Step } from "../components/Step";
import { ProjectPageShell } from "../ProjectPageShell";
import styles from "./style.module.css";

const asset = "/assets/pages/design-system/";

export function DesignSystemPage() {
  const intro = (
    <>
      <div>
        <Breadcrumb href="/#project" />
        <ProjectTitle
          title="TCK Design System"
          description="개발자가 예제를 보고 관리자 화면을 직접 구성할 수 있도록 공통 UI와 사용 가이드를 만들었습니다."
        />
      </div>
      <div>
        <ProjectInformationSection
          align="row"
          items={[
            { label: "기간", value: "2023.07 ~ 09" },
            { label: "프로젝트 인원", value: "디자인 2 · 퍼블리셔 1" },
            { label: "퍼블리싱 기여도", value: "100%" },
            { label: "사용 기술", value: "HTML · SCSS · JavaScript" },
          ]}
        />
        <div className={styles.summary}>
          <div>
            <h2 className="type-heading-xxs">핵심 기여</h2>
            <p>
              <strong>Type A·B 구조 설계와 단독 구현</strong>
              <br />두 디자이너의 시안을 HTML·SCSS·JavaScript로 구현
            </p>
            <p>
              <strong>개발자와 퍼블리셔를 위한 사용 가이드</strong>
              <br />
              동작·상태·적용 예제를 정리해 퍼블리셔도 공통 UI를 재사용할 수 있게
              안내
            </p>
            <p>
              <strong>기능 기준으로 SCSS 재정리</strong>
              <br />
              수정할 파일을 컴포넌트 이름으로 바로 찾도록 구조 변경
            </p>
          </div>
          <div>
            <h2 className="type-heading-xxs">실제 활용</h2>
            <p>
              <strong className={styles.highlight}>개발자</strong>
              <br />
              가이드의 마크업으로 관리자 기본 화면 직접 구성
            </p>
            <p>
              <strong className={styles.highlight}>퍼블리셔</strong>
              <br />
              기본 UI를 재사용해 초기 구축 부담 완화
            </p>
            <p className={styles.summaryExample}>
              <strong>인사이트포럼 · 발표용 세션 준비 기간 1주</strong>
              <br />
              기존 공통 UI 코드를 가져와 프로젝트 시안에 맞게 적용
            </p>
          </div>
        </div>
      </div>
      <Carousel
        label="디자인 시스템 소개 이미지"
        slides={[
          {
            id: "cover",
            file: "banner-01.png",
            alt: "TCK 디자인 시스템 관리자 화면 공통 UI 가이드",
          },
          {
            id: "aicc",
            file: "banner-02.png",
            alt: "Type A를 활용한 신세계 AICC 관리자 화면",
          },
          {
            id: "classcloud",
            file: "banner-03.png",
            alt: "Type B를 활용한 ClassCloud 수강생 화면",
          },
          {
            id: "forum",
            file: "banner-04.png",
            alt: "Type A를 활용한 인사이트포럼 솔루션 화면",
          },
        ].map(({ id, file, alt }) => ({
          id,
          content: (
            <Image
              src={`${asset}${file}`}
              alt={alt}
              width={1360}
              height={500}
              className={styles.image}
            />
          ),
        }))}
      />
    </>
  );
  const sections = [
    {
      id: "background",
      number: "01",
      label: "배경과 역할",
      content: (
        <>
          <div className={styles.heading}>
            <Tag shape="square">01 / BACKGROUND</Tag>
            <h2 className="type-heading-xs">
              반복되는 관리자 화면, 한정된 퍼블리셔
            </h2>
            <p className="type-body-m">
              퍼블리셔 2명이 여러 신규 구축과 유지보수를 함께 맡아 진행하는 일이
              잦아 프로젝트 일정에 따라 관리자 화면을 만드는 방식이 달랐습니다.
            </p>
          </div>
          <div className={styles.grid}>
            <DescriptionCard
              eyebrow="일정을 확보한 프로젝트"
              title="퍼블리셔가 직접 화면 구현"
            >
              <p>기획서 → 시안 → 마크업·스타일 구현 → 관리자 화면</p>
              <p>
                색상·타이포그래피·기본 컴포넌트·레이아웃을 프로젝트마다 새로
                구현
              </p>
            </DescriptionCard>
            <DescriptionCard
              eyebrow="일정이 촉박한 프로젝트"
              title="개발자가 템플릿으로 화면 구성"
            >
              <p>기획서 → Bootstrap 템플릿 조합 → 관리자 화면</p>
              <p>고객사별 스타일 및 구조 재수정</p>
            </DescriptionCard>
          </div>
          <ProjectTable
            caption="프로젝트 참여자와 담당 범위"
            headers={["구분", "담당범위"]}
            rows={[
              {
                id: "lead",
                label: "팀장",
                cells: ["사내 공통 관리자 UI 시스템 구축 방향 제안"],
              },
              {
                id: "design",
                label: "디자이너 2명",
                cells: [
                  "관리자 화면용 컴포넌트 아이디에이션 및 밀도와 스타일이 다른 Type A·B 시안 제작",
                ],
              },
              {
                id: "publisher",
                label: "웹 퍼블리셔 / 본인",
                cells: [
                  "두 타입의 전체 구조 설계, HTML·SCSS·JavaScript 단독 구현",
                ],
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "process",
      number: "02",
      label: "설계와 재사용",
      content: (
        <>
          <div className={styles.heading}>
            <Tag shape="square">02 / PROCESS</Tag>
            <h2 className="type-heading-xs">같은 시스템, 두 가지 사용 방식</h2>
            <p className="type-body-m">
              개발자용 UI를 구현하면서, 퍼블리셔도 새 프로젝트에서 코드와
              스타일을 가져다 쓸 수 있겠다고 생각했습니다. 사용자의 활용 방식을
              나눠 설계하고 필요한 UI를 찾아 적용할 수 있도록 사용 가이드도
              만들었습니다.
            </p>
          </div>
          <div className={styles.processRow}>
            <DescriptionCard title="개발자" variant="steps">
              <Step
                number="01"
                title="테마 선택 후 예제와 상태 확인"
                description="렌더링 예시, 클래스, 옵션 확인"
              />
              <Step
                number="02"
                title="필요한 마크업 복사"
                description="가이드 페이지 코드 복사"
              />
              <Step
                number="03"
                title="관리자 화면 조립"
                description="Component, Module을 활용하여 조립"
              />
            </DescriptionCard>
            <div className={styles.mockups}>
              {["guide-developer-01.png", "guide-developer-02.png"].map(
                (file, i) => (
                  <Image
                    key={file}
                    src={`${asset}${file}`}
                    alt={`개발자 가이드 예시 ${i + 1}`}
                    width={367}
                    height={320}
                    className={styles.image}
                  />
                ),
              )}
            </div>
          </div>
          <div className={styles.processRow}>
            <DescriptionCard title="퍼블리셔" variant="steps">
              <Step
                number="01"
                title="필요한 기반 선택"
                description="시안과 기능에 맞는 공통 요소 가져오기"
              />
              <Step
                number="02"
                title="스타일과 값 조정"
                description="색상, font, 크기, 상태 스타일 조정"
              />
              <Step
                number="03"
                title="서비스 UI 구현"
                description="기본 UI를 활용하여 서비스 고유 컴포넌트 생성"
              />
            </DescriptionCard>
            <div className={styles.mockups}>
              {["guide-publisher-01.png", "guide-publisher-02.png"].map(
                (file, i) => (
                  <Image
                    key={file}
                    src={`${asset}${file}`}
                    alt={`퍼블리셔 가이드 예시 ${i + 1}`}
                    width={367}
                    height={320}
                    className={styles.image}
                  />
                ),
              )}
            </div>
          </div>
          <div className={styles.subsection}>
            <h3 className="type-heading-xs">가이드 구성</h3>
            <ProjectTable
              caption="디자인 시스템 사용 가이드 구성"
              headers={["구분", "주요 항목", "목적"]}
              rows={[
                {
                  id: "foundation",
                  label: "Foundation",
                  cells: [
                    "색상 · 타이포그래피 · 아이콘 · 그리드 · 간격",
                    "기본 스타일과 배치 기준을 재사용",
                  ],
                },
                {
                  id: "component",
                  label: "Component",
                  cells: [
                    "버튼 · 입력 필드 · 드롭다운 · 체크박스",
                    "상태와 클래스 예시를 확인해 개별 UI를 적용",
                  ],
                },
                {
                  id: "module",
                  label: "Module",
                  cells: [
                    "상세 검색 영역 · 테이블 도구 · 입력 폼 조합",
                    "여러 컴포넌트를 조합해 반복되는 화면 영역을 구성",
                  ],
                },
                {
                  id: "template",
                  label: "Template",
                  cells: [
                    "목록 · 상세 · 입력 폼 화면 예제",
                    "HTML을 활용해 유사한 화면의 기본 구조를 빠르게 구성",
                  ],
                },
              ]}
            />
          </div>
        </>
      ),
    },
    {
      id: "themes",
      content: (
        <>
          <div className={styles.heading}>
            <h2 className="type-heading-xs">한 가지 테마로 합치지 않은 이유</h2>
            <p className="type-body-m">
              크기·간격·형태·클래스 구조가 달라 Type A·B를 독립된 체계로
              제공했습니다. 고객사 시안과 가까운 한 타입을 선택하고, 폴더와
              CSS·JS도 구분해 연결하도록 안내했습니다.
            </p>
          </div>
          <div className={styles.subsection}>
            <div className={styles.grid}>
              {[
                {
                  label: "Type A",
                  files: ["theme-01.png", "theme-03.png"],
                  shape: "각진 형태 · 작은 컴포넌트 · 좁은 간격",
                  colors:
                    "Primary·Gray Scale과 Success·Warning·Danger의 단계별 컬러",
                },
                {
                  label: "Type B",
                  files: ["theme-02.png", "theme-04.png"],
                  shape: "둥근 형태 · 큰 컴포넌트 · 넓은 간격",
                  colors: "Primary·Secondary와 검색 등 용도별 버튼 컬러",
                },
              ].map(({ label, files, shape, colors }) => (
                <figure className={styles.theme} key={label}>
                  <figcaption className="type-subheading-m">{label}</figcaption>
                  <div className={styles.themeImages}>
                    {files.map((file, i) => (
                      <Image
                        key={file}
                        src={asset + file}
                        alt={label + (i === 0 ? " 예시 화면" : " 컬러 가이드")}
                        width={549}
                        height={266}
                        className={styles.image}
                      />
                    ))}
                  </div>
                  <p className="type-body-m">
                    {shape}
                    <br />
                    {colors}
                  </p>
                </figure>
              ))}
            </div>
          </div>
          <Caption title="공통 UI 재사용과 프로젝트별 구현">
            {
              "새 프로젝트에 적용할 때 시안의 형태와 스타일을 기준으로 Type A와 B 중 더 가까운 쪽을 선택했습니다.\n선택한 타입의 공통 스타일과 컴포넌트를 시안에 맞게 조정하고, 서비스에 필요한 UI는 별도로 구현했습니다.\n일정이 짧을 때는 기존 컴포넌트를 어디까지 활용할 수 있을지 디자이너와 조율했습니다."
            }
          </Caption>
        </>
      ),
    },
    {
      id: "refinement",
      number: "03",
      label: "구조 재설계",
      content: (
        <>
          <div className={styles.heading}>
            <Tag shape="square">03 / REFINEMENT</Tag>
            <h2 className="type-heading-xs">기능 이름으로 찾는 SCSS 구조</h2>
            <p className="type-body-m">
              초기 구현 시 컴포넌트는 Atomic Design의 계층에 따라 분류했습니다.
              컴포넌트가 늘면서 Button Group이나 Pagination처럼 분류가 모호한
              경우가 생겼고 수정할 파일을 찾을 때도 어느 계층에 속하는지부터
              판단해야 했습니다. 그래서 SCSS 폴더를 코드의 역할별로 나누고,
              컴포넌트 파일은 기능 이름으로 찾도록 정리했습니다.
            </p>
          </div>
          <div className={styles.comparison}>
            <figure className={styles.before}>
              <figcaption className="type-subheading-l">
                <span>변경 전</span> 계층 중심
              </figcaption>
              <div>
                <h3 className="type-subheading-m">
                  어느 단계인지부터 판단하던 구조
                </h3>
                <p>
                  작은 단위의 UI인지, 조합된 UI인지 분류한 뒤 파일의 위치를 탐색
                </p>
                <Image
                  src={asset + "structure-before.png"}
                  width={485}
                  height={132}
                  alt="Atoms, Molecules, Organisms 계층으로 구분한 구조"
                  className={styles.image}
                />
                <p>계층 판단 → 폴더 탐색 → 파일 수정 반복</p>
              </div>
            </figure>
            <span className={styles.arrow} aria-hidden="true">
              →
            </span>
            <figure className={styles.after}>
              <figcaption className="type-subheading-l">
                <span>변경 후</span> 역할과 기능
              </figcaption>
              <div>
                <h3 className="type-subheading-m">
                  컴포넌트 이름으로 바로 찾기
                </h3>
                <p>
                  컴포넌트의 크기와 조합 단계 대신 역할로 구분하여 기능별 파일로
                  범위를 명확하게 정리
                </p>
                <Image
                  src={asset + "structure-after.png"}
                  width={485}
                  height={110}
                  alt="components 폴더의 button.scss, input.scss, pagination.scss"
                  className={styles.image}
                />
                <p>기능 이름 → 해당 컴포넌트 파일</p>
              </div>
            </figure>
          </div>
        </>
      ),
    },
    {
      id: "result",
      number: "04",
      label: "성과와 활용",
      content: (
        <>
          <div className={styles.heading}>
            <Tag shape="square">04 / RESULT</Tag>
            <h2 className="type-heading-xs">
              실제 프로젝트에 적용한 디자인 시스템
            </h2>
            <p className="type-body-m">
              연구소 내 3개 개발 부서에 디자인 시스템 가이드와 파일을
              공유했습니다.
            </p>
          </div>
          <div className={styles.subsection}>
            <h3 className="type-subheading-l">개발자가 구성한 관리자 화면</h3>
            <p className="type-body-m">
              개발자가 디자인 시스템 가이드를 활용해 관리자 기본 화면을 직접
              구성
            </p>
            <div className={styles.grid}>
              {["result-before.png", "result-after.png"].map((file, i) => (
                <figure key={file} className={styles.resultFigure}>
                  <figcaption>
                    {i
                      ? "디자인 시스템을 적용한 화면"
                      : "기존 관리자 화면 사례"}
                  </figcaption>
                  <Image
                    src={`${asset}${file}`}
                    alt={
                      i
                        ? "디자인 시스템을 적용한 화면"
                        : "기존 관리자 화면 사례"
                    }
                    width={549}
                    height={216}
                    className={styles.image}
                  />
                </figure>
              ))}
            </div>
          </div>
          <div className={styles.subsection}>
            <h3 className="type-subheading-l">
              퍼블리셔가 프로젝트 시안에 맞춘 코드 재사용
            </h3>
            <p className="type-body-m">
              신세계 AICC는 Type A, ClassCloud는 Type B를 기반으로 필요한
              컴포넌트와 SCSS를 가져와 각 서비스의 시안에 맞게 수정했습니다.
            </p>
            <div className={styles.grid}>
              {["result-type-a.png", "result-type-b.png"].map((file, i) => (
                <figure key={file} className={styles.resultFigure}>
                  <figcaption>
                    {i
                      ? "ClassCloud · Type B 활용"
                      : "신세계 AICC · Type A 활용"}
                  </figcaption>
                  <Image
                    src={`${asset}${file}`}
                    alt={
                      i ? "ClassCloud Type B 활용" : "신세계 AICC Type A 활용"
                    }
                    width={549}
                    height={256}
                    className={styles.image}
                  />
                </figure>
              ))}
            </div>
          </div>
        </>
      ),
    },
    {
      id: "code",

      content: (
        <>
          <div className={styles.heading}>
            <h2 className="type-heading-xs">프로젝트에 적용하며 변경한 코드</h2>
            <p className="type-body-m">
              신세계 AICC에 Type A 버튼을 적용하면서, 버튼 형태를 호출부에서
              바로 알 수 있도록 타입을 믹스인 이름에 드러냈습니다. 기본 스타일과
              Hover·Active 규칙도 같은 믹스인 안에 묶어 관리했습니다.
            </p>
          </div>
          <div className={styles.grid}>
            <figure className={styles.codeFigure}>
              <figcaption className="type-subheading-m">
                디자인 시스템 Type A <code>_button.scss</code>
              </figcaption>
              <Image
                src={`${asset}code-system.png`}
                alt="text 타입을 인자로 전달해 기본 스타일과 상태 스타일 믹스인을 각각 호출한 코드"
                width={557}
                height={226}
                className={styles.image}
              />
              <p>text 타입 인자를 전달해 기본·상태 믹스인을 각각 호출</p>
            </figure>
            <figure className={styles.codeFigure}>
              <figcaption className="type-subheading-m">
                신세계 AICC <code>_button.scss</code>
              </figcaption>
              <Image
                src={`${asset}code-aicc.png`}
                alt="blue와 purple 버튼에 setTextButtonStyle 믹스인을 적용한 코드"
                width={557}
                height={226}
                className={styles.image}
              />
              <p>
                setTextButtonStyle에서 버튼 형태, 기본 스타일, 상태 규칙을 한
                묶음으로 관리
              </p>
            </figure>
          </div>
        </>
      ),
    },
    {
      id: "closing",
      content: (
        <Closing>
          공통 UI를 설계할 때는 실제로 가져다 쓰는 사람이 수정할 파일을 어떻게
          찾고, 코드를 어떻게 읽는지까지 살펴야 한다는 점을 배웠습니다.
        </Closing>
      ),
    },
  ];
  return (
    <>
      <ProjectPageShell intro={intro} sections={sections} />
      <Footer
        variant="content"
        nextTitle="ClassCloud"
        nextHref="/projects/classcloud"
        listHref="/#project"
      />
    </>
  );
}
