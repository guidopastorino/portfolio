import { BotIcon, WorkflowIcon } from "lucide-react";

const sources = [
  "HubSpot",
  "Shopify",
  "Google Drive",
  "Notion",
  "GitHub",
  "ERPs",
] as const;

function Connector() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-9 w-px bg-border">
      <span className="flow-pulse absolute left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-foreground" />
    </div>
  );
}

/** How MEDA works: company data goes in, tools for AI agents come out. */
export function ContextFlow() {
  return (
    <figure className="border bg-card p-5 sm:p-6">
      <ul
        aria-label="Data sources"
        className="grid grid-cols-3 gap-px border bg-border text-center text-xs"
      >
        {sources.map((source) => (
          <li
            key={source}
            className="flex min-h-11 items-center justify-center bg-card px-1 text-muted-foreground"
          >
            {source}
          </li>
        ))}
      </ul>
      <Connector />
      <div className="flex items-center gap-3 bg-foreground px-4 py-3.5 text-background">
        <WorkflowIcon aria-hidden="true" className="size-5 shrink-0" />
        <div>
          <p className="text-sm font-semibold">MCP server + REST API</p>
          <p className="text-xs opacity-70">One shared business data model</p>
        </div>
      </div>
      <Connector />
      <div className="flex items-center gap-3 border px-4 py-3.5">
        <BotIcon aria-hidden="true" className="size-5 shrink-0" />
        <div>
          <p className="text-sm font-semibold">AI agents</p>
          <p className="text-xs text-muted-foreground">
            Call that context as tools
          </p>
        </div>
      </div>
      <figcaption className="mt-5 text-xs leading-relaxed text-muted-foreground">
        How MEDA, one of the products I build at Orexe, gives AI agents a
        company&apos;s real context.
      </figcaption>
    </figure>
  );
}
