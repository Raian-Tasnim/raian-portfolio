import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section
      id="about"
      className="py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="About Me" subtitle="Introduction" />

        <p className="max-w-3xl text-gray-400 leading-relaxed">
          I am a Front-End Developer with hands-on experience in HTML,
          CSS, JavaScript, React.js, and Next.js. I have worked on
          e-commerce, e-learning, email marketing, and investment
          platforms. I’ve also served as a Co-Team Lead, mentoring peers
          and ensuring timely project delivery.
        </p>
      </div>
    </section>
  )
}
