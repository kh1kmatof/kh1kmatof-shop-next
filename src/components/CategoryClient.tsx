'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import ProductCard from './ProductCard'
import { useLocaleStore } from '@/stores/useLocaleStore'
import { useMounted } from '@/utils/useMounted'
import type { Category, Product } from '@/types/product'
import styles from './CategoryClient.module.css'

interface CategoryClientProps {
  categories: Category[]
  products: Product[]
  currentSlug: string
}

type SortMode = 'default' | 'priceAsc' | 'priceDesc' | 'rating'

export default function CategoryClient({
  categories,
  products,
  currentSlug,
}: CategoryClientProps) {
  const mounted = useMounted()
  const t = useLocaleStore((s) => s.t)

  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [sortBy, setSortBy] = useState<SortMode>('default')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const currentTitle =
    currentSlug === 'all'
      ? mounted
        ? t('category.allProducts')
        : 'Barcha mahsulotlar'
      : categories.find((c) => c.slug === currentSlug)?.name || currentSlug

  const filteredProducts = useMemo(() => {
    const min = minPrice.trim() ? Number(minPrice) : null
    const max = maxPrice.trim() ? Number(maxPrice) : null

    const list = products.filter((item) => {
      if (min !== null && !Number.isNaN(min) && item.price < min) return false
      if (max !== null && !Number.isNaN(max) && item.price > max) return false
      return true
    })

    if (sortBy === 'priceAsc') return [...list].sort((a, b) => a.price - b.price)
    if (sortBy === 'priceDesc') return [...list].sort((a, b) => b.price - a.price)
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating)
    return list
  }, [products, minPrice, maxPrice, sortBy])

  const resetFilters = () => {
    setMinPrice('')
    setMaxPrice('')
    setSortBy('default')
  }

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.layout}>
        <aside className={`${styles.sidebar} ${mobileFiltersOpen ? styles.sidebar_open : ''}`}>
          <div className={styles.sidebar_head}>
            <h3>{mounted ? t('category.categories') : 'Turkumlar'}</h3>
            <button
              type="button"
              className={styles.close_mobile}
              onClick={() => setMobileFiltersOpen(false)}
            >
              ×
            </button>
          </div>

          <div className={styles.price_box}>
            <div className={styles.box_label}>
              {mounted ? t('category.priceTitle') : 'Narx, $'}
            </div>
            <div className={styles.price_inputs}>
              <input
                type="number"
                min="0"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder={mounted ? t('category.from') : 'Dan'}
                className={styles.price_input}
              />
              <input
                type="number"
                min="0"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder={mounted ? t('category.to') : 'Gacha'}
                className={styles.price_input}
              />
            </div>
            {(minPrice || maxPrice) && (
              <button type="button" className={styles.reset_btn} onClick={resetFilters}>
                {mounted ? t('category.resetFilter') : 'Tozalash'}
              </button>
            )}
          </div>

          <div className={styles.cat_list}>
            <Link
              href="/category"
              onClick={() => setMobileFiltersOpen(false)}
              className={`${styles.cat_link} ${currentSlug === 'all' ? styles.cat_active : ''}`}
            >
              {mounted ? t('category.allCategories') : 'Barcha turkumlar'}
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                onClick={() => setMobileFiltersOpen(false)}
                className={`${styles.cat_link} ${currentSlug === cat.slug ? styles.cat_active : ''}`}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </aside>

        <section className={styles.content}>
          <div className={styles.topbar}>
            <div>
              <h1 className={styles.title}>{currentTitle}</h1>
              <span className={styles.count}>
                {mounted
                  ? t('category.foundCount', { count: filteredProducts.length })
                  : `${filteredProducts.length} ta tovar topildi`}
              </span>
            </div>

            <div className={styles.controls}>
              <button
                type="button"
                className={styles.filter_toggle}
                onClick={() => setMobileFiltersOpen(true)}
              >
                {mounted ? t('category.filter') : 'Filtr'}
              </button>

              <select
                className={styles.sort_select}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortMode)}
                aria-label={mounted ? t('category.sortLabel') : 'Saralash'}
              >
                <option value="default">{mounted ? t('category.sortDefault') : 'Ommabop'}</option>
                <option value="priceAsc">{mounted ? t('category.sortPriceAsc') : 'Avval arzonlari'}</option>
                <option value="priceDesc">{mounted ? t('category.sortPriceDesc') : 'Avval qimmatlari'}</option>
                <option value="rating">{mounted ? t('category.sortRating') : 'Yuqori reyting'}</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className={styles.empty}>
              <p>{mounted ? t('category.emptyRange') : 'Bu oraliqda mahsulot topilmadi'}</p>
              <button type="button" className={styles.empty_btn} onClick={resetFilters}>
                {mounted ? t('category.resetFilter') : 'Tozalash'}
              </button>
            </div>
          ) : (
            <div className={styles.grid}>
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
