"use client";

import IntroSlide from "@/ui/IntroSlide";
import VehicleSlide from "@/ui/VehicleSlide";

interface SlideProps {
  title: string;
  description: string;
  imageSrc: string;
  altText: string;
}

const slidesData: SlideProps[] = [
  {
    title: "Passenger vehicles",
    description: "Revving up Nonwoven innovation from interior to exterior.",
    imageSrc: "/assets/car.png",
    altText: "Car render",
  },
  {
    title: "Passenger vehicles",
    description: "Revving up Nonwoven innovation from interior to exterior.",
    imageSrc: "/assets/cabin.png",
    altText: "Cabin render",
  },
  {
    title: "Commercial vehicles",
    description: "Advancing Nonwoven engineering for heavy-duty vehicles.",
    imageSrc: "/assets/truck.png",
    altText: "Commercial vehicle render",
  },
  {
    title: "Passenger vehicles",
    description: "Revving up Nonwoven innovation from interior to exterior.",
    imageSrc: "/assets/front.png",
    altText: "Front render",
  },
  {
    title: "Passenger vehicles",
    description: "Revving up Nonwoven innovation from interior to exterior.",
    imageSrc: "/assets/trunk.png",
    altText: "Trunk render",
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
          imageSrc={slide.imageSrc}
          altText={slide.altText}
        />
      ))}
    </>
  );
};

export default SlideShow;
