import { Button } from "@/shared/components/Button";
import { ContactLink } from "@/shared/components/ContactLink";
import { Container } from "@/shared/components/Container";
import { Icon } from "@/shared/components/Icon";
import { Logo } from "@/shared/components/Logo";

import styles from "./style.module.css";

type FooterProps =
  | { variant?: "main" }
  | {
      variant: "content";
      nextTitle: string;
      nextHref: string;
      listHref: string;
    };
export function Footer(props: FooterProps) {
  return (
    <footer className={styles.footer} id="contact">
      <Container as="div" className={styles.container}>
        {props.variant === "content" ? (
          <div className={styles.intro}>
            <p
              className={`${styles.eyebrow} ${styles.contentEyebrow} type-caption-s`}
            >
              다음 프로젝트
            </p>
            <div className={styles.next}>
              <p className={`${styles.title} type-heading-l`}>
                {props.nextTitle}
              </p>
              <div className={styles.actions}>
                <a
                  className={`${styles.back} type-subheading-s`}
                  href={props.listHref}
                >
                  <Icon name="arrow-left" size="sm" />
                  프로젝트 목록으로
                </a>
                <Button
                  as="link"
                  href={props.nextHref}
                  color="neon"
                  shape="round"
                  icon={<Icon name="arrow-right" />}
                >
                  사례 보기
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className={styles.intro}>
            <p className={`${styles.eyebrow} type-caption-s-en`}>
              LET’S MAKE IT WORK
            </p>
            <p className={`${styles.title} type-heading-l`}>
              한 화면이든, 서비스 전체든
              <br />
              같이 제대로 만들어봐요.
            </p>
          </div>
        )}
        <div className={styles.bottom}>
          <Logo tone="light" />
          <div className={styles.contacts}>
            <ContactLink
              kind="email"
              variant="label"
              href="mailto:wisohyun0@gmail.com"
            >
              wisohyun0@gmail.com
            </ContactLink>
            <ContactLink
              kind="github"
              variant="label"
              href="https://github.com/sohyun0"
            >
              github.com/sohyun0
            </ContactLink>
          </div>
        </div>
      </Container>
    </footer>
  );
}
