import { Container } from "@/shared/components/Container";

import { ProjectNavigation, ProjectProgress } from "./ProjectNavigation";
import styles from "./style.module.css";

import type { ReactNode } from "react";

type Section = {
  id: string;
  number?: string;
  label?: string;
  content: ReactNode;
};
type ProjectPageShellProps = { intro: ReactNode; sections: Section[] };

export function ProjectPageShell({ intro, sections }: ProjectPageShellProps) {
  const items = sections.flatMap(({ id, number, label }) =>
    number && label ? [{ href: `#${id}`, number, label }] : [],
  );
  return (
    <>
      <ProjectProgress contentId="project-page-content" />
      <main id="project-page-content" tabIndex={-1}>
        <Container as="div" className={styles.container}>
          {intro}
          <div className={styles.layout}>
            <ProjectNavigation items={items} />
            <div className={styles.sections}>
              {sections.map(({ id, content }) => (
                <section key={id} id={id} className={styles.section}>
                  {content}
                </section>
              ))}
            </div>
          </div>
        </Container>
      </main>
    </>
  );
}
