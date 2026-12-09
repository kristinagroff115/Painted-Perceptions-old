import { useRef } from "react";
import memoirBannerBg from "../assets/proseBackground.png";
import proseWriting from "../assets/proseWriting.png";
import servicesBg from "../assets/servicesBackground.png";
import serviceOne from "../assets/serviceOne.png";
import serviceTwo from "../assets/serviceTwo.png";
import serviceThree from "../assets/serviceThree.png";
import Footer from "../components/footer";
import InnerBanner from "../components/innerBanner";
import MemoirServices from "../components/MemoirServices";
import MemoirWorkshopCta from "../components/MemoirWorkshopCta";
import MemoirInquirySection from "../components/MemoirInquirySection";
import ContactBg from "../assets/contactBg.png";
import TopTagline from '../components/TopTagline';
import useInnerPageScrollAnimations from "../components/useInnerPageScrollAnimations";


const ProsePage = () => {
  const pageRef = useRef(null);

  useInnerPageScrollAnimations(pageRef);

  return (
    <main className="prose-page" ref={pageRef}>
      <TopTagline />
      <InnerBanner
        backgroundImage={memoirBannerBg}
        eyebrow="Memoir Writing"
        title="Your Life, Written As A"
        highlightedText="Legacy Worth Keeping."
        description={[
          "Every life is a collection of extraordinary moments from family celebrations filled with laughter to personal adventures, vacations, and quiet milestones. Yet, too often, these priceless memories remain scattered across old photo boxes or trapped in fading albums.",
          "Imagine the profound joy of seeing your legacy, or the history of someone you love, beautifully preserved in an elegant, professional book to be passed down for generations.",
          "By hiring a professional to write for you, you get the absolute convenience of a stress-free process: you simply share your favorite stories, and I handle the entire creative process of bringing them to life.",
        ]}
        buttons={[
          {
            label: "Begin Your Story",
            href: "#",
          },
          {
            label: "Explore Services",
            href: "#",
          },
        ]}
      />
      <MemoirServices
        title="Memoir"
        highlight="Services"
        services={[
          {
            image: serviceOne,
            title: "The Memoir Consultant",
            description: "Professional coaching and structured guidance for those who want to write their own stories but need an expert eye.",
            priceTitle: "Custom Pricing",
            price: "(inquire for packages)",
          },
          {
            image: serviceThree,
            title: "Story & Photo Legacy Book",
            description: "A beautiful hardcover book seamlessly combining curated photographs with professionally written short stories of milestones, vacations, or family history.",
            priceTitle: "Approx. 125 pages",
            price: "$900 - $1,500",
            buttonLabel: "Create My Legacy Book",
            buttonHref: "#",
          },
          {
            image: serviceTwo,
            title: "The Authentic Full-Length Memoir",
            description: "The ultimate flagship service. A deep-dive, full-length ghostwritten biography capturing your ancestry, philosophy, and life story.",
            priceTitle: "Up to 250 pages",
            price: "$5,000 And Up",
            buttonLabel: "Start Full Memoir",
            buttonHref: "#",
          },
        ]}
      />
      <MemoirWorkshopCta
        backgroundImage={proseWriting}
        title="Workshops"
        highlight="Memoir Writing"
        description="Unlocking the writer within. I host engaging, interactive workshops designed to help individuals, community groups, and families learn how to structure their memories, overcome writer's block, and begin drafting their own life stories."
        buttonLabel="Inquire About Workshops"
        buttonHref="#"
      />
      <MemoirInquirySection
        backgroundImage={ContactBg}
        inquiries={[
          {
            title: "Let’s Connect",
            subtitle: "Have question or want to learn more",
            buttonLabel: "Send Inquiry",
            fields: [
              { label: "Name :", name: "name", placeholder: "Name" },
              { label: "Email :", name: "email", type: "email", placeholder: "info@gmail.com" },
              { label: "Phone :", name: "phone", placeholder: "+123456789" },
              { label: "I’m Interested In :", name: "interest", type: "select", placeholder: "Select", options: ["Memoir Consultant", "Legacy Book", "Full Memoir", "Workshop"] },
              { label: "Message :", name: "message", type: "textarea", placeholder: "Write Your Message" },
            ],
          },
          {
            title: "Book Your Legacy",
            subtitle: "Secure your book order here",
            variant: "memoir-book-card",
            buttonLabel: "Send Inquiry",
            fields: [
              { label: "Select Package:", name: "photo_book", type: "checkbox", placeholder: "Photo Book (Approx 125 pages)", className: "memoir-package-field" },
              { label: "", name: "full_memoir", type: "checkbox", placeholder: "Full Memoir (Up to 250 pages)", className: "memoir-package-option" },
              { label: "", name: "gift", type: "checkbox", placeholder: "Is this a gift?", className: "memoir-gift-field" },
              { label: "Cardholder Name:", name: "cardholder", placeholder: "name on card", className: "memoir-field-wide" },
              { label: "Card Number:", name: "card_number", placeholder: "name on card", className: "memoir-field-wide" },
              { label: "Expiration:", name: "expiration", placeholder: "MM/YY" },
              { label: "CVV:", name: "cvv", placeholder: "123" },
              { label: "Billing Address:", name: "billing", placeholder: "123 your street, City, State, ZIP", className: "memoir-field-wide" },
            ],
          },
        ]}
      />
      <Footer className="inner-page-footer" />
    </main>
  );
};

export default ProsePage;
