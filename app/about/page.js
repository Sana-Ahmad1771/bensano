import React from "react";
import StrengthSection from "../components/about/StrenghtSection";
import AboutHero from "../components/about/AboutHero";
import AboutSection from "../components/about/AboutSection";
import SaferEnvironment from "../components/about/SaferEnvironment";

export const metadata = {
  title: "About Us | Safecare Medical Industries - Building Safer Healthcare",
  description:
    "Learn about Safecare Medical Industries, established in 2016 by Bin Ali Group. We manufacture premium medical and dental infection control products under the Bensan and Denfiz brands, serving healthcare facilities globally.",
  alternates: {
    canonical: "https://bensano.com/about",
  },
  robots: "index, follow",
};

const Page = () => {
  return (
    <>
      <AboutHero />
      <AboutSection />
      <SaferEnvironment />
      <StrengthSection />
    </>
  );
};

export default Page;
