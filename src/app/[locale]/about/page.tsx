import { SmartCities } from '@/about/components/smart-cities'
import { Differentiates } from '@/about/components/differentiates'
import { Footer } from '@/about/components/footer'
import { Hero } from '@/about/components/hero'
import { Values } from '@/about/components/values'
import { Academy } from '@/about/components/academy'
import { Metadata, ResolvingMetadata } from 'next'
import { OurProducts } from '@/about/components/ourProducts'
import { TechSolution } from '@/about/components/techSolution'
import { Beneficiaries } from '@/about/components/beneficiaries'

import { Restartus } from '@/about/components/restartus'
import { Municipalities } from '@/about/components/municipalities'

type Props = {
  params?: { locale: string }
  searchParams?: { [key: string]: string | string[] | undefined }
}

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const en = {
    title: '',
    description: ''
  }

  const pt = {
    title: 'O Futuro do Trabalho ao Alcance de Todos',
    description:
      'Democratizamos o acesso através de uma plataforma all-in-one adaptada às necessidades de qualquer trabalhador inserido na nova economia global.'
  }

  return params?.locale === 'en' ? en : pt
}

export default function Index({ params, searchParams }: Props) {
  return (
    <>
      <Hero />
      <Restartus />
      <Differentiates />
      <OurProducts />
      <TechSolution />
      <Beneficiaries />
      <Academy />
      <SmartCities />
      <Municipalities />
      <Values />
      <Footer />
    </>
  )
}
