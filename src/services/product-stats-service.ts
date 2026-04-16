// src/services/product-stats-service.ts
import { cacheLife } from 'next/cache'

const API_URL = 'https://backend.codingthailand.com/v2'

export async function getProductStats() {
  'use cache'
  cacheLife({
    stale: 300,      // 5 นาที - ถือว่าข้อมูลยังสดใหม่
    revalidate: 900, // 15 นาที - เริ่มตรวจสอบว่าควร update หรือไม่
    expire: 3600,    // 1 ชั่วโมง - ข้อมูลหมดอายุและต้องดึงใหม่
  })
  
  try {
    const response = await fetch(`${API_URL}/products/stats`)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching product stats:', error)
    throw error
  }
}
