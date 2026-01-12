import TopBar from "@/components/TopBar";
import React from "react";
import Menu from "@/components/Menu";
import Hero from "@/components/Hero";
import Serv from "@/components/Serv";
import WhyUs from "@/components/WhyUs";
import About from "@/components/About";
import Testimionials from "@/components/Testimionials";
import Emergency from "@/components/Emergency";
import Footer from "@/components/Footer";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";

const page = () => {
  return (
    <section>
      <TopBar />
      <Menu />
      <Hero />
      <Serv />
      <About />
      <WhyUs />
      <Testimionials />
      <Emergency />
      <Faq />
      <Contact/>
      <Footer />
    </section>
  );
};

export default page;
