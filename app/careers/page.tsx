import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowLeft, BadgeCheck, BriefcaseBusiness, CheckCircle2, Users } from 'lucide-react'

export const metadata: Metadata = {
  title: '채용정보 | StyleHub',
  description: 'StyleHub에서 찾고 있는 MD의 자격요건과 역할을 확인해 보세요.',
}

const qualifications = [
  '패션, 유통, 이커머스 분야의 MD 또는 상품기획 관련 실무 경험',
  '트렌드 분석과 시즌 상품 구성 역량, 데이터 기반 의사결정 능력',
  '공급사 협상, 원가 관리, 발주 운영에 대한 기본 이해',
  '유관 부서와 원활하게 협업할 수 있는 커뮤니케이션 역량',
]

const preferred = [
  '온라인 패션 플랫폼 또는 브랜드사 근무 경험',
  '엑셀, 구글 스프레드시트, 데이터 대시보드 활용 능력',
  '고객 인사이트를 바탕으로 판매 전략을 기획해본 경험',
]

const responsibilities = [
  '시즌별 상품 운영 전략 수립 및 카테고리별 매출 목표 관리',
  '시장 조사와 경쟁사 분석을 통한 상품 포트폴리오 기획',
  '브랜드 및 공급사와의 협업을 통한 상품 소싱과 일정 관리',
  '판매 데이터 분석을 통한 리오더, 프로모션, 재고 운영 최적화',
]

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-20 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            메인으로 돌아가기
          </Link>

          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center rounded-full bg-accent/10 px-4 py-1 text-sm font-medium text-accent">
              StyleHub 채용정보
            </span>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              패션 MD와 함께
              <span className="text-accent"> 브랜드 성장을 만들어갑니다.</span>
            </h1>
            <p className="text-lg leading-8 text-muted-foreground">
              StyleHub는 고객의 취향을 빠르게 읽고, 브랜드와 상품의 가치를 연결할 수 있는
              MD를 찾고 있습니다. 아래 자격요건과 주요 역할을 확인해 주세요.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-border bg-background p-6">
              <BriefcaseBusiness className="mb-4 h-7 w-7 text-accent" />
              <h2 className="mb-2 text-lg font-semibold">모집 직무</h2>
              <p className="text-sm text-muted-foreground">패션 MD / 상품기획</p>
            </div>
            <div className="rounded-2xl border border-border bg-background p-6">
              <Users className="mb-4 h-7 w-7 text-accent" />
              <h2 className="mb-2 text-lg font-semibold">근무 형태</h2>
              <p className="text-sm text-muted-foreground">정규직, 협업 중심 하이브리드 근무</p>
            </div>
            <div className="rounded-2xl border border-border bg-background p-6">
              <BadgeCheck className="mb-4 h-7 w-7 text-accent" />
              <h2 className="mb-2 text-lg font-semibold">우대 포인트</h2>
              <p className="text-sm text-muted-foreground">패션 트렌드 감각과 데이터 해석 능력</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="rounded-3xl border border-border bg-card p-8">
          <h2 className="mb-6 text-2xl font-semibold">필수 자격요건</h2>
          <ul className="space-y-4">
            {qualifications.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <span className="text-sm leading-7 text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-8">
          <div className="rounded-3xl border border-border bg-card p-8">
            <h2 className="mb-6 text-2xl font-semibold">주요 업무</h2>
            <ul className="space-y-4">
              {responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span className="text-sm leading-7 text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-card p-8">
            <h2 className="mb-6 text-2xl font-semibold">우대 사항</h2>
            <ul className="space-y-4">
              {preferred.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span className="text-sm leading-7 text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-3xl bg-primary px-8 py-12 text-primary-foreground">
          <h2 className="text-2xl font-semibold md:text-3xl">지원 안내</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-primary-foreground/80">
            이력서와 간단한 자기소개서, 담당했던 카테고리 또는 프로젝트 경험을 함께 제출해
            주세요. 서류 검토 후 순차적으로 인터뷰 일정을 안내드립니다.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="mailto:recruit@stylehub.com"
              className="inline-flex items-center justify-center rounded-lg bg-accent px-6 py-3 font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
            >
              recruit@stylehub.com 으로 지원하기
            </a>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-lg border border-primary-foreground/30 px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-white/10"
            >
              메인 페이지 보기
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
