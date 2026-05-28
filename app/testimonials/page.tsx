import SectionHeading from '@/components/SectionHeading'
import TestimonialCard from '@/components/TestimonialCard'
import { getTestimonials } from '@/lib/cosmic'

export const metadata = {
  title: 'Testimonials | FFSHC',
}

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials()

  return (
    <div className="container-page py-20">
      <SectionHeading
        eyebrow="Voices"
        title="What Our Community Says"
        description="Hear from the firefighters and community members we serve."
      />
      {testimonials.length > 0 ? (
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      ) : (
        <p className="mt-8 text-gray-500">No testimonials available yet.</p>
      )}
    </div>
  )
}