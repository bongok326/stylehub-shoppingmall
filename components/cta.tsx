import { Mail } from 'lucide-react'

export function CTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
          최신 트렌드를 받아보세요
        </h2>
        <p className="text-lg text-primary-foreground/80 mb-10">
          뉴스레터를 구독하고 신규 컬렉션, 특별 할인, 패션 팁을 가장 먼저 받아보세요.
        </p>

        {/* Newsletter Form */}
        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <div className="flex-1 relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
            <input
              type="email"
              placeholder="이메일을 입력하세요"
              className="w-full pl-12 pr-4 py-3 rounded-lg bg-white/20 text-primary-foreground placeholder:text-primary-foreground/60 border border-primary-foreground/20 focus:outline-none focus:border-primary-foreground/40 transition-colors"
            />
          </div>
          <button className="px-8 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors font-semibold whitespace-nowrap">
            구독
          </button>
        </div>

        <p className="text-sm text-primary-foreground/60 mt-4">
          이메일은 절대 공유되지 않습니다. 언제든지 구독 취소 가능합니다.
        </p>
      </div>
    </section>
  )
}
