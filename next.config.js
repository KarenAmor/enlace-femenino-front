/** @type {import('next').NextConfig} */
const nextConfig = {
  /**
   * Uncomment the i18n config below to enable internationalization with pages router
   * @see https://nextjs.org/docs/pages/building-your-application/routing/internationalization
   */
  /*
  i18n: {
    defaultLocale: 'co',
    locales: ['co', 'pa'],
    localeDetection: false,
  },
  */
  serverExternalPackages: ['pino', 'pino-pretty'],
  turbopack: {},
};

module.exports = nextConfig;
