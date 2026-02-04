import SectionHeading from './SectionHeading'
import { projects } from "../data/content"

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="Projects" subtitle="Selected Work" />

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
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