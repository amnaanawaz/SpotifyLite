export default function Section({ title, children }) {
  return (
    <section className="music-section">
      <h2>{title}</h2>
      <div className="card-grid">{children}</div>
    </section>
  )
}
