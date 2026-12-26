'use client'

import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import { useFavouritesStore } from '@/stores/useFavouritesStore'
import { useLocaleStore } from '@/stores/useLocaleStore'
import { useMounted } from '@/utils/useMounted'
import styles from './favourites.module.css'

export default function FavouritesPage() {
  const mounted = useMounted()
  const t = useLocaleStore((s) => s.t)
  const { items, clearFavourites } = useFavouritesStore()
  const safeItems = mounted ? items : []

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.head}>
        <div>
          <h1>{mounted ? t('favourites.title') : 'Saralangan'}</h1>
          {safeItems.length > 0 && (
            <span className={styles.count}>
              {mounted ? t('favourites.count', { count: safeItems.length }) : `${safeItems.length} ta tovar`}
            </span>
          )}
        </div>

        {safeItems.length > 0 && (
          <button type="button" onClick={clearFavourites} className={styles.clear_btn}>
            {mounted ? t('favourites.clearAll') : 'Hammasini tozalash'}
          </button>
        )}
      </div>

      {safeItems.length === 0 ? (
        <div className={styles.empty}>
          <h2>{mounted ? t('favourites.emptyTitle') : 'Sizga yoqqanini qo‘shing'}</h2>
          <p>{mounted ? t('favourites.emptyText') : 'Mahsulotdagi ♡ belgisini bosing. Sevimli tovarlaringiz shu yerda saqlanadi.'}</p>
          <Link href="/" className={styles.back_btn}>
            {mounted ? t('favourites.backHome') : 'Bosh sahifaga qaytish'}
          </Link>
        </div>
      ) : (
        <div className={styles.grid}>
          {safeItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
