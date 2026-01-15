import SectionHeading from './SectionHeading'

const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'React.js',
  'Next.js',
  'Tailwind CSS',
  'ASP.NET',
  'MySQL',
  'GitHub',
  'Postman',
]

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 bg-white/5 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="Skills" subtitle="Tech Stack" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map(skill => (
            <div
              key={skill}
              className="border border-white/10 p-6 rounded text-center hover:border-primary transition"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
