// app/cache-demo/page.tsx
import { Suspense } from 'react'
import CategoryList from '@/app/components/category-list'
import ProductSearchContainer from '@/app/components/product-search-container'

interface CacheDemoPageProps {
  searchParams: Promise<{
    barcode?: string
  }>
}

export default async function CacheDemoPage({ searchParams }: CacheDemoPageProps) {
  const params = await searchParams
  
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold">
        Cache Component Demo
      </h1>

      <div className="space-y-12">
        {/* ส่วนที่ใช้ cache - ไม่ต้องครอบด้วย Suspense */}
        <section className="rounded-lg bg-green-50 p-6">
          <CategoryList />
        </section>

        {/* ส่วนที่เป็น dynamic - ต้องครอบด้วย Suspense */}
        <section className="rounded-lg bg-blue-50 p-6">
          <h2 className="mb-4 text-xl font-semibold">
            ค้นหาสินค้าด้วยบาร์โค้ด
          </h2>
          <p className="mb-4 text-sm text-slate-600">
            ข้อมูลนี้ไม่ได้ cache และจะดึงใหม่ทุกครั้งที่ค้นหา
          </p>
          <Suspense 
            key={params.barcode || 'empty'}
            fallback={
              <div className="rounded-lg border border-slate-200 bg-white p-8 text-center">
                <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600"></div>
                <p className="mt-4 text-slate-600">กำลังโหลด...</p>
              </div>
            }
          >
            <ProductSearchContainer barcode={params.barcode} />
          </Suspense>
        </section>
      </div>
    </div>
  )
}
