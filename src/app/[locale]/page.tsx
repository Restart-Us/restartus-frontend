"use client";

import Hero from "@/components/Hero";
import Switch from "@/components/Switch";
import { useTranslations } from "next-intl";
import Link from "next-intl/link";

export default function Index() {
  const t = useTranslations("Index");
  return (
    <>
      <Hero />
      <Switch />


    </>
  );
}
