"use client";

import IntroSlide from "@/ui/IntroSlide";
import VehicleSlide from "@/ui/VehicleSlide";

interface SlideProps {
  title: string;
  description: string;
  videoSrc: string;
  altText: string;
}

const slidesData: SlideProps[] = [
  {
    title: "Passenger vehicles",
    description: "Revving up Nonwoven innovation from interior to exterior.",
    videoSrc: "/assets/supreme_group_assets/Passenger Alpha.bc06b347f5b526ad9a60.mp4",
    altText: "Car render",
  },
  {
    title: "Commercial vehicles",
    description: "Advancing Nonwoven engineering for heavy-duty vehicles.",
    videoSrc: "/assets/supreme_group_assets/Commercial Alpha.92c92d40f9116c837d1d.mp4",
    altText: "Commercial vehicle render",
  },
  {
    title: "Passenger vehicles",
    description: "Revving up Nonwoven innovation from interior to exterior.",
    videoSrc: "/assets/supreme_group_assets/Front.8f5fda304d3095ab6b02.mp4",
    altText: "Front render",
  },
  
  {
    title: "Passenger vehicles",
    description: "Revving up Nonwoven innovation from interior to exterior.",
    videoSrc: "/assets/supreme_group_assets/Cabin.3260d3e4f52b3804dae5.mp4",
    altText: "Cabin render",
  },
  {
    title: "Passenger vehicles",
    description: "Revving up Nonwoven innovation from interior to exterior.",
    videoSrc: "/assets/supreme_group_assets/Trunk.54bfaa734c0395172c08.mp4",
    altText: "Trunk render",
  },
  {
    title: "Passenger vehicles",
    description: "Revving up Nonwoven innovation from interior to exterior.",
    videoSrc: "/assets/supreme_group_assets/Exterior.a127ebb308e655c7e32c.mp4",
    altText: "Exterior",
  },
];

const SlideShow = () => {
  return (
    <>
      <IntroSlide />
      {slidesData.map((slide, index) => (
        <VehicleSlide
          key={index}
          title={slide.title}
          description={slide.description}
          videoSrc={slide.videoSrc}
          altText={slide.altText}
        />
      ))}
    </>
  );
};

export default SlideShow;
