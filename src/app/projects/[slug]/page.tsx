import Link from "next/link";
import { notFound } from "next/navigation";

import { selectedProjects } from "@/features/main";
import { Container } from "@/shared/components/Container";

export default async function ProjectPlaceholder({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = selectedProjects.find((item) => item.project === slug);
  if (!project) notFound();
  return (
    <main>
      <Container className="py-24">
        <h1 className="text-4xl font-bold">{project.title}</h1>
        <p className="mt-6">프로젝트 상세 페이지를 준비하고 있습니다.</p>
        <Link className="mt-8 inline-block underline" href="/#project">
          대표 프로젝트로 돌아가기
        </Link>
      </Container>
    </main>
  );
}
