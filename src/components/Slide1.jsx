import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import bgImage from '../assets/backgroundImage.webp';
import SlideText from '../assets/SlideText.webp';

const Slide1 = () => {
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { opacity: 0, },
        { opacity: 1, duration: 6, ease: 'power2.out' }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="slide1">
      <div className="slide1-bg" style={{ backgroundImage: `url(${bgImage})` }}></div>
      <div className="slide1-shade"></div>
      <img ref={textRef} className="slide1-text-image" src={SlideText} alt="Slide text" />
    </section>
  );
};

export default Slide1;
