import { Zap, Shield, Truck, RotateCcw } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: '프리미엄 품질',
    description: '전 세계 최고 공급업체에서 엄선된 원단과 재료'
  },
  {
    icon: Shield,
    title: '정품 디자인',
    description: '유명한 디자이너와 패션 전문가가 만든 독점 컬렉션'
  },
  {
    icon: Truck,
    title: '빠른 배송',
    description: '100달러 이상 주문 시 무료 배송. 5-7 영업일 내 배송'
  },
  {
    icon: RotateCcw,
    title: '30일 반품',
    description: '만족하지 않으신가요? 30일 이내 무료 반품 및 환불'
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            왜 스타일허브를 선택할까요?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            최고의 품질과 서비스로 최상의 쇼핑 경험을 제공합니다.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="p-6 rounded-xl bg-card border border-border hover:border-accent transition-colors group">
                {/* Icon */}
                <div className="inline-flex p-3 rounded-lg bg-secondary group-hover:bg-accent/10 transition-colors mb-4">
                  <Icon className="w-6 h-6 text-accent" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
