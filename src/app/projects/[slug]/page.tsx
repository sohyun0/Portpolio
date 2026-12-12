import Link from "next/link";
import { notFound } from "next/navigation";

import { archiveProjects, selectedProjects } from "@/features/main";
import {
  ClassCloudPage,
  DesignSystemPage,
  EtlandPage,
} from "@/features/project";
import { Container } from "@/shared/components/Container";
import { Footer } from "@/shared/layout/Footer";

const DETAIL_PAGES = {
  "design-system": DesignSystemPage,
  classcloud: ClassCloudPage,
  etland: EtlandPage,
};

export function generateStaticParams() {
  return Object.keys(DETAIL_PAGES).map((slug) => ({ slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (Object.hasOwn(DETAIL_PAGES, slug)) {
    const DetailPage = DETAIL_PAGES[slug as keyof typeof DETAIL_PAGES];
    return <DetailPage />;
  }
  const index = selectedProjects.findIndex((item) => item.project === slug);
  const project =
    selectedProjects[index] ??
    archiveProjects.find(
      (item) => item.title === slug || encodeURIComponent(item.title) === slug,
    );
  if (!project) notFound();
  const nextProject = selectedProjects[(index + 1) % selectedProjects.length];
  return (
    <>
      <main>
        <Container className="py-24">
          <h1 className="text-4xl font-bold">{project.title}</h1>
          <p className="mt-6">프로젝트 상세 페이지를 준비하고 있습니다.</p>
          <Link className="mt-8 inline-block underline" href="/#project">
            대표 프로젝트로 돌아가기
          </Link>
        </Container>
      </main>
      <Footer
        variant="content"
        nextTitle={nextProject.title}
        nextHref={nextProject.href}
        listHref="/#project"
      />
    </>
  );
}
