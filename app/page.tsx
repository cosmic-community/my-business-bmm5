import Hero from '@/components/Hero'
import SectionHeading from '@/components/SectionHeading'
import ProgramCard from '@/components/ProgramCard'
import TestimonialCard from '@/components/TestimonialCard'
import { getPrograms, getTestimonials } from '@/lib/cosmic'

export default async function HomePage() {
  const [programs, testimonials] = await Promise.all([
    getPrograms(),
    getTestimonials(),
  ])

  const featuredTestimonials = testimonials
    .filter((t) => t.metadata?.featured)
    .slice(0, 3)
  const showTestimonials =
    featuredTestimonials.length > 0 ? featuredTestimonials : testimonials.slice(0, 3)

  return (
    <>
      <Hero />

      <section className="container-page py-20">
        <SectionHeading
          eyebrow="What We Do"
          title="Programs & Services"
          description="Comprehensive initiatives focused on firefighter safety, health, and education."
        />
        {programs.length > 0 ? (
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>
        ) : (
          <p className="mt-8 text-gray-500">No programs available yet.</p>
        )}
      </section>

      {showTestimonials.length > 0 && (
        <section className="bg-charcoal-950 py-20">
          <div className="container-page">
            <SectionHeading
              eyebrow="Voices"
              title="What Our Community Says"
              center
            />
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {showTestimonials.map((t) => (
                <TestimonialCard key={t.id} testimonial={t} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-hero-gradient text-white">
        <div className="container-page py-20 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold">Join Our Mission</h2>
          <p className="mt-4 text-gray-200 max-w-xl mx-auto">
            Support firefighter safety and health initiatives across Florida. Your
            involvement makes a difference.
          </p>
          <a href="/contact" className="btn-primary mt-8">
            Contact Us
          </a>
        </div>
      </section>
    </>
  )
}