import Script from 'next/script'
import { serializeJsonLd, type JsonLdNode } from '@/lib/seo/StructuredData'

type StructuredDataScriptProps = {
  data: JsonLdNode | null
  scriptId?: string
}

export const StructuredDataScript = ({ data, scriptId }: StructuredDataScriptProps) => {
  if (!data) return null

  const scriptNodes = Array.isArray(data) ? data : [data]

  return (
    <>
      {scriptNodes.map((node, index) => {
        const id = scriptId && scriptNodes.length > 1 ? `${scriptId}-${index + 1}` : (scriptId ?? `jsonld-${index}`)

        return (
          <Script
            key={id}
            id={id}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: serializeJsonLd(node as JsonLdNode) }}
          />
        )
      })}
    </>
  )
}

