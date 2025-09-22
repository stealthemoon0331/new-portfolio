import React from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { loadPortfolioData, getLocalizedText, getLocalizedArray } from '../utils/dataLoader'
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Instagram, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUp,
  Globe,
  Heart
} from 'lucide-react'

const Footer: React.FC = () => {
  const { language } = useLanguage()
  const data = loadPortfolioData()
  const footerData = data.footer

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  const socialIcons = {
    github: Github,
    linkedin: Linkedin,
    twitter: Twitter,
    instagram: Instagram,
  }

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container-max py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-ocean-gradient rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <span className="font-bold text-xl">
                {language === 'ja' ? 'たつや くろだ' : 'Tatsuya Kuroda'}
              </span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              {language === 'ja' 
                ? 'モダンなWeb技術と日本文化統合を専門とするソフトウェアエンジニア' 
                : 'Software Engineer specializing in modern web technologies and Japanese cultural integration'
              }
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <a
                href="https://github.com/Ron114"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-ocean-600 transition-colors duration-200"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/kuroda-tatsuya-508276385/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-ocean-600 transition-colors duration-200"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          {footerData.quick_links.sections.map((section) => (
            <div key={section.title}>
              <h3 className="text-lg font-semibold mb-4">
                {getLocalizedText(section, 'title', language)}
              </h3>
              <ul className="space-y-2">
                {getLocalizedArray(section, 'links', language).map((link: any, linkIndex: number) => (
                  <li key={linkIndex}>
                    {link.external ? (
                      <a
                        href={getLocalizedText(link, 'url', language)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white transition-colors duration-200"
                      >
                        {getLocalizedText(link, 'text', language)}
                      </a>
                    ) : (
                      <button
                        onClick={() => scrollToSection(getLocalizedText(link, 'url', language).replace('#', ''))}
                        className="text-gray-400 hover:text-white transition-colors duration-200 text-left"
                      >
                        {getLocalizedText(link, 'text', language)}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="max-w-md">
            <h3 className="text-lg font-semibold mb-4">
              {language === 'ja' ? '最新情報を受け取る' : 'Stay Updated'}
            </h3>
            <p className="text-gray-400 mb-4">
              {language === 'ja' 
                ? 'ソフトウェア開発と日本文化についての最新の洞察を受け取る' 
                : 'Get the latest insights on software development and Japanese culture'
              }
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder={language === 'ja' ? 'メールアドレスを入力してください' : 'Enter your email address'}
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
              />
              <button className="px-6 py-2 bg-ocean-600 hover:bg-ocean-700 rounded-r-lg transition-colors duration-200">
                {language === 'ja' ? '購読' : 'Subscribe'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container-max py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-gray-400 text-sm">
              {language === 'ja' ? '© 2025 たつや くろだ。すべての権利を保有。' : '© 2025 Tatsuya Kuroda. All rights reserved.'}
            </div>

            {/* Additional Links */}
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <a href="/privacy-policy" className="hover:text-white transition-colors duration-200">
                {language === 'ja' ? 'プライバシーポリシー' : 'Privacy Policy'}
              </a>
              <a href="/terms-of-service" className="hover:text-white transition-colors duration-200">
                {language === 'ja' ? '利用規約' : 'Terms of Service'}
              </a>
              <a href="/sitemap.xml" className="hover:text-white transition-colors duration-200">
                {language === 'ja' ? 'サイトマップ' : 'Sitemap'}
              </a>
            </div>

            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors duration-200"
            >
              <span className="text-sm">
                {language === 'ja' ? 'トップに戻る' : 'Back to Top'}
              </span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Performance Info */}
      <div className="bg-gray-950 py-4">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 space-y-2 md:space-y-0">
            <div className="flex items-center space-x-4">
              <span>
                {language === 'ja' ? '最終更新' : 'Last Updated'}: 2025-01-15
              </span>
              <span>•</span>
              <span>
                {language === 'ja' ? 'バージョン' : 'Version'}: 2.1.0
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Heart className="w-3 h-3 text-red-500" />
              <span>
                {language === 'ja' ? '東京で作られました' : 'Made in Tokyo'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
