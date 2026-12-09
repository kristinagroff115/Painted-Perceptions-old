const WorkshopOfferings = ({ backgroundImage, title, highlight, items = [] }) => {
  return (
    <section
      className="workshop-offerings"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="container">
        <div className="style-heading">
          <h2>
            {title} {highlight && <span>{highlight}</span>}
          </h2>
        </div>
        <div className="workshop-offerings-list">
          {items.map((item, index) => (
            <div
              className={`row workshop-offering-card ${
                index % 2 === 1 ? "workshop-offering-card-reverse" : ""
              }`}
              key={`${item.title}-${index}`}
            >
              <div className="col-md-6">
                <img src= {item.image} />
              </div>
              <div className="col-md-6 workshop-offering-content">
                <span className="workshop-offering-count">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>
                  {item.title}
                  {item.highlightedTitle && <span>{item.highlightedTitle}</span>}
                </h3>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkshopOfferings;
