import Link from 'next/link'
import { SITE } from '@/lib/site'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero-gradient text-white">
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://imgix.cosmicjs.com/c84cd620-5ae7-11f1-8f10-3bfb47a5cb5d-autopilot-photo-1486825586573-7131f7991bdd-1780008696947.jpeg?w=2400&h=1200&fit=crop&auto=format,compress"
          alt="Firefighters in action"
          className="w-full h-full object-cover"
          width={2400}
          height={1200}
        />
      </div>
      <div className="relative container-page py-24 sm:py-32">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-400 ring-1 ring-white/20">
            501(c)(3) Nonprofit · {SITE.location}
          </span>
          <h1 className="mt-6 text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
            Protecting Those Who <span className="text-amber-400">Protect Us</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-200 max-w-2xl leading-relaxed">
            {SITE.description} We provide education, resources, and support to safeguard
            firefighter safety and health across Florida.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/programs" className="btn-primary">
              Explore Our Programs
            </Link>
            <Link href="/contact" className="btn-ghost">
              Get In Touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}