import { Beneficiaries } from '@/smart-cities/components/beneficiaries'
import { Companies } from '@/smart-cities/components/companies'
import { Differentiates } from '@/smart-cities/components/differentiates'
import { Footer } from '@/smart-cities/components/footer'
import { Hero } from '@/smart-cities/components/hero'
import { HowItWorks } from '@/smart-cities/components/howItWorks'
import { Municipalities } from '@/smart-cities/components/municipalities'
import { OurProducts } from '@/smart-cities/components/ourProducts'
import { Product } from '@/smart-cities/components/product'
import { TechSolution } from '@/smart-cities/components/techSolution'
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
      {/* <button
        // variant="link"
        className="bg-red-500 text-[white] hover:underline  min-[1150px]:flex"
      >
        Produtinhjo
      </button>
      <div className="bg-red-50 text-white w-full h-40">asdasd</div> */}
      <Hero />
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
