import { Awards } from '@/smart-cities/components/awards'
import { Beneficiaries } from '@/smart-cities/components/beneficiaries'
import { Companies } from '@/smart-cities/components/companies'
import { Differentiates } from '@/smart-cities/components/differentiates'
import { Footer } from '@/shared/components/footer'
import { Hero } from '@/smart-cities/components/hero'
import { HowItWorks } from '@/smart-cities/components/howItWorks'
import { JobMod } from '@/smart-cities/components/job-mod'
import { Municipalities } from '@/smart-cities/components/municipalities'
import { OurProducts } from '@/smart-cities/components/ourProducts'
import { Product } from '@/smart-cities/components/product'
import { Solutions } from '@/smart-cities/components/solutions'
import { TechSolution } from '@/smart-cities/components/techSolution'
import { UseCases } from '@/smart-cities/components/use-cases'
import { Workers } from '@/smart-cities/components/workers'
import { Metadata, ResolvingMetadata } from 'next'

type Props = {
  params?: { locale: string }
  searchParams?: { [key: string]: string | string[] | undefined }
}

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const en = {
    title: 'RestartUs Smart Cities',
    description:
      'We promote the transformation of the future of work in cities, offering access to strategic data, employability and AI-based tools.'
  }

  const pt = {
    title: 'RestartUs Smart Cities',
    description:
      'Promovemos a transformação do futuro do trabalho nas cidades, oferecendo acesso a dados estratégicos, empregabilidade e ferramentas baseadas em IA.'
  }

  return params?.locale === 'en' ? en : pt
}

export default function Index({ params, searchParams }: Props) {
  return (
    <>
      <Hero />
      <Awards />
      <Solutions />
      <UseCases />
      <JobMod />
      <Product />
      <Differentiates />
      <OurProducts />
      <TechSolution />
      <Beneficiaries />
      <Workers />
      <Companies />
      <Municipalities />
      <HowItWorks />
      <Footer />
    </>
  )
}
