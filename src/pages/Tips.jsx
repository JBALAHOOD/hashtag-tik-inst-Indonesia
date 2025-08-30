import React from 'react'
import { Lightbulb, Target, TrendingUp, Users, Instagram, Hash, CheckCircle } from 'lucide-react'
import SEO from '../components/SEO'

const Tips = () => {
  const seoData = {
    title: 'Tips & Trik Hashtag Instagram TikTok - Panduan Lengkap 2024',
    description: 'Panduan lengkap tips dan trik menggunakan hashtag Instagram dan TikTok untuk meningkatkan engagement. Pelajari strategi hashtag viral, cara riset hashtag, dan best practices untuk content creator Indonesia.',
    keywords: 'tips hashtag instagram, trik hashtag tiktok, cara menggunakan hashtag, strategi hashtag viral, riset hashtag, best practices hashtag, panduan hashtag indonesia, social media tips',
    url: '/tips',
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "Tips & Trik Hashtag Instagram TikTok - Panduan Lengkap 2024",
      "description": "Panduan lengkap tips dan trik menggunakan hashtag Instagram dan TikTok untuk meningkatkan engagement",
      "author": {
        "@type": "Organization",
        "name": "Generator Hashtag Indonesia"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Generator Hashtag Indonesia"
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://hashtag-generator-indonesia.com/tips"
      },
      "articleSection": "Social Media Marketing",
      "keywords": "hashtag tips, instagram marketing, tiktok strategy, social media growth"
    }
  }

  const tips = [
    {
      icon: Target,
      title: "Pilih Hashtag yang Relevan",
      content: "Gunakan hashtag yang benar-benar sesuai dengan konten Anda. Hashtag yang relevan akan menarik audiens yang tepat dan meningkatkan engagement.",
      examples: ["#makanansehat untuk konten resep sehat", "#wisatabali untuk konten traveling di Bali"]
    },
    {
      icon: TrendingUp,
      title: "Kombinasi Hashtag Populer dan Niche",
      content: "Campurkan hashtag populer dengan hashtag niche. Hashtag populer memberikan jangkauan luas, sementara hashtag niche menargetkan audiens spesifik.",
      examples: ["Populer: #indonesia #viral", "Niche: #kulinerjogja #fashionhijab"]
    },
    {
      icon: Users,
      title: "Gunakan Hashtag Lokal Indonesia",
      content: "Manfaatkan hashtag lokal untuk menjangkau audiens Indonesia. Ini sangat efektif untuk bisnis lokal dan konten berbahasa Indonesia.",
      examples: ["#jakarta #bandung #surabaya", "#indonesiaku #wonderfulindonesia"]
    }
  ]

  const platformTips = [
    {
      platform: "Instagram",
      icon: Instagram,
      color: "bg-pink-500",
      tips: [
        "Gunakan maksimal 30 hashtag per post",
        "Letakkan hashtag di komentar pertama untuk tampilan yang lebih bersih",
        "Variasikan hashtag di setiap post untuk menghindari shadowban",
        "Gunakan hashtag di Instagram Stories (maksimal 10)",
        "Riset hashtag kompetitor untuk inspirasi"
      ]
    },
    {
      platform: "TikTok",
      icon: Hash,
      color: "bg-black",
      tips: [
        "3-5 hashtag yang relevan lebih efektif daripada banyak hashtag",
        "Gunakan hashtag trending untuk meningkatkan visibilitas",
        "Kombinasikan hashtag umum dengan hashtag niche",
        "Perhatikan hashtag challenge yang sedang viral",
        "Gunakan hashtag lokasi untuk audiens lokal"
      ]
    }
  ]

  const faqs = [
    {
      question: "Berapa banyak hashtag yang sebaiknya digunakan?",
      answer: "Untuk Instagram, gunakan maksimal 30 hashtag. Untuk TikTok, 3-5 hashtag yang relevan lebih efektif. Kualitas lebih penting daripada kuantitas."
    },
    {
      question: "Apa itu shadowban dan bagaimana menghindarinya?",
      answer: "Shadowban adalah ketika konten Anda tidak muncul di hasil pencarian hashtag. Hindari dengan tidak menggunakan hashtag yang sama berulang-ulang, jangan gunakan hashtag yang dilarang, dan variasikan hashtag Anda."
    },
    {
      question: "Bagaimana cara riset hashtag yang efektif?",
      answer: "Lihat hashtag yang digunakan kompetitor, gunakan tools seperti generator hashtag, perhatikan hashtag trending, dan analisis performa hashtag Anda secara berkala."
    },
    {
      question: "Apakah hashtag berbahasa Indonesia efektif?",
      answer: "Sangat efektif untuk menjangkau audiens Indonesia. Kombinasikan hashtag bahasa Indonesia dengan hashtag bahasa Inggris untuk jangkauan yang lebih luas."
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <SEO {...seoData} />
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Tips & Trik
            <span className="gradient-text"> Hashtag</span>
          </h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Pelajari strategi terbaik untuk menggunakan hashtag dan meningkatkan jangkauan konten Anda
          </p>
        </div>

        {/* Main Tips Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {tips.map((tip, index) => {
            const IconComponent = tip.icon
            return (
              <div key={index} className="card hover:shadow-medium transition-smooth">
                <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center mb-4">
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{tip.title}</h3>
                <p className="text-muted mb-4">{tip.content}</p>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">Contoh:</p>
                  {tip.examples.map((example, idx) => (
                    <p key={idx} className="text-sm text-muted bg-gray-50 px-3 py-2 rounded-lg">
                      {example}
                    </p>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Platform Specific Tips */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Tips Berdasarkan Platform
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {platformTips.map((platform, index) => {
              const IconComponent = platform.icon
              return (
                <div key={index} className="card">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className={`w-10 h-10 ${platform.color} rounded-xl flex items-center justify-center`}>
                      <IconComponent className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{platform.platform}</h3>
                  </div>
                  <ul className="space-y-3">
                    {platform.tips.map((tip, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-start space-x-2">
                  <Lightbulb className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>{faq.question}</span>
                </h3>
                <p className="text-muted leading-relaxed pl-7">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="card max-w-2xl mx-auto bg-gradient-to-r from-primary/10 to-purple-500/10 border-primary/20">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Siap Membuat Hashtag yang Viral?
            </h3>
            <p className="text-muted mb-6">
              Gunakan generator hashtag kami untuk membuat hashtag yang relevan dan efektif untuk konten Anda.
            </p>
            <a
              href="/generator"
              className="btn-primary inline-flex items-center space-x-2"
            >
              <Hash className="w-5 h-5" />
              <span>Mulai Generate Hashtag</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Tips