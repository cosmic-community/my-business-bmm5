import type { TeamMember } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function TeamCard({ member }: { member: TeamMember }) {
  const name = getMetafieldValue(member.metadata?.full_name) || member.title
  const role = getMetafieldValue(member.metadata?.title_role)
  const bio = getMetafieldValue(member.metadata?.bio)
  const photo = member.metadata?.photo

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm ring-1 ring-gray-100 text-center">
      <div className="aspect-square overflow-hidden bg-gray-100">
        {photo ? (
          <img
            src={`${photo.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
            alt={name}
            className="w-full h-full object-cover"
            width={300}
            height={300}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl text-ember-200">
            👤
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-lg font-bold text-charcoal-900">{name}</h3>
        {role && <p className="text-ember-600 text-sm font-semibold mt-1">{role}</p>}
        {bio && <p className="text-sm text-gray-600 mt-3 leading-relaxed">{bio}</p>}
      </div>
    </div>
  )
}