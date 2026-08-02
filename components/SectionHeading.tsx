export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10">
      {eyebrow ? (
        <p className="mb-2 text-sm font-medium text-accent">{eyebrow}</p>
      ) : null}
      <h2 className="balance font-serif text-2xl font-medium tracking-tight text-foreground md:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-xl text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}
