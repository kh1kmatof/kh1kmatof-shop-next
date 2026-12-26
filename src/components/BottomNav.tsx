'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useBasketStore } from '@/stores/useBasketStore'
import { useFavouritesStore } from '@/stores/useFavouritesStore'
import { useLocaleStore } from '@/stores/useLocaleStore'
import { useMounted } from '@/utils/useMounted'
import { BasketIcon, FavouriteIcon, UserIcon } from './Icons'
import styles from './BottomNav.module.css'

export default function BottomNav() {
  const pathname = usePathname()
  const mounted = useMounted()
  const t = useLocaleStore((s) => s.t)
  const basketCount = useBasketStore((s) => s.items.length)
  const favCount = useFavouritesStore((s) => s.items.length)

  return (
    <nav className={styles.bottom_nav}>
      <Link href="/" className={`${styles.item} ${pathname === '/' ? styles.active : ''}`}>
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
        </svg>
        <span>{mounted ? t('nav.home') : 'Bosh'}</span>
      </Link>

      <Link href="/category" className={`${styles.item} ${pathname.startsWith('/category') ? styles.active : ''}`}>
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect width="7" height="7" x="3" y="3" rx="1" />
          <rect width="7" height="7" x="14" y="3" rx="1" />
          <rect width="7" height="7" x="14" y="14" rx="1" />
          <rect width="7" height="7" x="3" y="14" rx="1" />
        </svg>
        <span>{mounted ? t('nav.catalog') : 'Katalog'}</span>
      </Link>

      <Link href="/basket" className={`${styles.item} ${pathname === '/basket' ? styles.active : ''}`}>
        <span className={styles.badge_wrap}>
          <BasketIcon />
          {mounted && basketCount > 0 && <b className={styles.badge}>{basketCount}</b>}
        </span>
        <span>{mounted ? t('nav.basket') : 'Savat'}</span>
      </Link>

      <Link href="/favourites" className={`${styles.item} ${pathname === '/favourites' ? styles.active : ''}`}>
        <span className={styles.badge_wrap}>
          <FavouriteIcon />
          {mounted && favCount > 0 && <b className={styles.badge}>{favCount}</b>}
        </span>
        <span>{mounted ? t('nav.favourites') : 'Saralangan'}</span>
      </Link>

      <Link href="/profile" className={`${styles.item} ${pathname === '/profile' ? styles.active : ''}`}>
        <UserIcon />
        <span>{mounted ? t('nav.profile') : 'Kabinet'}</span>
      </Link>
    </nav>
  )
}
