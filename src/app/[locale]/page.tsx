"use client";

import Hero from "@/components/Hero";
import Job from "@/components/Job";
import Switch from "@/components/Switch";
import { useTranslations } from "next-intl";

export default function Index() {
  const t = useTranslations("Index");
  return (
    <>
      <Hero />
      <Job />
      <Switch />


    </>
  );
}
