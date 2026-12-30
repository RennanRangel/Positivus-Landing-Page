function SectionHeading({ title, description }) {
  return (
    <div className="section-heading">
      <h2>
        <span>{title}</span>
      </h2>
      <p>{description}</p>
    </div>
  );
}

export default SectionHeading;
