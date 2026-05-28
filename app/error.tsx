'use client'

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="container-page py-32 text-center">
      <h2 className="text-2xl font-bold text-charcoal-900">Something went wrong</h2>
      <p className="mt-2 text-gray-600">We couldn't load this content. Please try again.</p>
      <button onClick={reset} className="btn-primary mt-6">
        Try Again
      </button>
    </div>
  )
}