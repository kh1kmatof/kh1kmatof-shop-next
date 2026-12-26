import CategoryClient from '@/components/CategoryClient'
import type { Category, Product } from '@/types/product'

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>
}) {
  const { slug } = await params
  const currentSlug = slug?.[0] || 'all'

  const categoriesRes = await fetch('https://dummyjson.com/products/categories', {
    next: { revalidate: 3600 },
  })
  const categories: Category[] = await categoriesRes.json()

  const productsUrl =
    currentSlug === 'all'
      ? 'https://dummyjson.com/products?limit=60'
      : `https://dummyjson.com/products/category/${currentSlug}`

  const productsRes = await fetch(productsUrl, { next: { revalidate: 3600 } })
  const productsData: { products: Product[] } = await productsRes.json()

  return (
    <CategoryClient
      categories={categories}
      products={productsData.products || []}
      currentSlug={currentSlug}
    />
  )
}
