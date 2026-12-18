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
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
