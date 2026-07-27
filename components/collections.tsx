import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const collections = [
  {
    id: 1,
    name: '여름 컬렉션',
    description: '따뜻한 날씨에 완벽한 가볍고 통풍이 잘 되는 의류',
    image: '/images/summer-collection.png',
    color: 'from-amber-100/40 to-transparent'
  },
  {
    id: 2,
    name: '겨울 에센셜',
    description: '추운 계절을 위한 따뜻하고 세련된 의류',
    image: '/images/winter-collection.png',
    color: 'from-slate-100/40 to-transparent'
  },
  {
    id: 3,
    name: '캐주얼 의류',
    description: '모든 경우에 완벽한 편한 일상복',
    image: '/images/casual-collection.png',
    color: 'from-stone-100/40 to-transparent'
  },
  {
    id: 4,
    name: '정장',
    description: '특별한 행사와 기념일을 위한 우아한 의류',
    image: '/images/formal-collection.png',
    color: 'from-zinc-100/40 to-transparent'
  },
]

export function Collections() {
  return (
    <section id="collections" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            우리의 컬렉션
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            당신의 개성과 스타일을 돋보이게 하기 위해 엄선된 컬렉션을 살펴보세요.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {collections.map((collection) => (
            <div
              key={collection.id}
              className="group relative overflow-hidden rounded-xl bg-card shadow-md hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-80 overflow-hidden bg-secondary">
                <div className={`absolute inset-0 bg-gradient-to-b ${collection.color} z-10`} />
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-6 space-y-3">
                <h3 className="text-lg font-semibold text-foreground">
                  {collection.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {collection.description}
                </p>
                <button className="inline-flex items-center gap-2 text-accent hover:gap-3 font-medium transition-all">
                  보기
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
