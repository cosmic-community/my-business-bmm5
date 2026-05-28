import SectionHeading from '@/components/SectionHeading'
import ProgramCard from '@/components/ProgramCard'
import { getPrograms } from '@/lib/cosmic'

export const metadata = {
  title: 'Programs & Services | FFSHC',
}

export default async function ProgramsPage() {
  const programs = await getPrograms()

  return (
    <div className="container-page py-20">
      <SectionHeading
        eyebrow="What We Do"
        title="Programs & Services"
        description="Explore the initiatives we run to support firefighter safety and health."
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
    </div>
  )
}