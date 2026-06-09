import Header from '@/contact/components/Header'
import { Main } from '@/contact/components/main/Main'
import { Footer } from '@/shared/components/footer'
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
    title: 'We Appreciate Your Interest',
    description:
      'At RestartUs, we value your interest in our platform and the innovative solutions we offer.'
  }

  const pt = {
    title: 'Apreciamos o Seu Interesse',
    description:
      'Na RestartUs, valorizamos o seu interesse na nossa plataforma e nas soluções inovadoras que oferecemos.'
  }

  const es = {
    title: 'Apreciamos Tu Interés',
    description:
      'En RestartUs, valoramos tu interés en nuestra plataforma y en las soluciones innovadoras que ofrecemos.'
  }

  const zh = {
    title: '感谢您的兴趣',
    description: '在 RestartUs，我们重视您对我们平台和我们提供的创新解决方案的兴趣。'
  }

  switch (locale) {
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
    <main className="bg-[#202124] text-white">
      <Header />
      <Main />
      <Footer />
    </main>
  )
}
