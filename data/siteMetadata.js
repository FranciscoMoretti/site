const siteMetadata = {
  title: 'Francisco Moretti',
  author: 'Francisco Moretti',
  description: 'Francisco Moretti is a software engineer at Alaro and the creator of ChatJS.',
  language: 'en-us',
  siteUrl: process.env.NEXT_PUBLIC_APP_URL || 'https://www.franciscomoretti.com',
  keywords: ['Francisco Moretti', 'Alaro', 'ChatJS', 'AI applications'],
  socialBanner: `${process.env.BASE_PATH || ''}/static/images/opengraph-image.png`,
  github: 'https://github.com/franciscomoretti',
  linkedin: 'https://www.linkedin.com/in/franciscomoretti/',
  x: 'https://x.com/franmoretti_',
  locale: 'en-US',
}

module.exports = siteMetadata
