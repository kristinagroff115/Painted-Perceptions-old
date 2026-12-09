import slide9 from "../assets/slide9.webp";
import About from "../assets/about.png";
const Slide9 = () => {
  return (
    <section className="slide9">
      <div
        className="slide1-bg"
        style={{ backgroundImage: `url(${slide9})` }}
      ></div>
      <div className="slide9-content">
        <div className="slide9-photo-frame">
          <div
            className="slide9-photo"
            style={{ backgroundImage: `url(${About})` }}
          ></div>
        </div>
        <div className="slide9-copy">
          <p className="slide9-kicker">About</p>
          <h2 className="slide9-title">Linda Mae Upshaw, MIT</h2>
          <p className="slide9-body">
            This is dummy copy. It is not meant to be read. It has been placed
            here solely to demonstrate the look and feel of finished, typeset
            text. Only for show. He who searches for meaning here will be sorely
            disappointed.These words are here to provide the reader with a basic
            impression of how actual text will appear in its final presentation.
            Think of them merely as actors on a paper stage, in a performance
            devoid of content yet rich in form. That being the case, there is
            really no point in your continuing to read them.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Slide9;
