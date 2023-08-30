import EconomyShop from "@/components/EconomyShop";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import InclusiveEconomy from "@/components/InclusiveEconomy";
import Job from "@/components/Job";
import SocialImpact from "@/components/SocialImpact";
import TheFutureOfWork from "@/components/TheFutureOfWork";
import WelcomeToSeasonOne from "@/components/WelcomeToSeasonOne";
import { Metadata, ResolvingMetadata } from "next";

type Props = {
  params?: { locale: string }
  searchParams?: { [key: string]: string | string[] | undefined }
}

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {

  const en = {
    title: 'RestartUs: The One-Stop Solution Portal &#8211; RestartUs Portugal: entre e comece a evoluir',
    description: 'Unlimited access to job opportunities and AI powered tools to transform your future today! RestartUs is now available in Portugal. Join our waitlist for',
  }

  const pt = {
    title: 'RestartUs Portugal: Evolução Recompensada - RestartUs Portugal: entre e comece a evoluir',
    description: 'Encontre empregos e ferramentas de IA para transformar o seu futuro profissional hoje! Não importa a sua área ou formação. Faça a sua inscrição gratuita',
  }

  return params?.locale === "en" ? en : pt;
}



export default function Index({ params, searchParams }: Props) {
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
      <Footer />
    </>
  );
}
