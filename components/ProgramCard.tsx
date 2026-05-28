import Link from 'next/link'
import type { Program } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ProgramCard({ program }: { program: Program }) {
  const name = getMetafieldValue(program.metadata?.name) || program.title
  const desc = getMetafieldValue(program.metadata?.short_description)
  const icon = getMetafieldValue(program.metadata?.icon) || '🛡️'
  const image = program.metadata?.featured_image

  return (
    <Link
      href={`/programs/${program.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-sm ring-1 ring-gray-100 transition hover:shadow-xl hover:-translate-y-1"
    >
      {image && (
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src={`${image.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
            alt={name}
            className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
            width={400}
            height={250}
          />
        </div>
      )}
      <div className="p-6">
        <div className="text-3xl mb-3">{icon}</div>
        <h3 className="text-lg font-bold text-charcoal-900 group-hover:text-ember-600 transition">
          {name}
        </h3>
        {desc && <p className="mt-2 text-sm text-gray-600 leading-relaxed">{desc}</p>}
        <span className="mt-4 inline-flex items-center text-sm font-semibold text-ember-600">
          Learn more
          <svg className="ml-1 w-4 h-4 transition group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  )
}