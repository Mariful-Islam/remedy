export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <header className="mb-7 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="font-serif text-3xl font-bold tracking-tight text-forest sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-2 text-sm text-muted sm:text-base">{description}</p>
        )}
      </div>
      {action}
    </header>
  );
}
