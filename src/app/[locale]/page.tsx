"use client";

import EconomyShop from "@/components/EconomyShop";
import Hero from "@/components/Hero";
import Job from "@/components/Job";
import SocialImpact from "@/components/SocialImpact";
import Switch from "@/components/Switch";
import TheFutureOfWork from "@/components/TheFutureOfWork";
import WelcomeToSeasonOne from "@/components/WelcomeToSeasonOne";
import { useTranslations } from "next-intl";

export default function Index() {
  const t = useTranslations("Index");
  return (
    <>
      <Hero />
      <Job />
      <TheFutureOfWork />
      <WelcomeToSeasonOne />
      <SocialImpact />
      <EconomyShop />
      <Switch />
    </>
  );
}
