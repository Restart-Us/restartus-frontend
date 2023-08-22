"use client";

import EconomyShop from "@/components/EconomyShop";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import InclusiveEconomy from "@/components/InclusiveEconomy";
import Job from "@/components/Job";
import Modal from "@/components/ModalEmail";
import ModalYoutube from "@/components/ModalYoutube";
import SocialImpact from "@/components/SocialImpact";
import Switch from "@/components/Switch";
import TheFutureOfWork from "@/components/TheFutureOfWork";
import WelcomeToSeasonOne from "@/components/WelcomeToSeasonOne";
import { useTranslations } from "next-intl";

export default function Index() {
  const t = useTranslations("Index");
  return (
    <>
      <Header />
      <Hero />
      <Job />
      <TheFutureOfWork />
      <WelcomeToSeasonOne />
      <SocialImpact />
      <InclusiveEconomy />
      <EconomyShop />
      <Switch />
      <Footer />
    </>
  );
}
