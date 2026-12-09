import slide3 from '../assets/slide3.webp';

const Slide3 = () => {
  return (
    <section className="slide3">
      <div className="slide1-bg" style={{ backgroundImage: `url(${slide3})` }}></div>
      <div className="slide3-frame"></div>
      <div className="slide3-content">
        <h2 className="slide3-heading">
          <span className="slide3-heading-line">Time To Try A</span>
          <span className="slide3-heading-line">Different Way</span>
        </h2>
        <div className="slide3-lines">
          <p className="slide3-line"><span>A Way Of Listening</span></p>
          <p className="slide3-line"><span>A Way Of Seeing</span></p>
          <p className="slide3-line"><span>A Way Of Feeling</span></p>
          <p className="slide3-line"><span>A Way Of Being With Yourself</span></p>
        </div>
      </div>
    </section>
  );
};

export default Slide3;
