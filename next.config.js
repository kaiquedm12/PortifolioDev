/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // As páginas antigas agora são seções da página inicial
  async redirects() {
    return [
      { source: '/sobre', destination: '/#about', permanent: true },
      { source: '/projetos', destination: '/#projects', permanent: true },
      { source: '/contato', destination: '/#contact', permanent: true },
    ]
  },
}

module.exports = nextConfig
