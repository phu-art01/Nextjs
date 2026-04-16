// src/app/components/product-search-container.tsx
import { getProductByBarcode } from '@/services/product-service'
import ProductSearchClient from './product-search-client'

interface ProductSearchContainerProps {
  barcode?: string
}

export default async function ProductSearchContainer({
  barcode
}: ProductSearchContainerProps) {
  let product = null
  let error = null

  if (barcode) {
    try {
      product = await getProductByBarcode(barcode)
      if (!product) {
        error = 'ไม่พบสินค้าที่มีบาร์โค้ดนี้'
      }
    } catch (err) {
      error = 'เกิดข้อผิดพลาดในการค้นหาสินค้า'
      console.error('Search error:', err)
    }
  }

  return <ProductSearchClient initialProduct={product} initialError={error} />
}
