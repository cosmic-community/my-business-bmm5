import SectionHeading from '@/components/SectionHeading'
import TeamCard from '@/components/TeamCard'
import { getTeamMembers } from '@/lib/cosmic'

export const metadata = {
  title: 'Our Team | FFSHC',
}

export default async function TeamPage() {
  const members = await getTeamMembers()

  return (
    <div className="container-page py-20">
      <SectionHeading
        eyebrow="Leadership"
        title="Meet Our Team"
        description="The dedicated officers and directors leading the Collaborative."
      />
      {members.length > 0 ? (
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      ) : (
        <p className="mt-8 text-gray-500">No team members available yet.</p>
      )}
    </div>
  )
}