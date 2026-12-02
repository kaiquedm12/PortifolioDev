import Head from 'next/head'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Featured from '../components/Featured'
import Projects from '../components/Projects'
import Stack from '../components/Stack'
import Languages from '../components/Languages'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Head>
        <title>Kaique Demetrio — Desenvolvedor Full Stack</title>
        <meta
          name="description"
          content="Portfólio de Kaique Demetrio, desenvolvedor full stack: React, Next.js, Node.js, Java, C#, Python, mobile, IoT e IA."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Kaique Demetrio — Desenvolvedor Full Stack" />
        <meta property="og:description" content="Web, mobile, IoT & IA. Projetos, stack e contato." />
        <meta property="og:image" content="/kaiquehoje.jpeg" />
      </Head>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Featured />
        <Projects />
        <Stack />
        <Languages />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
