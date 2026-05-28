import { getPage, getMetafieldValue } from '@/lib/cosmic'
import { SITE } from '@/lib/site'

export const metadata = {
  title: 'Contact | FFSHC',
}

export default async function ContactPage() {
  const page = await getPage('contact')

  const phone = page ? getMetafieldValue(page.metadata?.contact_phone) : ''
  const email = page ? getMetafieldValue(page.metadata?.contact_email) : ''
  const content = page ? getMetafieldValue(page.metadata?.content) : ''

  const displayPhone = phone || SITE.phone
  const displayEmail = email || SITE.email

  return (
    <div>
      <div className="bg-hero-gradient text-white">
        <div className="container-page py-20">
          <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
            Get In Touch
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight">
            Contact Us
          </h1>
          <p className="mt-4 text-gray-200 max-w-xl">
            We'd love to hear from you. Reach out with questions, partnership ideas, or to
            support our mission.
          </p>
        </div>
      </div>

      <div className="container-page py-16 grid gap-12 lg:grid-cols-2">
        <div className="space-y-8">
          {content && (
            <div
              className="prose max-w-none"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          )}

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-ember-100 flex items-center justify-center text-ember-600 text-xl">
                📞
              </div>
              <div>
                <div className="text-sm font-semibold text-charcoal-900">Phone</div>
                <a
                  href={`tel:${SITE.phoneHref}`}
                  className="text-gray-600 hover:text-ember-600 transition"
                >
                  {displayPhone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-ember-100 flex items-center justify-center text-ember-600 text-xl">
                ✉️
              </div>
              <div>
                <div className="text-sm font-semibold text-charcoal-900">Email</div>
                <a
                  href={`mailto:${displayEmail}`}
                  className="text-gray-600 hover:text-ember-600 transition"
                >
                  {displayEmail}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-ember-100 flex items-center justify-center text-ember-600 text-xl">
                📍
              </div>
              <div>
                <div className="text-sm font-semibold text-charcoal-900">Location</div>
                <p className="text-gray-600">{SITE.location}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-sm ring-1 ring-gray-100">
          <h3 className="text-lg font-bold text-charcoal-900 mb-4">Organization Details</h3>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <dt className="text-gray-500">Status</dt>
              <dd className="font-medium text-charcoal-900">501(c)(3) Nonprofit</dd>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <dt className="text-gray-500">EIN</dt>
              <dd className="font-medium text-charcoal-900">{SITE.ein}</dd>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <dt className="text-gray-500">Tax-exempt since</dt>
              <dd className="font-medium text-charcoal-900">{SITE.taxExemptSince}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Donations</dt>
              <dd className="font-medium text-charcoal-900">Tax deductible</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  )
}