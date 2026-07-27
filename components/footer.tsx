import Link from 'next/link'
import { Heart, Share2, MessageCircle, Star, ShoppingBag } from 'lucide-react'

const footerLinks = {
  shop: [
    { label: '신상품', href: '#' },
    { label: '베스트셀러', href: '#' },
    { label: '세일', href: '#' },
    { label: '전체 컬렉션', href: '#' },
  ],
  company: [
    { label: '회사소개', href: '#' },
    { label: '블로그', href: '#' },
    { label: '채용정보', href: '/careers' },
    { label: '보도자료', href: '#' },
  ],
  support: [
    { label: '고객지원', href: '#' },
    { label: '자주 묻는 질문', href: '#' },
    { label: '배송 정보', href: '#' },
    { label: '반품 정책', href: '#' },
  ],
  legal: [
    { label: '개인정보 보호정책', href: '#' },
    { label: '이용약관', href: '#' },
    { label: '쿠키 정책', href: '#' },
  ],
}

export function Footer() {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer */}
        <div className="grid md:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-accent-foreground" />
              </div>
              <span className="text-xl font-bold">StyleHub</span>
            </div>
            <p className="text-sm text-primary-foreground/70">
              현대적인 라이프스타일을 위한 프리미엄 패션.
            </p>
            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              <a href="#" className="hover:text-accent transition-colors">
                <Heart className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Share2 className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Star className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold mb-4">쇼핑</h4>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">회사</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith('/') ? (
                    <Link
                      href={link.href}
                      className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">지원</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">연락처</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-primary-foreground/70">
                이메일: info@stylehub.com
              </li>
              <li className="text-primary-foreground/70">
                전화: +82 (2) 1234-5678
              </li>
              <li className="text-primary-foreground/70">
                주소: 서울시 강남구 패션로 123
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 pt-8 mb-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/70">
            &copy; 2024 StyleHub. 모든 권리 예약.
          </p>
          <div className="flex gap-6">
            {footerLinks.legal.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
