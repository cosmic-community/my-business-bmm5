import type { Testimonial } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const author = getMetafieldValue(testimonial.metadata?.author_name) || testimonial.title
  const role = getMetafieldValue(testimonial.metadata?.role)
  const quote = getMetafieldValue(testimonial.metadata?.quote)
  const photo = testimonial.metadata?.photo

  return (
    <figure className="bg-white rounded-2xl p-8 shadow-sm ring-1 ring-gray-100 flex flex-col">
      <svg className="w-10 h-10 text-ember-200 mb-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
      </svg>
      <blockquote className="flex-1 text-gray-700 leading-relaxed italic">
        {quote}
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        {photo && (
          <img
            src={`${photo.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
            alt={author}
            className="w-12 h-12 rounded-full object-cover"
            width={48}
            height={48}
          />
        )}
        <div>
          <div className="font-semibold text-charcoal-900">{author}</div>
          {role && <div className="text-sm text-gray-500">{role}</div>}
        </div>
      </figcaption>
    </figure>
  )
}