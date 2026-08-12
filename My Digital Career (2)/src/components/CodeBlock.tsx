export function CodeBlock({
  title,
  language = "python",
  code,
}: {
  title: string;
  language?: string;
  code: string;
}) {
  return (
    <div className="panel overflow-hidden">
      <div className="flex items-center justify-between border-b border-border bg-surface-2/40 px-4 py-2.5">
        <span className="text-xs font-medium text-foreground">{title}</span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          {language}
        </span>
      </div>
      <pre className="overflow-x-auto p-4 text-[12px] leading-relaxed">
        <code className="font-mono text-muted-foreground">{code}</code>
      </pre>
    </div>
  );
}
