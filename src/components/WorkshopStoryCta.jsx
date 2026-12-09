const WorkshopStoryCta = ({ backgroundImage, quote, buttonLabel, buttonHref }) => {
  return (
    <section
      className="workshop-story-cta"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="container">
        <div className="workshop-story-cta-content">
          <span className="workshop-story-cta-mark">“</span>
          <h2>{quote}</h2>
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

export default WorkshopStoryCta;
