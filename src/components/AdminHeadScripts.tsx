// Renders the <script> tags saved in the admin "Head" field.
// Meta, canonical and Open Graph tags are already handled by generateMetadata.

function parseAttributes(source: string): Record<string, string | boolean> {
  const attributes: Record<string, string | boolean> = {};
  const pattern =
    /([^\s=/>"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;

  for (const match of source.matchAll(pattern)) {
    let name = match[1].toLowerCase();
    if (name.startsWith("on")) continue; // no inline event handlers
    if (name === "crossorigin") name = "crossOrigin";
    if (name === "referrerpolicy") name = "referrerPolicy";
    if (name === "nomodule") name = "noModule";
    attributes[name] = match[2] ?? match[3] ?? match[4] ?? true;
  }

  return attributes;
}

export default function AdminHeadScripts({ html }: { html?: string | null }) {
  if (!html) return null;

  const scripts = [
    ...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi),
  ];

  return (
    <>
      {scripts.map(([, rawAttributes, rawContent], index) => {
        const attributes = parseAttributes(rawAttributes);
        let content = rawContent.trim();

        if (attributes.type === "application/ld+json") {
          try {
            content = JSON.stringify(JSON.parse(content)).replace(
              /</g,
              "\\u003c"
            );
          } catch {
            console.error("Admin Head field contains invalid JSON-LD");
            return null;
          }
        }

        return content ? (
          <script
            key={index}
            {...attributes}
            dangerouslySetInnerHTML={{ __html: content }}
          />
        ) : (
          <script key={index} {...attributes} />
        );
      })}
    </>
  );
}