'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useLocaleStore } from '@/stores/useLocaleStore'
import { useBasketStore } from '@/stores/useBasketStore'
import { useFavouritesStore } from '@/stores/useFavouritesStore'
import { useUserStore } from '@/stores/useUserStore'
import { REGION_KEYS } from '@/utils/regions'
import { useMounted } from '@/utils/useMounted'
import type { Product } from '@/types/product'
import {
  BasketIcon,
  FavouriteIcon,
  LocationIcon,
  RusIcon,
  UserIcon,
  UzbIcon,
} from './Icons'
import styles from './Navbar.module.css'

export default function Navbar() {
  const router = useRouter()
  const mounted = useMounted()
  const { locale, toggleLang, t } = useLocaleStore()
  const { region, setRegion } = useUserStore()
  const basketCount = useBasketStore((s) => s.items.length)
  const favCount = useFavouritesStore((s) => s.items.length)

  const [isRegionOpen, setIsRegionOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<Product[]>([])
  const [searchLoading, setSearchLoading] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  const locationRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLDivElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearSearch = () => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    setSearchQuery('')
    setSearchResults([])
    setIsSearchOpen(false)
  }

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (locationRef.current && !locationRef.current.contains(e.target as Node)) {
        setIsRegionOpen(false)
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    if (debounceRef.current) clearTimeout(debounceRef.current)

    const trimmed = value.trim()
    if (!trimmed) {
      setSearchResults([])
      setIsSearchOpen(false)
      return
    }

    setIsSearchOpen(true)
    setSearchLoading(true)

    debounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${encodeURIComponent(trimmed)}&limit=8`,
        )
        const data: { products: Product[] } = await res.json()
        setSearchResults(data.products || [])
      } catch {
        setSearchResults([])
      } finally {
        setSearchLoading(false)
      }
    }, 300)
  }

  const goToProduct = (id: number) => {
    clearSearch()
    router.push(`/product/${id}`)
  }

  const activeRegionLabel = mounted
    ? t(`regions.${region}`) === `regions.${region}`
      ? region
      : t(`regions.${region}`)
    : 'Toshkent'

  return (
    <header className={styles.nav}>
      <div className={styles.nav_top}>
        <div className={`container ${styles.nav_top_inner}`}>
          <div className={styles.nav_location} ref={locationRef}>
            <button
              type="button"
              className={styles.location_btn}
              onClick={() => setIsRegionOpen((prev) => !prev)}
            >
              <LocationIcon className={styles.location_icon} />
              <span>{activeRegionLabel}</span>
              <svg
                className={`${styles.location_arrow} ${isRegionOpen ? styles.rotated : ''}`}
                xmlns="http://www.w3.org/2000/svg"
                width="15"
                height="15"
                viewBox="0 0 24 24"
              >
                <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m6 9l6 6l6-6" />
              </svg>
            </button>

            {isRegionOpen && (
              <ul className={styles.location_dropdown}>
                {REGION_KEYS.map((key) => (
                  <li
                    key={key}
                    className={`${styles.location_item} ${key === region ? styles.active : ''}`}
                    onClick={() => {
                      setRegion(key)
                      setIsRegionOpen(false)
                    }}
                  >
                    {t(`regions.${key}`)}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className={styles.nav_right}>
            <Link href="/orders" className={styles.order_button}>
              {mounted ? t('nav.order') : 'Buyurtmalarim'}
            </Link>

            <button type="button" className={styles.change_language} onClick={toggleLang}>
              {mounted && locale === 'ru' ? <RusIcon /> : <UzbIcon />}
              <span>{mounted ? t('nav.lang') : "O'zbekcha"}</span>
            </button>
          </div>
        </div>
      </div>

      <div className={styles.nav_main}>
        <div className={`container ${styles.nav_main_inner}`}>
          <Link href="/" className={styles.logo}>
            <img src="/logo.png" alt="kh1kmatof next" />
            <span>kh1kmatof next</span>
          </Link>

          <Link href="/category" className={styles.catalog_btn}>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="7" height="7" x="3" y="3" rx="1" />
              <rect width="7" height="7" x="14" y="3" rx="1" />
              <rect width="7" height="7" x="14" y="14" rx="1" />
              <rect width="7" height="7" x="3" y="14" rx="1" />
            </svg>
            <span>{mounted ? t('nav.catalog') : 'Katalog'}</span>
          </Link>

          <div className={styles.search_wrapper} ref={searchRef}>
            <form
              className={styles.nav_search}
              onSubmit={(e) => {
                e.preventDefault()
                handleSearchChange(searchQuery)
              }}
            >
              <input
                type="text"
                className={styles.search_input}
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                onFocus={() => {
                  if (searchQuery.trim()) setIsSearchOpen(true)
                }}
                placeholder={mounted ? t('nav.searchPlaceholder') : 'Mahsulotlar va turkumlar izlash'}
              />

              {searchQuery && (
                <button
                  type="button"
                  className={styles.clear_btn}
                  onClick={clearSearch}
                  aria-label={mounted ? t('nav.clear') : 'Tozalash'}
                >
                  ×
                </button>
              )}

              <button type="submit" className={styles.search_btn} aria-label="Search">
                {searchLoading ? (
                  <span className={styles.spinner} />
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                )}
              </button>
            </form>

            {isSearchOpen && (
              <div className={styles.search_dropdown}>
                {searchLoading ? (
                  <div className={styles.search_status}>{t('nav.searching')}</div>
                ) : searchResults.length === 0 ? (
                  <div className={styles.search_status}>
                    {t('nav.searchEmpty', { query: searchQuery })}
                  </div>
                ) : (
                  <ul className={styles.search_list}>
                    {searchResults.map((item) => (
                      <li
                        key={item.id}
                        className={styles.search_item}
                        onClick={() => goToProduct(item.id)}
                      >
                        <img src={item.thumbnail} alt={item.title} className={styles.search_item_img} />
                        <div className={styles.search_item_info}>
                          <span className={styles.search_item_title}>{item.title}</span>
                          <span className={styles.search_item_price}>${item.price}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <div className={styles.nav_actions}>
            <Link href="/profile" className={styles.action_btn} aria-label={mounted ? t('nav.profile') : 'Kabinet'}>
              <UserIcon className={styles.action_icon} />
              <span className={styles.action_text}>{mounted ? t('nav.profile') : 'Kabinet'}</span>
            </Link>

            <Link href="/favourites" className={styles.action_btn}>
              <span className={styles.icon_badge_wrap}>
                <FavouriteIcon className={styles.action_icon} />
                {mounted && favCount > 0 && <b className={styles.badge}>{favCount}</b>}
              </span>
              <span className={styles.action_text}>{mounted ? t('nav.favourites') : 'Saralangan'}</span>
            </Link>

            <Link href="/basket" className={styles.action_btn}>
              <span className={styles.icon_badge_wrap}>
                <BasketIcon className={styles.action_icon} />
                {mounted && basketCount > 0 && <b className={styles.badge}>{basketCount}</b>}
              </span>
              <span className={styles.action_text}>{mounted ? t('nav.basket') : 'Savat'}</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
