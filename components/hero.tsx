import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

export function Hero() {
  return (
    <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight text-balance">
                당신의 스타일을
                <span className="text-accent"> 높이세요</span>
              </h1>
              <p className="text-lg text-muted-foreground mt-6 leading-relaxed">
                엄선된 프리미엄 의류 컬렉션을 발견하세요. 클래식부터 최신 트렌드까지, 당신만의 완벽한 스타일을 찾아보세요.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors font-semibold flex items-center justify-center gap-2 group">
                컬렉션 보기
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border-2 border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary/10 transition-colors font-semibold">
                신상품 보기
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div>
                <p className="text-3xl font-bold text-accent">500+</p>
                <p className="text-sm text-muted-foreground">프리미엄 상품</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-accent">50K+</p>
                <p className="text-sm text-muted-foreground">만족한 고객</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-accent">2024</p>
                <p className="text-sm text-muted-foreground">수상 브랜드</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative h-[500px] md:h-[600px] bg-secondary rounded-2xl overflow-hidden shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent z-10" />
            <Image
              src="/images/hero-fashion.png"
              alt="프리미엄 패션 컬렉션"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
