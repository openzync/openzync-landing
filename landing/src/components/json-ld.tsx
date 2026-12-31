/**
 * Escape `</` inside the serialized payload so a `</script>` in CMS/FAQ
 * copy cannot break out of this inline block. `<\/` is a valid JSON string
 * escape and parses back to the same value.
 *
 * The edge function hashes every inline script into the CSP, so no nonce is
 * needed here and static rendering stays intact.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/<\//g, "<\\/"),
      }}
    />
  );
}
