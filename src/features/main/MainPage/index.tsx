import { Button } from "@/shared/components/Button";
import { ContactLink } from "@/shared/components/ContactLink";
import { Container } from "@/shared/components/Container";
import { Icon } from "@/shared/components/Icon";
import { Footer } from "@/shared/layout/Footer";

import { AboutItem } from "../components/AboutItem";
import { HomeMotion } from "../components/HomeMotion";
import { ProjectArchive } from "../components/ProjectArchive";
import { SectionTitle } from "../components/SectionTitle";
import { SelectedWorkCard } from "../components/SelectedWorkCard";
import { SelectedWorkImage } from "../components/SelectedWorkImage";
import { selectedProjects } from "../constants";
import styles from "./style.module.css";

export function MainPage() {
  return (
    <div id="home-page" className={styles.page}>
      <HomeMotion />
      <main>
        <section
          id="hero"
          className={`${styles.hero} ${styles.snap}`}
          aria-labelledby="hero-title"
        >
          <Container as="div" className={styles.heroInner}>
            <p className={`${styles.eyebrow} type-caption-s-en`}>
              WEB PUBLISHER · UI DEVELOPMENT
            </p>
            <div className={styles.heroVisual}>
              <h1
                id="hero-title"
                className={`${styles.heroTitle} type-display-xl`}
              >
                MAKE
                <br />
                <span>
                  IT
                  <br />
                  WORK.
                </span>
              </h1>
              <div className={`${styles.heroCopy} type-body-l`}>
                <p className={`${styles.heroLead} type-subheading-xl`}>
                  한 화면을 만들어도
                  <br />
                  서비스 전체를 함께 봅니다.
                </p>
                <p>
                  사용자가 어떤 순서로 서비스를 이용하는지 생각합니다.
                  <br />
                  화면 크기와 상태가 달라져도 동작을 이어갈 수 있도록 UI를
                  만듭니다.
                </p>
                <div className={styles.heroActions}>
                  <Button
                    as="a"
                    href="#project"
                    shape="round"
                    icon={<Icon name="arrow-right" />}
                  >
                    프로젝트 살펴보기
                  </Button>
                  <a
                    className={`${styles.textLink} type-subheading-s`}
                    href="#about"
                  >
                    소개 보기 <Icon name="arrow-down" size="sm" />
                  </a>
                </div>
              </div>
            </div>
            <div className={`${styles.strip} type-caption-s-en`}>
              <strong>BUILDING INTERFACES WITH</strong>
              <span>
                RESPONSIVE LAYOUT · STATEFUL UI · REUSABLE COMPONENTS ·
                ATTENTION TO DETAIL
              </span>
            </div>
          </Container>
        </section>
        <section
          id="about"
          className={`${styles.section} ${styles.aboutSection} ${styles.snap}`}
          aria-label="소개"
        >
          <Container as="div" className={styles.sectionInner}>
            <SectionTitle title="About" description="소개 · 기술 · 연락처" />
            <div className={styles.about}>
              <div className={styles.identity}>
                <h3 className="type-heading-xl">위 소 현</h3>
                <p className={`${styles.job} type-subheading-m`}>
                  웹 퍼블리셔 · UI Development
                </p>
                <p>
                  2020.03 ~ 2025.04
                  <br />
                  트랜스코스모스코리아 | 기획개발본부 | 선임 | 웹 퍼블리싱 및 UI
                  개발
                </p>
                <div className={styles.contacts}>
                  <ContactLink kind="email" href="mailto:wisohyun0@gmail.com">
                    wisohyun0@gmail.com
                  </ContactLink>
                  <ContactLink kind="github" href="https://github.com/sohyun0">
                    github.com/sohyun0
                  </ContactLink>
                </div>
              </div>
              <div className={`${styles.intro} type-body-l`}>
                <h3 className="type-heading-s">
                  하나의 화면에도
                  <br />
                  여러 모습이 있습니다.
                </h3>
                <p>안녕하세요. 6년차 웹 퍼블리셔 위소현입니다.</p>
                <p>
                  기업부설연구소에서 사내 공통 UI와 브랜드·교육·영업·상담 서비스
                  화면을 만들며 연구소 내 3개 개발팀 중 한 팀과 프로젝트별로
                  협업했습니다.
                </p>
                <p>
                  기획서와 시안을 보며 화면에 어떤 정보가 필요하고 어떻게
                  동작해야 하는지 정리하고 시안만으로 알기 어려운 부분은
                  기획자·디자이너·개발자와 함께 정했습니다.
                </p>
                <p>
                  이후 React 팀 프로젝트에서는 API를 연동해 데이터를
                  조회·수정하는 화면과 사용자 인증 기능 프론트엔드 개발을
                  맡았습니다.
                </p>
              </div>
            </div>
            <div className={styles.skills}>
              <AboutItem
                icon="coding"
                title="웹 퍼블리싱"
                description="HTML · CSS · SCSS · JavaScript"
              />
              <AboutItem
                icon="panels-top-left"
                title="UI 개발"
                description="React · TypeScript · Next.js · Tailwind CSS · React Query"
              />
              <AboutItem
                icon="boxes"
                title="모션과 문서화"
                description="Motion · GSAP · Storybook"
              />
              <AboutItem
                icon="layers"
                title="디자인과 협업"
                description="Figma · Git · GitHub · Notion"
              />
            </div>
          </Container>
        </section>
        <section
          id="project"
          className={styles.section}
          aria-label="대표 프로젝트"
        >
          <Container as="div" className={styles.sectionInner}>
            <div data-home-reveal>
              <SectionTitle title="Selected Work" description="대표 프로젝트" />
            </div>
            <div className={styles.projects}>
              {selectedProjects.map((project, index) => (
                <div key={project.project} data-home-reveal>
                  <SelectedWorkCard
                    href={project.href}
                    category={project.category}
                    title={project.title}
                    description={project.description}
                    imagePosition={index % 2 ? "right" : "left"}
                    image={
                      <SelectedWorkImage project={project.project} alt="" />
                    }
                  />
                </div>
              ))}
            </div>
          </Container>
        </section>
        <section
          id="archive"
          className={`${styles.section} ${styles.archiveSection}`}
          aria-label="프로젝트 아카이브"
        >
          <Container as="div" className={styles.archiveInner}>
            <div data-home-reveal>
              <SectionTitle
                title="Project Archive"
                description="전체 프로젝트"
              />
            </div>
            <ProjectArchive />
          </Container>
        </section>
      </main>
      <Footer variant="main" />
      <a
        className={`${styles.top} font-point type-top`}
        href="#home-page"
        aria-label="TOP · 페이지 맨 위로"
      >
        TOP <Icon name="arrow-up" />
      </a>
    </div>
  );
}
