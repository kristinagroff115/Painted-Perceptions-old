import { useRef } from "react";
import innerBannerBg from "../assets/aboutBanner.png";
import offeringsBg from "../assets/workshopBackground.png";
import joinBg from "../assets/joinBackground.png";
import storyCtaBg from "../assets/LastSection.png";
import offeringOne from "../assets/WorkshopOne.png";
import offeringTwo from "../assets/WorkshopTwo.png";
import offeringThree from "../assets/WorkshopThree.png";
import Footer from "../components/footer";
import InnerBanner from "../components/innerBanner";
import WorkshopOfferings from "../components/WorkshopOfferings";
import WhyJoinWorkshops from "../components/WhyJoinWorkshops";
import WorkshopStoryCta from "../components/WorkshopStoryCta";
import TopTagline from '../components/TopTagline';
import useInnerPageScrollAnimations from "../components/useInnerPageScrollAnimations";

const WorkshopPage = () => {
  const pageRef = useRef(null);

  useInnerPageScrollAnimations(pageRef);

  return (
    <main className="workshop-page" ref={pageRef}>
        <TopTagline />
      <InnerBanner
        backgroundImage={innerBannerBg}
        eyebrow="Workshops"
        title="Turn Memories Into"
        highlightedText="Meaningful Stories."
        description="Memoir writing is not just about words-it is about preserving identity, emotion, and legacy. Our workshops are designed to help you uncover stories you did not know you held."
        buttons={[
          {
            label: "Join a Workshop",
            href: "#",
          },
        ]}
      />
      <WorkshopOfferings
        backgroundImage={offeringsBg}
        title="Our Workshop"
        highlight="Offerings"
        items={[
          {
            image: offeringOne,
            title: "Personal ",
            highlightedTitle: "Memoir Workshop",
            points: [
              "It is an interdisciplinary humanities and somatic workshop or 10 week course that uses movement, visual art, writing and music as a cognitive tools.",
              "A multi dimensional studio program, your life is treated as an every evolving work of art.",
            ],
          },
          {
            image: offeringTwo,
            title: "Family ",
            highlightedTitle: "Legacy Workshop",
            points: [
              "The course functions as a professional creative studio. Students explore inquiries supported by academic theorists, philosophers, and historical and contemporary",
              "Through creative writing, journaling, and tactile art-making, participants process and express complex ideas, culminating in a final project - performance or presentation, that illustrates their personal transformation.",
            ],
          },
          {
            image: offeringThree,
            title: "Corporate / Creative",
            highlightedTitle: "Writing Workshop",
            points: [
              "Leadership storytelling",
              "Personal branding through memoir writing",
              "Communication refinement",
            ],
          },
        ]}
      />
      <WhyJoinWorkshops
        backgroundImage={joinBg}
        title="Why Join Our"
        highlight="Workshops?"
        items={[
          {
            icon: "fa-solid fa-user-group",
            title: "Critical Analysis:",
            description: "Students will analyze how visual art, jazz, blues, and performance serve as tools for identity formation and historical resistance.",
          },
          {
            icon: "fa-solid fa-brain",
            title: "Somatic - movement Integration",
            description: " Students will use rhythm, tactile art, and movement to physically process the emotional and intellectual themes of the course.",
          },
          {
            icon: "fa-solid fa-pen-nib",
            title: "Creative Synthesis",
            description: "Students will demonstrate their personal becoming by designing and presenting a final performance or visual art piece.",
          },
          {
            icon: "fa-solid fa-star",
            title: "Confidence In Personal Expression",
            description: "Gain The Confidence To Write And Share Your Story With Impact",
          },
        ]}
      />
      <WorkshopStoryCta
        backgroundImage={storyCtaBg}
        quote="Your story deserves to be told before it becomes a memory."
        buttonLabel="Join A Workshops"
        buttonHref="#"
      />
      <Footer className="inner-page-footer" />
    </main>
  );
};

export default WorkshopPage;
