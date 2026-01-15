import SectionHeading from './SectionHeading'

const projects = [
  {
    title: 'Tech-Store',
    desc: 'E-commerce platform with filtering & smooth UX',
    link: 'http://tech-store-iota-vert.vercel.app/',
  },
  {
    title: 'E-Tutor',
    desc: 'E-learning platform with video-based courses',
    link: 'http://etutor-navy.vercel.app/',
  },
  {
    title: 'Nex-Mail AI',
    desc: 'AI-powered email generator with tone selection',
    link: 'http://nexmail-ai.vercel.app/',
  },
  {
    title: 'Investmate',
    desc: 'Investment platform with withdraw functionality',
    link: 'http://investmate-nextjs.vercel.app/',
  },
]

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="Projects" subtitle="Selected Work" />

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map(project => (
            <a
              key={project.title}
              href={project.link}
              target="_blank"
              className="border border-white/10 p-8 rounded hover:border-primary transition block"
            >
              <h3 className="text-2xl font-bold mb-2">
                {project.title}
              </h3>
              <p className="text-gray-400">
                {project.desc}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
