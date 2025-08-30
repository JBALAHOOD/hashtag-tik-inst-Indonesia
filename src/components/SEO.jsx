import React from 'react'
import { Helmet } from 'react-helmet-async'

const SEO = ({
  title = 'Generator Hashtag Indonesia - Viral di Instagram & TikTok',
  description = 'Generator hashtag gratis untuk Instagram dan TikTok. Buat hashtag viral yang relevan untuk konten Indonesia. Tingkatkan jangkauan dan engagement dengan hashtag yang tepat.',
  keywords = 'generator hashtag, hashtag instagram, hashtag tiktok, hashtag indonesia, viral hashtag, social media marketing, content creator, influencer tools',
  image = '/og-image.jpg',
  url = 'https://hashtag-generator-indonesia.com',
  type = 'website',
  author = 'Hashtag Generator Indonesia',
  structuredData = null
}) => {
  const fullTitle = title.includes('Generator Hashtag Indonesia') ? title : `${title} | Generator Hashtag Indonesia`
  const fullUrl = url.startsWith('http') ? url : `https://hashtag-generator-indonesia.com${url}`
  const fullImage = image.startsWith('http') ? image : `https://hashtag-generator-indonesia.com${image}`

  const defaultStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Generator Hashtag Indonesia",
    "description": description,
    "url": fullUrl,
    "applicationCategory": "SocialNetworkingApplication",
    "operatingSystem": "Web",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "IDR"
    },
    "creator": {
      "@type": "Organization",
      "name": "Generator Hashtag Indonesia"
    },
    "featureList": [
      "Generator hashtag Instagram",
      "Generator hashtag TikTok",
      "Hashtag trending Indonesia",
      "Tips penggunaan hashtag",
      "Analisis hashtag populer"
    ]
  }

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="id" />
      <meta name="geo.region" content="ID" />
      <meta name="geo.country" content="Indonesia" />
      
      {/* Canonical URL */}
      <link rel="canonical" href={fullUrl} />
      
      {/* Open Graph Meta Tags */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:site_name" content="Generator Hashtag Indonesia" />
      <meta property="og:locale" content="id_ID" />
      
      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImage} />
      <meta name="twitter:site" content="@hashtaggenerator" />
      
      {/* Additional Meta Tags */}
      <meta name="theme-color" content="#3B82F6" />
      <meta name="msapplication-TileColor" content="#3B82F6" />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData || defaultStructuredData)}
      </script>
      
      {/* Preconnect to external domains */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    </Helmet>
  )
}

export default SEO