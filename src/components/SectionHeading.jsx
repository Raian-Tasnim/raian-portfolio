export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-12">
      <p className="text-primary text-sm mb-2 uppercase tracking-wider">
        {subtitle}
      </p>
      <h2 className="text-4xl font-bold">
        {title}
      </h2>
    </div>
  )
}
