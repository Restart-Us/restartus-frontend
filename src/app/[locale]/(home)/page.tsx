import EconomyShop from '@/components/EconomyShop'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import InclusiveEconomy from '@/components/InclusiveEconomy'
import Job from '@/components/Job'
import JobListings from '@/components/JobListing'
import PopularJobListings from '@/components/PopularJobListings'
import ShowPopup from '@/components/ShowPopup'
import SocialImpact from '@/components/SocialImpact'
import TheFutureOfWork from '@/components/TheFutureOfWork'
import WelcomeToSeasonOne from '@/components/WelcomeToSeasonOne'
import { Metadata, ResolvingMetadata } from 'next'

type Props = {
  params?: Promise<{ locale: string }> | { locale: string }
  searchParams?: { [key: string]: string | string[] | undefined }
}

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const resolvedParams = params ? await params : undefined
  const locale = resolvedParams?.locale

  const en = {
    title: "RestartUs – the all-in-one job seekers' solution, find jobs using AI, enhance your CV",
    description:
      'Find top jobs in under a second & essential tools for workers of any sector or educational level.'
  }

  const pt = {
    title:
      'RestartUs Portugal - encontre empregos em 1 segundo, recolocação profissional, CV personalizado',
    description:
      'Descubra as últimas ofertas de emprego em Portugal! Portal gratuito que utiliza IA e traz as melhores ferramentas para profissionais de todas as áreas.'
  }

  return locale === 'en' ? en : pt
}

export default function Index({ params, searchParams }: Props) {
  return (
    <>
      <Header />
      <Hero />
      <Job />
      <TheFutureOfWork />
      <JobListings />
      <PopularJobListings />
      <WelcomeToSeasonOne />
      <SocialImpact />
      <InclusiveEconomy />
      <EconomyShop />
      <Footer />
      <ShowPopup />
    </>
  )
}
