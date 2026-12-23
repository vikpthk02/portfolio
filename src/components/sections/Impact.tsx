import { lazy, Suspense } from 'react'
import SectionHeading from '../ui/SectionHeading'

const MetricGauges = lazy(() => import('../d3/MetricGauges'))

export default function Impact() {
  return (
    <section id="impact" aria-labelledby="impact-title" className="relative mx-auto max-w-6xl scroll-mt-20 px-5 py-14 md:py-20">
      <SectionHeading id="impact-title" index="03" label="impact" title="Measurable results" />
      <div className="mt-12 min-h-[320px]">
        <Suspense fallback={<div className="h-[320px]" aria-hidden="true" />}>
          <MetricGauges />
        </Suspense>
      </div>
    </section>
  )
}
