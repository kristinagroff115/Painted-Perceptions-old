import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const useInnerPageScrollAnimations = (pageRef) => {
  useEffect(() => {
    if (!pageRef.current) return undefined;

    const ctx = gsap.context(() => {
      const sections = pageRef.current.querySelectorAll("section, footer.inner-page-footer");

      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { autoAlpha: 0, y: 55 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, [pageRef]);
};

export default useInnerPageScrollAnimations;
