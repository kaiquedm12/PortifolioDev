import { Html, Head, Main, NextScript } from 'next/document'

// Aplica o tema salvo antes da primeira pintura (padrão: escuro)
const themeScript = `(function(){try{if(localStorage.getItem('darkMode')!=='false'){document.documentElement.classList.add('dark')}}catch(e){document.documentElement.classList.add('dark')}})();`

export default function Document() {
  return (
    <Html lang="pt-BR" className="dark">
      <Head>
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0a0a0a" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
