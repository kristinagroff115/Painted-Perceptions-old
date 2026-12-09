const MemoirWorkshopCta = ({
  backgroundImage,
  title,
  highlight,
  description,
  buttonLabel,
  buttonHref,
}) => {
  return (
    <section
      className="memoir-workshop-cta"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="container">
        <div className="memoir-workshop-cta-content">
          <h2>
            {highlight && <span>{highlight}</span>} {title}
          </h2>
          {description && <p>{description}</p>}
          {buttonLabel && (
            <a href={buttonHref} className="designBtn">
              {buttonLabel}
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default MemoirWorkshopCta;
