export default function SectionHeader({ title, description }) {
  return (
    <div>
        <span className="text-prim">Consigli pratici</span>
      <h2 className="titolo-section-header">{title}</h2>
      <span className="line"></span>
      <p className="desc-prim">{description}</p>
    </div>
  )
}
