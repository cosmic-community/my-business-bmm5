import Link from 'next/link'
import { SITE } from '@/lib/site'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-charcoal-950 text-gray-400 mt-20">
      <div className="container-page py-12 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">🚒</span>
            <span className="text-white font-bold">{SITE.shortName}</span>
          </div>
          <p className="text-sm leading-relaxed">{SITE.description}</p>
          <p className="text-xs mt-4 text-gray-500">
            EIN: {SITE.ein} · 501(c)(3) · Tax-exempt since {SITE.taxExemptSince}
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Explore
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/programs" className="hover:text-white transition">Programs</Link></li>
            <li><Link href="/team" className="hover:text-white transition">Our Team</Link></li>
            <li><Link href="/testimonials" className="hover:text-white transition">Testimonials</Link></li>
            <li><Link href="/about" className="hover:text-white transition">About</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Contact
          </h3>
          <ul className="space-y-2 text-sm">
            <li>{SITE.location}</li>
            <li>
              <a href={`tel:${SITE.phoneHref}`} className="hover:text-white transition">
                {SITE.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="hover:text-white transition">
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-6 text-xs text-gray-500 text-center">
          © {year} {SITE.name}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}