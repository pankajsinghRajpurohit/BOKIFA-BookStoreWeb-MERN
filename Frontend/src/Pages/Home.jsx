import React from "react";
import Hero from "../Components/HomeComponent/Hero";
import ProductSection from "../Components/HomeComponent/ProductSection";
import Categories from "../Components/HomeComponent/Categories";
import ProductSection2 from "../Components/HomeComponent/ProductSection2";
import Banner from "../Components/HomeComponent/Banner";
import ProductSection3 from "../Components/HomeComponent/ProductSection3";
import PromoCards from "../Components/HomeComponent/PromCards";
import Picks from "../Components/HomeComponent/Picks";
import Authors from "../Components/HomeComponent/Authors";
import Testimonials from "../Components/HomeComponent/Testimonials";
import Features from "../Components/HomeComponent/Features";
import News from "../Components/HomeComponent/News";

function Home() {
  return (
    <div>
      <Hero />
      <ProductSection />
      <Categories />
      <ProductSection2 />
      <Banner />
      <ProductSection3 />
      <PromoCards />
      <Picks />
      <Authors />
      <Testimonials />
      <Features />
      <News />
    </div>
  );
}

export default Home;
