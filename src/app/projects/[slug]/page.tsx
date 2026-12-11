import Link from "next/link";
import { notFound } from "next/navigation";

import { selectedProjects } from "@/features/main";
import { Container } from "@/shared/components/Container";
import { Footer } from "@/shared/layout/Footer";

export default async function ProjectPlaceholder({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = selectedProjects.findIndex((item) => item.project === slug);
  if (index === -1) notFound();
  const project = selectedProjects[index];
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
