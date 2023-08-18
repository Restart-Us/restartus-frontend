"use client";

import { useTranslations } from "next-intl";
import Link from "next-intl/link";

export default function Index() {
  const t = useTranslations("Index");
  return (
    <>
      <h1>{t("title")}</h1>
      <Link href="/" locale="pt">
        Switch to Portuguese
      </Link>
      <br />
      <Link href="/" locale="en">
        Switch to English
      </Link>
    </>
  );
}
