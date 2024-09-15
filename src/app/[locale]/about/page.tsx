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
    title: 'The Future of Work Within Everyone’s Reach',
    description:
      'We democratize access through an all-in-one platform adapted to the needs of any worker in the new global economy.'
  }

  const pt = {
    title: 'O Futuro do Trabalho ao Alcance de Todos',
    description:
      'Democratizamos o acesso através de uma plataforma all-in-one adaptada às necessidades de qualquer trabalhador inserido na nova economia global.'
  }

  const es = {
    title: 'El Futuro del Trabajo al Alcance de Todos',
    description:
      'Democratizamos el acceso a través de una plataforma todo en uno adaptada a las necesidades de cualquier trabajador en la nueva economía global.'
  }

  const zh = {
    title: '未来的工作人人可及',
    description: '我们通过一体化平台，满足全球新经济中每位劳动者的需求，民主化了获取途径。'
  }

  switch (params?.locale) {
    case 'en':
      return en
    case 'es':
      return es
    case 'zh':
      return zh
  }

  return pt
}

export default function Index({ params, searchParams }: Props) {
  return (
    <>
      <Hero />
      <Restartus />
      <Differentiates />
      {/* <OurProducts /> */}
      <TechSolution />
      <Beneficiaries />
      <Academy />
      <SmartCities />
      {/* <Municipalities /> */}
      <Values />
      <Footer />
    </>
  )
}
