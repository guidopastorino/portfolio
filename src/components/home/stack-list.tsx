import { Badge } from "@/components/ui/badge";

export function StackList({ items }: { items: readonly string[] }) {
  return (
    <ul aria-label="Stack" className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="flex">
          <Badge
            variant="outline"
            className="h-6 font-normal text-muted-foreground"
          >
            {item}
          </Badge>
        </li>
      ))}
    </ul>
  );
}
