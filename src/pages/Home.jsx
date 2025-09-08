import React from "react";
import { FeaturesProduct, HeroSection, Recommended } from "@/components";
import { cloth, food, food2, phone, phones2 } from "@/assets";

const Home = () => {
  const images = [
    {
      src: food,
      alt: "Professional portrait of a woman",
    },
    {
      src: cloth,
      alt: "Scenic landscape with mountains and a lake",
    },
    {
      src: phone,
      alt: "Artistic photo of a girl with flowers",
    },
    {
      src: phones2,
      alt: "A dog wearing sunglasses",
    },
    {
      src: food2,
      alt: "Creative shot of a person from behind",
    },
  ];

  return (
    <section className="sm:px-16 px-6 sm:py-16 py-10">
      <HeroSection
        title="Shop Smarter, Live Better"
        subtitle="Discover the quality product at unbeatable prices"
        images={images}
      />
      <FeaturesProduct />
      {/* <Recommended /> */}
    </section>
  );
};

export default Home;
