interface Props {
  title: string;
  description?: string;
}

export default function SectionHeading({ title, description }: Props) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl text-black">{title}</h2>

      {description && <p className="mt-4 text-gray-500">{description}</p>}
    </div>
  );
}
