import { notFound } from 'next/navigation'
import ProductDetailClient from '@/components/ProductDetailClient'
import type { Product } from '@/types/product'

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    next: { revalidate: 3600 },
  })

  if (!res.ok) return notFound()

  const product: Product = await res.json()
  return <ProductDetailClient product={product} />
}
