import React from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, BarChart, Users, CheckCircle } from 'lucide-react'
import SEO from '../components/SEO'

const Home = () => {
  const seoData = {
    title: 'Generator Hashtag Indonesia - Buat Hashtag Viral untuk Instagram & TikTok',
    description: 'Generator hashtag gratis terbaik untuk Instagram dan TikTok Indonesia. Buat hashtag viral yang relevan, tingkatkan engagement, dan jangkau audiens yang tepat dengan tools AI terdepan.',
    keywords: 'generator hashtag indonesia, hashtag instagram, hashtag tiktok, viral hashtag, social media marketing, content creator indonesia, influencer tools, hashtag trending, engagement instagram, marketing digital',
    url: '/home',
    structuredData: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Generator Hashtag Indonesia",
      "description": "Generator hashtag gratis terbaik untuk Instagram dan TikTok Indonesia",
      "url": "https://hashtag-generator-indonesia.com",
      "applicationCategory": "SocialNetworkingApplication",
      "operatingSystem": "Web",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "IDR"
      },
      "featureList": [
        "Generator hashtag Instagram otomatis",
        "Generator hashtag TikTok viral",
        "Hashtag trending Indonesia",
        "Tips optimasi social media",
        "Analisis hashtag populer"
      ],
      "audience": {
        "@type": "Audience",
        "audienceType": "Content creators, influencers, businesses in Indonesia"
      }
    }
  }

  const features = [
    {
      icon: Sparkles,
      title: "Generate Instan",
      description: "Dapatkan puluhan hashtag relevan dalam hitungan detik hanya dengan satu kata kunci."
    },
    {
      icon: BarChart,
      title: "Tingkatkan Jangkauan",
      description: "Gunakan hashtag yang tepat untuk meningkatkan visibilitas dan jangkauan konten Anda di Instagram & TikTok."
    },
    {
      icon: Users,
      title: "Target Audience Lokal",
      description: "Hashtag dioptimalkan untuk pasar Indonesia, membantu Anda terhubung dengan audiens yang tepat."
    },
    {
      icon: CheckCircle,
      title: "Mudah Digunakan",
      description: "Antarmuka yang bersih dan sederhana, dirancang untuk membantu Anda tanpa perlu registrasi."
    }
  ]

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <SEO {...seoData} />
      {/* Hero Section */}
      <div className="text-center max-w-4xl mx-auto mb-24">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          <span className="text-gradient">Viral dengan Hashtag</span>
          <br />
          <span className="text-gray-900">yang Tepat untuk Indonesia</span>
        </h1>
        <p className="text-xl text-muted max-w-2xl mx-auto leading-relaxed mb-10">
          Temukan hashtag terbaik untuk konten Instagram & TikTok Anda. Tingkatkan engagement dan jangkau audiens yang lebih luas dengan tool gratis kami.
        </p>
        <Link to="/generator">
          <button className="h-14 px-10 bg-primary hover:bg-primary-600 text-white rounded-xl font-bold text-lg transition-smooth hover-lift">
            Mulai Generate Gratis
          </button>
        </Link>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div key={index} className="card">
                <div className="w-12 h-12 gradient-bg rounded-2xl flex items-center justify-center mb-5">
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-muted leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-4xl mx-auto mt-24 text-center">
        <div className="bg-gradient-to-r from-primary/10 to-primary-400/10 rounded-3xl p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Siap Membuat Konten Anda <span className="text-gradient">Viral</span>?
          </h2>
          <p className="text-lg text-muted mb-8 max-w-2xl mx-auto">
            Bergabung dengan ribuan content creator Indonesia yang sudah merasakan peningkatan engagement dengan hashtag yang tepat.
          </p>
          <Link to="/generator">
            <button className="btn-primary text-lg px-8 py-4">
              Mulai Sekarang - Gratis!
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home