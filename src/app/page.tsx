import HomeClient from '@/components/HomeClient'
import type { Category, Product } from '@/types/product'

export default async function HomePage() {
  const [productsRes, categoriesRes] = await Promise.all([
    fetch('https://dummyjson.com/products?limit=60', { next: { revalidate: 3600 } }),
    fetch('https://dummyjson.com/products/categories', { next: { revalidate: 3600 } }),
  ])

  const productsData: { products: Product[] } = await productsRes.json()
  const categories: Category[] = await categoriesRes.json()

  return <HomeClient products={productsData.products} categories={categories} />
}
