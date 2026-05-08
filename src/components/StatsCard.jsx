export default function StatsCard({ label, value, helper }) {
  return (
    <article className="statCard">
      <p>{label}</p>
      <strong>{value}</strong>
      <span>{helper}</span>
    </article>
  )
}
