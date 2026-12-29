export function SectionHeading({
  children,
  action,
}: {
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h2 className="text-2xl font-semibold tracking-tight">
        <span
          aria-hidden="true"
          className="mr-2 font-mono font-normal text-muted-foreground/60"
        >
          {"//"}
        </span>
        {children}
      </h2>
      {action}
    </div>
  );
}
