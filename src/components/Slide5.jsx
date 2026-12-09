import slide5 from '../assets/slide5.webp';

const Slide5 = () => {
  return (
    <section className="slide5">
      <div className="slide1-bg" style={{ backgroundImage: `url(${slide5})` }}></div>
      <div className="slide5-frame"></div>
      <div className="slide3-content slide5-content">
        <h2 className="slide3-heading slide5-heading">
          <span className="slide3-heading-line slide5-heading-line">Let the noise fall away</span>
        </h2>
        <div className="slide3-lines slide5-lines">
          <p className="slide3-line slide5-line heading"><span>Let the old patterns unclench</span></p>
          <p className="slide3-line slide5-line"><span>Let the colors inside you begin to move again, where<br /> sound, color and silence begin to meet</span></p>
        </div>
      </div>
    </section>
  );
};

export default Slide5;
