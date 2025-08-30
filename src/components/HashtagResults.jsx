import React, { useState } from 'react'
import { Copy, Check } from 'lucide-react'

const HashtagResults = ({ hashtags, onCopyAll }) => {
  const [copiedIndex, setCopiedIndex] = useState(null)
  const [showToast, setShowToast] = useState(false)

  const copyToClipboard = async (text, index = null) => {
    try {
      await navigator.clipboard.writeText(text)
      if (index !== null) {
        setCopiedIndex(index)
        setTimeout(() => setCopiedIndex(null), 2000)
      }
      setShowToast(true)
      setTimeout(() => setShowToast(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
      // Fallback for older browsers
      const textArea = document.createElement('textarea')
      textArea.value = text
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      
      if (index !== null) {
        setCopiedIndex(index)
        setTimeout(() => setCopiedIndex(null), 2000)
      }
      setShowToast(true)
      setTimeout(() => setShowToast(false), 2000)
    }
  }

  const handleCopyAll = () => {
    const allHashtags = hashtags.join(' ')
    copyToClipboard(allHashtags)
    onCopyAll?.(allHashtags)
  }

  if (!hashtags || hashtags.length === 0) {
    return (
      <div className="card text-center max-w-2xl mx-auto">
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Mulai Generate Hashtag</h3>
        <p className="text-muted mb-6">
          Masukkan kata kunci di atas untuk mendapatkan hashtag yang relevan
        </p>
        <div className="p-4 bg-gray-50 rounded-xl">
          <p className="text-sm text-muted mb-2"><strong>Contoh kata kunci:</strong></p>
          <div className="flex flex-wrap gap-2 justify-center">
            {['makanan enak', 'wisata bali', 'fashion wanita', 'bisnis online'].map((example) => (
              <span key={example} className="px-3 py-1 bg-white rounded-full text-xs text-gray-700 border border-border">
                {example}
              </span>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-slide-up">
          ✓ Hashtag berhasil disalin!
        </div>
      )}

      {/* Results Header */}
      <div className="card max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900">Hasil Generate</h3>
            <p className="text-muted text-sm">{hashtags.length} hashtag siap digunakan</p>
          </div>
          <button
            onClick={handleCopyAll}
            className="btn-primary flex items-center space-x-2"
          >
            <Copy className="w-4 h-4" />
            <span>Copy Semua</span>
          </button>
        </div>

        {/* All Hashtags Text Area */}
        <div className="relative">
          <textarea
            value={hashtags.join(' ')}
            readOnly
            className="w-full h-32 p-4 border border-border rounded-xl bg-gray-50 text-sm resize-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-smooth"
            placeholder="Hashtag akan muncul di sini..."
          />
          <button
            onClick={handleCopyAll}
            className="absolute top-2 right-2 p-2 text-gray-400 hover:text-primary transition-smooth"
            title="Copy semua hashtag"
          >
            <Copy className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Individual Hashtags Grid */}
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {hashtags.map((hashtag, index) => (
            <div
              key={index}
              className="group bg-white border border-border rounded-lg p-3 hover:border-primary/30 hover:shadow-light transition-smooth cursor-pointer"
              onClick={() => copyToClipboard(hashtag, index)}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900 truncate flex-1">
                  {hashtag}
                </span>
                <div className="ml-2 opacity-0 group-hover:opacity-100 transition-smooth">
                  {copiedIndex === index ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-gray-400" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Usage Tips */}
      <div className="card max-w-2xl mx-auto bg-blue-50 border-blue-200">
        <h4 className="font-semibold text-blue-900 mb-2">💡 Tips Penggunaan:</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Instagram: Gunakan maksimal 30 hashtag per post</li>
          <li>• TikTok: 3-5 hashtag yang relevan lebih efektif</li>
          <li>• Variasikan hashtag di setiap post untuk menghindari shadowban</li>
          <li>• Kombinasikan hashtag populer dengan hashtag niche</li>
        </ul>
      </div>
    </div>
  )
}

export default HashtagResults