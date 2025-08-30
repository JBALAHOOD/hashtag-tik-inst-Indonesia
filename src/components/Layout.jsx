import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Hash, Menu, X } from 'lucide-react'
import { useState } from 'react'

const Layout = ({ children }) => {
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Generator', href: '/generator' },
    { name: 'Tips', href: '/tips' },
  ]

  const isActive = (path) => {
    if (path === '/' && (location.pathname === '/' || location.pathname === '/home')) {
      return true
    }
    return location.pathname === path
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center group-hover:scale-110 transition-smooth">
                <Hash className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">HashtagBoost</span>
              <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">ID</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-smooth ${
                    isActive(item.href)
                      ? 'text-primary bg-primary/10'
                      : 'text-gray-600 hover:text-primary hover:bg-primary/5'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-gray-600 hover:text-primary hover:bg-primary/5 transition-smooth"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-border">
              <div className="flex flex-col space-y-2">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-smooth ${
                      isActive(item.href)
                        ? 'text-primary bg-primary/10'
                        : 'text-gray-600 hover:text-primary hover:bg-primary/5'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-border mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                  <Hash className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">HashtagBoost ID</span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Tool gratis untuk generate hashtag Instagram & TikTok yang relevan dengan pasar Indonesia.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">Quick Links</h3>
              <div className="flex flex-col space-y-2">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="text-gray-600 hover:text-primary text-sm transition-smooth"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">Tentang</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Dibuat khusus untuk content creator Indonesia yang ingin meningkatkan engagement di social media.
              </p>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-gray-500 text-sm">
              © 2025 HashtagBoost ID. Semua hak dilindungi.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout