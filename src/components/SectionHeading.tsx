type Props = { index: string; eyebrow: string; title: string; description?: string; titleId: string };

export function SectionHeading({ index, eyebrow, title, description, titleId }: Props) {
  return (
    <div className="section-heading">
      <div className="section-heading__index">{index}</div>
      <div className="section-heading__main">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={titleId}>{title}</h2>
      </div>
      {description ? <p className="section-heading__description">{description}</p> : null}
    </div>
  );
}
