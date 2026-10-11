type Props = { index: string; label: string; title: string; accent?: string };
export default function SectionHeading({ index, label, title, accent }: Props) {
  return <div className="section-heading"><p className="section-kicker">{index} / {label}</p><h2 className="poster-heading">{title}{accent && <span className="section-heading-accent">{accent}</span>}</h2></div>;
}
