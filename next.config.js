/** @type {import('next').NextConfig} */
const nextConfig = {
  // App Router is now stable in Next.js 14, no experimental flag needed
  i18n: {
    locales: ['en', 'so', 'ar'],
    defaultLocale: 'en',
  },
}

module.exports = nextConfig
