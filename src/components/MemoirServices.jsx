const MemoirServices = ({ title, highlight, services, image = [] }) => {
  return (
    <section className="memoir-services">
      <div className="container">
        <div className="style-heading memoir-services-heading">
          <h2>
            {title} {highlight && <span>{highlight}</span>}
          </h2>
        </div>
        <div className="memoir-services-grid">
          {services.map((service, index) => (
            <div className="memoir-service-card" key={service.title}>
              <span className="memoir-service-count">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="memoir-service-icon">
                <img src={service.image} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="memoir-service-divider"></div>
              <h4>{service.priceTitle}</h4>
              <strong>{service.price}</strong>
              {service.buttonLabel && (
                <a href={service.buttonHref} className="designBtn">
                  {service.buttonLabel}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MemoirServices;
