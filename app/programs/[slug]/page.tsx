// app/programs/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProgram, getMetafieldValue } from '@/lib/cosmic'

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const program = await getProgram(slug)

  if (!program) {
    notFound()
  }

  const name = getMetafieldValue(program.metadata?.name) || program.title
  const icon = getMetafieldValue(program.metadata?.icon) || '🛡️'
  const shortDesc = getMetafieldValue(program.metadata?.short_description)
  const details = getMetafieldValue(program.metadata?.details)
  const image = program.metadata?.featured_image

  return (
    <article>
      <div className="bg-hero-gradient text-white">
        <div className="container-page py-16">
          <Link href="/programs" className="text-sm text-amber-400 hover:text-amber-300">
            ← Back to Programs
          </Link>
          <div className="mt-6 text-5xl">{icon}</div>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight">{name}</h1>
          {shortDesc && (
            <p className="mt-4 text-lg text-gray-200 max-w-2xl">{shortDesc}</p>
          )}
        </div>
      </div>

      <div className="container-page py-16">
        {image && (
          <img
            src={`${image.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
            alt={name}
            className="w-full rounded-2xl shadow-lg mb-12"
            width={800}
            height={400}
          />
        )}
        {details && (
          <div
            className="prose prose-lg max-w-3xl"
            dangerouslySetInnerHTML={{ __html: details }}
          />
        )}
      </div>
    </article>
  )
}