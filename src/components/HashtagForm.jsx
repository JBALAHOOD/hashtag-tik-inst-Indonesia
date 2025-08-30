import React, { useState } from 'react'
import { Hash, Sparkles, Trash2 } from 'lucide-react'

const HashtagForm = ({ onGenerate, isLoading }) => {
  const [keyword, setKeyword] = useState('makanan')
  const [platforms, setPlatforms] = useState(['instagram', 'tiktok'])
  const [gaya, setGaya] = useState('umum')
  const [jumlah, setJumlah] = useState(30)

  const presetNiches = [
    'Makanan', 'Wisata', 'Fashion', 'Edukasi', 'Musik', 'Olahraga', 'Bisnis Kecil'
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (keyword.trim()) {
      onGenerate(keyword.trim(), { platforms, gaya, jumlah })
    }
  }

  const handlePresetClick = (niche) => {
    setKeyword(niche.toLowerCase())
    onGenerate(niche.toLowerCase(), { platforms, gaya, jumlah })
  }

  const handlePlatformChange = (platform, checked) => {
    if (checked) {
      setPlatforms([...platforms, platform])
    } else {
      setPlatforms(platforms.filter(p => p !== platform))
    }
  }

  const handleClear = () => {
    setKeyword('')
  }

  return (
    <div className="card max-w-2xl mx-auto">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center">
          <Hash className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Generator Hashtag</h2>
          <p className="text-muted text-sm">Masukkan kata kunci untuk mendapatkan hashtag yang relevan</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Keyword Input */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-900">
            Kata Kunci *
          </label>
          <div className="relative">
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Contoh: makanan enak, wisata bali, fashion wanita"
              className="w-full px-4 py-3 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-smooth"
              required
            />
            {keyword && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 transition-smooth"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Preset Niches */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-900">
            Atau pilih niche populer:
          </label>
          <div className="flex flex-wrap gap-2">
            {presetNiches.map((niche) => (
              <button
                key={niche}
                type="button"
                onClick={() => handlePresetClick(niche)}
                className="px-3 py-2 text-sm bg-gray-100 hover:bg-primary/10 hover:text-primary rounded-lg transition-smooth"
              >
                {niche}
              </button>
            ))}
          </div>
        </div>

        {/* Platform Selection */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-900">
            Platform Target
          </label>
          <div className="flex space-x-4">
            {[
              { id: 'instagram', label: 'Instagram' },
              { id: 'tiktok', label: 'TikTok' }
            ].map((platform) => (
              <label key={platform.id} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={platforms.includes(platform.id)}
                  onChange={(e) => handlePlatformChange(platform.id, e.target.checked)}
                  className="w-4 h-4 text-primary border-border rounded focus:ring-primary/20"
                />
                <span className="text-sm text-gray-700">{platform.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Style Selection */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-900">
            Gaya Hashtag
          </label>
          <select
            value={gaya}
            onChange={(e) => setGaya(e.target.value)}
            className="w-full px-4 py-3 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-smooth"
          >
            <option value="umum">Umum</option>
            <option value="trending">Trending</option>
            <option value="niche">Niche Spesifik</option>
          </select>
        </div>

        {/* Number of Hashtags */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-900">
            Jumlah Hashtag: {jumlah}
          </label>
          <input
            type="range"
            min="10"
            max="50"
            value={jumlah}
            onChange={(e) => setJumlah(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-muted">
            <span>10</span>
            <span>50</span>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading || !keyword.trim() || platforms.length === 0}
          className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              <span>Generate Hashtag</span>
            </>
          )}
        </button>
      </form>
    </div>
  )
}

export default HashtagForm