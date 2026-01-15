import SectionHeading from './SectionHeading'

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="Contact" subtitle="Get In Touch" />

        <p className="text-gray-400 leading-relaxed mb-6">
          📍 Dhaka, Bangladesh <br />
          📧 raiantasnim2411@gmail.com <br />
          📞 01709624076
        </p>

        <div className="flex gap-6">
          <a
            href="https://github.com/Raian-Tasnim"
            className="hover:text-primary"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/raian-tasnim/"
            className="hover:text-primary"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
