// src/app/components/product-search-barcode.tsx
'use client'

import { useState } from 'react'
import { Product } from '@/types/product'

interface ProductSearchProps {
  onSearch: (barcode: string) => void
  product: Product | null
  isLoading: boolean
  error: string | null
}

export default function ProductSearchBarcode({ 
  onSearch, 
  product, 
  isLoading, 
  error 
}: ProductSearchProps) {
  const [barcode, setBarcode] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (barcode.trim()) {
      onSearch(barcode.trim())
    }
  }

  return (
    <div className="w-full space-y-4">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={barcode}
          onChange={(e) => setBarcode(e.target.value)}
          placeholder="กรอกบาร์โค้ดสินค้า (เช่น 8851234567900)"
          className="flex-1 rounded-lg border border-slate-300 px-4 py-3"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 disabled:bg-slate-400"
        >
          {isLoading ? 'กำลังค้นหา...' : 'ค้นหา'}
        </button>
      </form>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {product && (
        <div className="rounded-lg border border-slate-200 p-6">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h3 className="text-xl font-semibold">{product.name}</h3>
              <p className="text-sm text-slate-500">
                บาร์โค้ด: {product.barcode}
              </p>
            </div>
            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800">
              {product.category.name}
            </span>
          </div>

          {product.description && (
            <p className="mb-4 text-slate-600">{product.description}</p>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-green-50 p-4">
              <p className="text-sm text-slate-600">ราคาขาย</p>
              <p className="text-2xl font-bold text-green-600">
                ฿{Number(product.price).toLocaleString()}
              </p>
            </div>
            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-slate-600">สต็อกคงเหลือ</p>
              <p className="text-2xl font-bold text-slate-700">
                {product.stock.toLocaleString()} ชิ้น
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
