import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 bg-white/5 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="Experience" subtitle="Career" />

        <div className="border border-white/10 p-8 rounded">
          <h3 className="text-xl font-bold">
            Web Developer Intern – The NexGenix Ltd.
          </h3>

          <p className="text-gray-400 mt-2">
            September 2025 – December 2025
          </p>

          <ul className="mt-4 list-disc list-inside text-gray-400 space-y-2">
            <li>Worked on multiple web applications</li>
            <li>Acted as Co-Team Lead</li>
            <li>Mentored and trained team members</li>
            <li>Ensured timely project delivery</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
