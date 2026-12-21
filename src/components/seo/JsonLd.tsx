type JsonLdProps = {
  data: Record<string, unknown>;
};

/**
 * Renders JSON-LD in a script tag. Keep structured data server-rendered so it
 * is present in the static export without waiting for client hydration.
 */
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      // Escape `<` so string values can never close the script element early.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
