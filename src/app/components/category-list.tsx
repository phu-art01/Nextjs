// src/app/components/category-list.tsx
import { getCategories } from '@/services/category-service'

export default async function CategoryList() {
  const categoriesData = await getCategories()
  const categories = categoriesData.data

  return (
    <div className="w-full">
      <h2 className="mb-4 text-xl font-semibold">หมวดหมู่สินค้าทั้งหมด</h2>
      <p className="mb-4 text-sm text-slate-600">
        ข้อมูลนี้ถูก cache ไว้เป็นเวลา 1 ชั่วโมง
      </p>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <div
            key={category.id}
            className="rounded-lg border border-slate-200 p-4 transition hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-semibold">{category.name}</h3>
                <p className="mt-1 text-sm text-slate-600">
                  {category.description}
                </p>
              </div>
              <span className="ml-2 rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
                {category._count.products} สินค้า
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
