type Props = {
  title: string;
  intro?: string;
};

// Used by every section so the headings stay consistent
export default function SectionHeading({ title, intro }: Props) {
  return (
    <div className="max-w-xl">
      <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}
