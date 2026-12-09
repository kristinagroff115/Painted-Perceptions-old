import slide7 from '../assets/slide7.webp';

const Slide7 = () => {
  return (
    <section className="slide7">
      <div className="slide1-bg" style={{ backgroundImage: `url(${slide7})` }}></div>
      <div className="slide3-content slide7-content">
        <h2 className="slide3-heading slide7-heading">
          <span className="slide3-heading-line slide7-heading-line">A Flicker Of</span>
          <span className="slide3-heading-line slide7-heading-line">Curiosity</span>
        </h2>
        <div className="slide3-lines slide7-lines">
          <p className="slide3-line slide7-line"><span>A Shift In The Inner<br />Weather</span></p>
          <p className="slide3-line slide7-line"><span>A Sense Of Possibility<br />Returning</span></p>
          <p className="slide3-line slide7-line"><span>A Remembering Of What<br />You Already Know.</span></p>
        </div>
      </div>
    </section>
  );
};

export default Slide7;
