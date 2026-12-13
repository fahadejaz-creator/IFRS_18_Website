import type { SourceInfo } from "@/lib/sources";

// A small "Source: ..." line shown under a fact. "detail" can add a page number.
export default function Source({
  sources,
  detail,
}: {
  sources: SourceInfo[];
  detail?: string;
}) {
  return (
    <p className="source">
      Source:{" "}
      {sources.map((source, index) => (
        <span key={source.url}>
          {index > 0 && "; "}
          <a href={source.url} target="_blank" rel="noopener noreferrer">
            {source.name}
          </a>
        </span>
      ))}
      {detail && ` (${detail})`}
    </p>
  );
}
