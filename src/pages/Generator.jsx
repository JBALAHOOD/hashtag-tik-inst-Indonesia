import React, { useState } from 'react'
import HashtagForm from '../components/HashtagForm'
import HashtagResults from '../components/HashtagResults'
import SEO from '../components/SEO'
import { HashtagGenerator } from '../utils/hashtagGenerator'

const Generator = () => {
  const [hashtags, setHashtags] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const seoData = {
    title: 'Generator Hashtag Gratis - Buat Hashtag Instagram & TikTok Viral',
    description: 'Tool generator hashtag gratis untuk membuat hashtag viral Instagram dan TikTok. Pilih niche, platform, dan dapatkan hingga 50 hashtag relevan dalam sekali klik. Tingkatkan engagement konten Anda!',
    keywords: 'generator hashtag gratis, buat hashtag instagram, hashtag tiktok viral, tool hashtag, hashtag maker, social media tools, content creator tools, hashtag generator indonesia',
    url: '/generator',
    structuredData: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "Hashtag Generator Tool",
      "description": "Tool gratis untuk generate hashtag Instagram dan TikTok yang viral dan relevan",
      "applicationCategory": "SocialNetworkingApplication",
      "operatingSystem": "Web",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "IDR"
      },
      "featureList": [
        "Generate hingga 50 hashtag",
        "Support Instagram dan TikTok",
        "Berbagai niche dan kategori",
        "Copy hashtag dengan mudah",
        "Hashtag trending Indonesia"
      ]
    }
  }

  const generator = new HashtagGenerator()

  const handleGenerate = async (keyword, options) => {
    setIsLoading(true)
    setError(null)
    
    try {
      // Simulate API delay for better UX
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const generatedHashtags = generator.generateHashtags(keyword, options)
      setHashtags(generatedHashtags)
    } catch (err) {
      setError('Terjadi kesalahan saat generate hashtag. Silakan coba lagi.')
      console.error('Generation error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopyAll = (allHashtags) => {
    // Optional: Track analytics or show additional feedback
    console.log('All hashtags copied:', allHashtags)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <SEO {...seoData} />
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Generator Hashtag
            <span className="gradient-text"> Indonesia</span>
          </h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Buat hashtag yang viral dan relevan untuk konten Instagram dan TikTok Anda
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="max-w-2xl mx-auto mb-8">
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Form Section */}
        <div className="mb-12">
          <HashtagForm onGenerate={handleGenerate} isLoading={isLoading} />
        </div>

        {/* Results Section */}
        <HashtagResults hashtags={hashtags} onCopyAll={handleCopyAll} />
      </div>
    </div>
  )
}

export default Generator