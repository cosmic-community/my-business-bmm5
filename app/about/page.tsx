import { getPage, getMetafieldValue } from '@/lib/cosmic'
import { SITE } from '@/lib/site'

export const metadata = {
  title: 'About | FFSHC',
}

export default async function AboutPage() {
  const page = await getPage('about')

  const title = page ? getMetafieldValue(page.metadata?.page_title) || page.title : 'About Us'
  const content = page ? getMetafieldValue(page.metadata?.content) : ''
  const hero = page?.metadata?.hero_image

  return (
    <article>
      <div className="bg-hero-gradient text-white">
        <div className="container-page py-20">
          <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
            Our Story
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight">{title}</h1>
        </div>
      </div>

      <div className="container-page py-16">
        {hero && (
          <img
            src={`${hero.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
            alt={title}
            className="w-full rounded-2xl shadow-lg mb-12"
            width={800}
            height={400}
          />
        )}

        {content ? (
          <div
            className="prose prose-lg max-w-3xl"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        ) : (
          <div className="prose prose-lg max-w-3xl">
            <p>{SITE.description}</p>
            <p>
              Based in {SITE.location}, the {SITE.name} has been a designated 501(c)(3)
              nonprofit since {SITE.taxExemptSince}. We are categorized under Public Safety,
              Disaster Preparedness and Relief / Safety Education and are dedicated to
              protecting those who protect our communities.
            </p>
            <p>Donations to our organization are tax deductible. EIN: {SITE.ein}.</p>
          </div>
        )}
      </div>
    </article>
  )
}