export default function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
}: {
  eyebrow?: string
  title: string
  description?: string
  center?: boolean
}) {
  return (
    <div className={center ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}>
      {eyebrow && (
        <span className="text-xs font-semibold uppercase tracking-widest text-ember-600">
          {eyebrow}
        </span>
      )}
      <h2 className="section-title mt-2">{title}</h2>
      {description && <p className="mt-4 text-gray-600 leading-relaxed">{description}</p>}
    </div>
  )
}