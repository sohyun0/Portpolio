interface PageHeadingProps {
  title: string;
}

export default function PageHeading({ title }: PageHeadingProps) {
  return (
    <h1 className="text-3xl font-bold tracking-tight text-text-primary">
      {title}
    </h1>
  );
}
