// Hashtag generation logic for Indonesian content
export class HashtagGenerator {
  constructor() {
    // Indonesian synonyms and related terms by niche
    this.synonymsByNiche = {
      makanan: ['kuliner', 'jajanan', 'enak', 'resto', 'streetfood', 'cemilan', 'lapar', 'sedap', 'lezat', 'gurih', 'foodie', 'yummy', 'delicious'],
      wisata: ['traveling', 'liburan', 'jalan', 'explore', 'adventure', 'vacation', 'holiday', 'trip', 'destinasi', 'piknik', 'backpacker', 'wanderlust'],
      fashion: ['style', 'outfit', 'baju', 'trendy', 'keren', 'modis', 'gaya', 'look', 'ootd', 'fashion', 'stylish', 'chic'],
      edukasi: ['belajar', 'ilmu', 'pendidikan', 'sekolah', 'kuliah', 'mahasiswa', 'pelajar', 'pintar', 'knowledge', 'study', 'learning', 'education'],
      musik: ['lagu', 'musisi', 'band', 'konser', 'sound', 'melody', 'rhythm', 'beat', 'vocal', 'instrument', 'music', 'song'],
      olahraga: ['sport', 'fitness', 'sehat', 'workout', 'gym', 'training', 'healthy', 'exercise', 'aktif', 'strong', 'athlete', 'sports'],
      bisnis: ['usaha', 'entrepreneur', 'startup', 'jualan', 'dagang', 'profit', 'sukses', 'business', 'money', 'income', 'marketing', 'sales']
    }

    // Common Indonesian suffixes and prefixes
    this.commonSuffixes = [
      'indonesia', 'id', 'kekinian', '2025', 'viral', 'hits', 'trend', 
      'terbaru', 'update', 'rekomendasi', 'terbaik', 'populer', 'favorit'
    ]

    // Platform-specific hashtags
    this.platformHashtags = {
      instagram: [
        'daily', 'oftheday', 'exploreindonesia', 'instagramable', 'photooftheday',
        'instagood', 'instadaily', 'wonderfulindonesia', 'indonesiabanget', 'igdaily'
      ],
      tiktok: [
        'fyp', 'untukmu', 'rekomendasi', 'tiktokindonesia', 'viral', 'trending',
        'fypシ', 'masukberanda', 'buatmu', 'viralvideo', 'tiktokid'
      ]
    }

    // Blacklist for inappropriate content
    this.blacklist = [
      'porn', 'sex', 'drugs', 'hate', 'racist', 'violence', 'gambling',
      'judi', 'narkoba', 'kekerasan', 'sara', 'hoax'
    ]
  }

  // Normalize keyword (remove diacritics, lowercase, trim)
  normalizeKeyword(keyword) {
    return keyword
      .toLowerCase()
      .trim()
      .replace(/[^\w\s]/gi, '')
      .replace(/\s+/g, '')
  }

  // Check if keyword contains blacklisted terms
  isBlacklisted(keyword) {
    const normalized = this.normalizeKeyword(keyword)
    return this.blacklist.some(banned => normalized.includes(banned))
  }

  // Get synonyms for a keyword based on detected niche
  getSynonyms(keyword) {
    const normalized = this.normalizeKeyword(keyword)
    let synonyms = []

    // Check each niche for matches
    for (const [niche, terms] of Object.entries(this.synonymsByNiche)) {
      if (terms.includes(normalized) || normalized.includes(niche)) {
        synonyms.push(...terms)
        break
      }
    }

    // Add some general synonyms if no specific niche found
    if (synonyms.length === 0) {
      synonyms = ['keren', 'bagus', 'mantap', 'asik', 'seru']
    }

    return [...new Set(synonyms)] // Remove duplicates
  }

  // Generate hashtags based on parameters
  generateHashtags(keyword, options = {}) {
    const {
      platforms = ['instagram', 'tiktok'],
      gaya = 'umum',
      jumlah = 30
    } = options

    if (!keyword || this.isBlacklisted(keyword)) {
      return []
    }

    const normalizedKeyword = this.normalizeKeyword(keyword)
    const hashtags = new Set()

    // Base hashtag
    hashtags.add(`#${normalizedKeyword}`)

    // Add synonyms
    const synonyms = this.getSynonyms(normalizedKeyword)
    synonyms.slice(0, 8).forEach(synonym => { // Limit synonyms to prevent too many
      hashtags.add(`#${synonym}`)
    })

    // Add common combinations
    this.commonSuffixes.slice(0, 6).forEach(suffix => {
      hashtags.add(`#${normalizedKeyword}${suffix}`)
      if (synonyms.length > 0) {
        hashtags.add(`#${synonyms[0]}${suffix}`)
      }
    })

    // Add platform-specific hashtags
    platforms.forEach(platform => {
      if (this.platformHashtags[platform]) {
        this.platformHashtags[platform].slice(0, 4).forEach(tag => {
          hashtags.add(`#${tag}`)
        })
      }
    })

    // Add location-based hashtags for Indonesia
    const locationTags = [
      'jakarta', 'bali', 'bandung', 'surabaya', 'yogyakarta', 'medan',
      'indonesiabanget', 'wonderfulindonesia', 'pesonaindonesia'
    ]
    locationTags.slice(0, 3).forEach(location => {
      hashtags.add(`#${location}`)
    })

    // Convert to array and limit to requested amount
    const result = Array.from(hashtags).slice(0, jumlah)
    
    // Shuffle array for variety
    return result.sort(() => Math.random() - 0.5)
  }

  // Get preset hashtags for specific niches
  getPresetHashtags(niche) {
    const presets = {
      makanan: ['#makanansehat', '#kulinerjakarta', '#foodie', '#enak', '#lezat'],
      wisata: ['#liburan', '#traveling', '#wonderfulindonesia', '#explore', '#adventure'],
      fashion: ['#ootd', '#fashion', '#style', '#trendy', '#outfit'],
      edukasi: ['#belajar', '#education', '#knowledge', '#study', '#learning'],
      musik: ['#musik', '#lagu', '#music', '#song', '#musisi'],
      olahraga: ['#olahraga', '#fitness', '#sehat', '#workout', '#sport'],
      bisnis: ['#bisnis', '#entrepreneur', '#startup', '#usaha', '#sukses']
    }
    return presets[niche] || []
  }
}