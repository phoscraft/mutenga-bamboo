/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'http', hostname: 'localhost' },
      { protocol: 'https', hostname: 'localhost' },
      { protocol: 'http', hostname: 'mutengabamboo.co.zw' },
      { protocol: 'https', hostname: 'mutengabamboo.co.zw' }
    ]
  },
  compiler: {
    styledComponents: {
      displayName: true,
      ssr: true
    }
  }
}
