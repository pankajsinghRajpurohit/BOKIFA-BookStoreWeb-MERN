import React from "react";
import AboutBanner from "../Components/AboutComponent/AboutBanner";
import AboutMissionSection from "../Components/AboutComponent/AboutMissionSection";
import StorySection from "../Components/AboutComponent/StorySection";
import Client from "../Components/AboutComponent/Client";

function AboutUs() {
  return (
    <div>
      <AboutBanner />
      <AboutMissionSection />
      <StorySection />
      <Client />
    </div>
  );
}

export default AboutUs;
