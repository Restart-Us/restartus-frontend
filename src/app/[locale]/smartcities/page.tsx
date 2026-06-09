import { Awards } from '@/smart-cities/components/awards'
import { Beneficiaries } from '@/smart-cities/components/beneficiaries'
import { Differentiates } from '@/smart-cities/components/differentiates'
import { Footer } from '@/shared/components/footer'
import { Hero } from '@/smart-cities/components/hero'
import { HowItWorks } from '@/smart-cities/components/howItWorks'
import { JobMod } from '@/smart-cities/components/job-mod'
import { MASPotential } from '@/smart-cities/components/mas-potential'
import { OurProducts } from '@/smart-cities/components/ourProducts'
import { Product } from '@/smart-cities/components/product'
import { Solutions } from '@/smart-cities/components/solutions'
import { TechSolution } from '@/smart-cities/components/techSolution'
import { UseCases } from '@/smart-cities/components/use-cases'
import { WorkforceEra } from '@/smart-cities/components/workforce-era'
import { WorkforceEngine } from '@/smart-cities/components/workforce-engine'
import { Metadata, ResolvingMetadata } from 'next'
import { headers } from 'next/headers'

type Props = {
  params?: Promise<{ locale: string }> | { locale: string }
  searchParams?: { [key: string]: string | string[] | undefined }
}

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const resolvedParams = params ? await params : undefined
  let locale = resolvedParams?.locale

  if (!locale) {
    const headersList = headers()
    locale = headersList.get('x-locale') || undefined
  }
  const en = {
    title: 'The Future of Work, Accessible to Everyone',
    description:
      'We democratize access through an all-in-one platform powered by AI tools, designed to adapt to the needs of every worker in the modern global economy.',
    openGraph: {
      title: 'The Future of Work, Accessible to Everyone',
      description:
        'We democratize access through an all-in-one platform powered by AI tools, designed to adapt to the needs of every worker in the modern global economy.',
    },
    twitter: {
      title: 'The Future of Work, Accessible to Everyone',
      description:
        'We democratize access through an all-in-one platform powered by AI tools, designed to adapt to the needs of every worker in the modern global economy.',
    },
  }

  const pt = {
    title: 'O Futuro do Trabalho, Acessível a Todos',
    description:
      'Democratizamos o acesso através de uma plataforma all-in-one com ferramentas de IA, projetada para se adaptar às necessidades de cada trabalhador na economia global moderna.',
    openGraph: {
      title: 'O Futuro do Trabalho, Acessível a Todos',
      description:
        'Democratizamos o acesso através de uma plataforma all-in-one com ferramentas de IA, projetada para se adaptar às necessidades de cada trabalhador na economia global moderna.',
    },
    twitter: {
      title: 'O Futuro do Trabalho, Acessível a Todos',
      description:
        'Democratizamos o acesso através de uma plataforma all-in-one com ferramentas de IA, projetada para se adaptar às necessidades de cada trabalhador na economia global moderna.',
    },
  }

  const es = {
    title: 'El Futuro del Trabajo, Accesible para Todos',
    description:
      'Democratizamos el acceso a través de una plataforma todo en uno con herramientas de IA, diseñada para adaptarse a las necesidades de cada trabajador en la economía global moderna.',
    openGraph: {
      title: 'El Futuro del Trabajo, Accesible para Todos',
      description:
        'Democratizamos el acceso a través de una plataforma todo en uno con herramientas de IA, diseñada para adaptarse a las necesidades de cada trabajador en la economía global moderna.',
    },
    twitter: {
      title: 'El Futuro del Trabajo, Accesible para Todos',
      description:
        'Democratizamos el acceso a través de una plataforma todo en uno con herramientas de IA, diseñada para adaptarse a las necesidades de cada trabajador en la economía global moderna.',
    },
  }

  const zh = {
    title: '未来的工作，人人可及',
    description:
      '我们通过由人工智能工具支持的一体化平台，使每个人都能平等地获得机会，该平台旨在适应现代全球经济中每位劳动者的需求。',
    openGraph: {
      title: '未来的工作，人人可及',
      description:
        '我们通过由人工智能工具支持的一体化平台，使每个人都能平等地获得机会，该平台旨在适应现代全球经济中每位劳动者的需求。',
    },
    twitter: {
      title: '未来的工作，人人可及',
      description:
        '我们通过由人工智能工具支持的一体化平台，使每个人都能平等地获得机会，该平台旨在适应现代全球经济中每位劳动者的需求。',
    },
  }

  switch (locale) {
    case 'pt':
      return pt
    case 'es':
      return es
    case 'zh':
      return zh
    default:
      return en
  }
}

export default function Index({ params, searchParams }: Props) {
  return (
    <>
      <Hero />
      <Awards />
      <Solutions />
      <UseCases />
      <JobMod />
      <WorkforceEngine />
      <WorkforceEra />
      <MASPotential />
      <Footer />
    </>
  )
}
