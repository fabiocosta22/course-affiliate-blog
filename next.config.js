module.exports = {
  i18n: {
    locales: ['en-US'],
    defaultLocale: 'en-US',
  },
  // The free guides go out by email after signup; keep them out of search.
  async headers() {
    return [
      {
        source: '/guides/:path*',
        locale: false,
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ]
  },
}
