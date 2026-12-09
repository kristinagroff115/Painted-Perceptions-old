const WhyJoinWorkshops = ({
  backgroundImage,
  leftFlower,
  rightFlower,
  title,
  highlight,
  items = [],
}) => {
  return (
    <section
      className="why-join-workshops"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="container">
        <div className="why-join-heading">
          <h2>
            {title} {highlight && <span>{highlight}</span>}
          </h2>
        </div>
        <div className="why-join-grid">
          {items.map((item) => (
            <div className="why-join-item" key={item.title}>
              <div className="why-join-icon">
                <i className={item.icon}></i>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyJoinWorkshops;
