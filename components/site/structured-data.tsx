/**
 * Renders a schema.org graph as JSON-LD.
 *
 * The `<` escape is the important bit: a literal `</script>` appearing inside
 * the JSON would otherwise close the tag early and spill the rest into the
 * page. Escaping it keeps the payload inert whatever ends up in the data.
 */
export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}
