import Container from "@/components/container/container"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
    title: 'เกี(ยวกับเรา',
    description: 'เรียนรู้เกี(ยวกับทีมงานและเทคโนโลยีที(เราใช้ในการพัฒนาเว็บแอปพลิเคชัน',
    openGraph: {
        title: 'เกี(ยวกับเรา | My Next.js App',
        description: 'เรียนรู้เกี(ยวกับทีมงานและเทคโนโลยีที(เราใช้',
    }
}

export default function Aboutpage() {
    return (
        <main className="min-h-screen bg-slate-50">
            <Container>
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-4xl font-bold text-slate-900 mb-6">
                        เกี่ยวกับเรา
                    </h1>

                    <Card className="mb-8">
                        <CardHeader>
                            <CardTitle>ภารกิจของเรา</CardTitle>
                            <CardDescription>
                                สร้างสรรค์เว็บแอปพลิเคชันที่ทันสมัยและมีคุณภาพ
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-slate-600 leading-relaxed">
                                เราเชื่อว่าเว็บแอปพลิเคชันที่ดีต้องมีทั้งประสิทธิภาพและการออกแบบที่ดี
                                ด้วย Next.js 16 เราสามารถสร้างเว็บไซต์ที่โหลดเร็ว ทํางานได้ราบรื่น
                                และให้ประสบการณ์ที่ดีแก่ผู้ใช้งาน
                            </p>
                            <p className="text-slate-600 leading-relaxed">
                                การใช้ Tailwind CSS และ shadcn/ui ช่วยให้เราสร้าง UI ที่สวยงาม
                                สอดคล้องกัน และปรับแต่งได้ง่าย โดยไม่ต้องเสียเวลามากกับการเขียน CSS
                                ซํ้าซ้อน
                            </p>
                        </CardContent>
                    </Card>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>เทคโนโลยีที(ใช้</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-2">
                                    <li className="flex items-center gap-2">
                                        <span className="text-blue-500">▪</span>
                                        <span className="text-slate-700">Next.js 16</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="text-blue-500">▪</span>
                                        <span className="text-slate-700">React Server
                                            Components</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="text-blue-500">▪</span>
                                        <span className="text-slate-700">Tailwind CSS</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="text-blue-500">▪</span>
                                        <span className="text-slate-700">shadcn/ui</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="text-blue-500">▪</span>
                                        <span className="text-slate-700">TypeScript</span>
                                    </li>
                                </ul>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>จุดเด่น</CardTitle>
                            </CardHeader>

                            <CardContent>
                                <ul className="space-y-2">
                                    <li className="flex items-center gap-2">
                                        <span className="text-green-500">✓</span>
                                        <span className="text-slate-700">ประสิทธิภาพสูง</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="text-green-500">✓</span>
                                        <span className="text-slate-700">SEO-friendly</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="text-green-500">✓</span>
                                        <span className="text-slate-700">Responsive Design</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="text-green-500">✓</span>
                                        <span className="text-slate-700">Accessibility</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="text-green-500">✓</span>
                                        <span className="text-slate-700">Type Safety</span>
                                    </li>
                                </ul>
                            </CardContent>
                        </Card>
                    </div>
                    <div className="container mx-auto px-4 py-16">
                        <h1 className="text-3xl font-bold mb-8">ตัวอย่างรูปภาพจาก Remote URL</h1>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="relative h-64 rounded-lg overflow-hidden">
                                <Image
                                    src="https://images.unsplash.com/photo-1593642532842-98d0fd5ebc1a"
                                    alt="Laptop on desk"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover"
                                    priority/>
                            </div>
                            <div className="relative h-64 rounded-lg overflow-hidden">
                                <Image
                                    src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
                                    alt="Modern technology"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </main >

    )
}