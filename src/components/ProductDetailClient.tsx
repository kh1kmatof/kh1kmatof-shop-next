'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useBasketStore } from '@/stores/useBasketStore'
import { useFavouritesStore } from '@/stores/useFavouritesStore'
import { useOrdersStore } from '@/stores/useOrdersStore'
import { useLocaleStore } from '@/stores/useLocaleStore'
import { formatDate } from '@/utils/formatDate'
import { useMounted } from '@/utils/useMounted'
import type { Product } from '@/types/product'
import styles from './ProductDetailClient.module.css'

export default function ProductDetailClient({ product }: { product: Product }) {
  const router = useRouter()
  const mounted = useMounted()
  const { locale, t } = useLocaleStore()

  const images = product.images?.length ? product.images : [product.thumbnail]
  const [activeImg, setActiveImg] = useState(0)
  const [months, setMonths] = useState(12)
  const [copied, setCopied] = useState(false)

  const { items, addToBasket, increaseQty, decreaseQty } = useBasketStore()
  const { toggleFavourite, isFavourite } = useFavouritesStore()
  const getReviewsByProduct = useOrdersStore((s) => s.getReviewsByProduct)
  const getAvailableStock = useOrdersStore((s) => s.getAvailableStock)

  const basketItem = mounted ? items.find((i) => i.id === product.id) : undefined
  const basketQty = basketItem?.quantity || 0
  const fav = mounted ? isFavourite(product.id) : false
  const availableStock = mounted ? getAvailableStock(product) : product.stock

  const oldPrice =
    product.discountPercentage > 0
      ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2)
      : null

  const allReviews = [
    ...(mounted ? getReviewsByProduct(product.id) : []),
    ...(product.reviews || []),
  ]

  const copySku = async () => {
    if (!product.sku) return
    try {
      await navigator.clipboard.writeText(product.sku)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const handleOneClick = () => {
    if (availableStock <= 0) return
    if (basketQty === 0) addToBasket(product, availableStock)
    router.push('/basket')
  }

  const dateLocale = mounted ? locale : 'uz'

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.breadcrumbs}>
        <Link href="/">{mounted ? t('nav.home') : 'Bosh sahifa'}</Link>
        <span>›</span>
        <Link href="/category">{mounted ? t('product.allCategories') : 'Barcha toifalar'}</Link>
        <span>›</span>
        <Link href={`/category/${product.category}`} className={styles.crumb_cat}>
          {product.category}
        </Link>
        <span>›</span>
        <span className={styles.crumb_current}>{product.title}</span>
      </div>

      <div className={styles.main_grid}>
        <div className={styles.gallery}>
          <div className={styles.stage}>
            <img src={images[activeImg]} alt={product.title} className={styles.stage_img} />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className={`${styles.nav_arrow} ${styles.nav_prev}`}
                  onClick={() => setActiveImg((prev) => (prev - 1 + images.length) % images.length)}
                  aria-label={mounted ? t('product.prevImage') : 'Oldingi rasm'}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  className={`${styles.nav_arrow} ${styles.nav_next}`}
                  onClick={() => setActiveImg((prev) => (prev + 1) % images.length)}
                  aria-label={mounted ? t('product.nextImage') : 'Keyingi rasm'}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div className={styles.thumbs}>
              {images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImg(idx)}
                  className={`${styles.thumb_btn} ${idx === activeImg ? styles.thumb_active : ''}`}
                >
                  <img src={img} alt="" className={styles.thumb_img} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={styles.info}>
          <div className={styles.badges_row}>
            <span className={styles.original_badge}>
              {mounted ? t('product.original') : 'ORIGINAL'}
            </span>
            {product.sku && (
              <button type="button" className={styles.sku_btn} onClick={copySku}>
                {mounted ? t('product.sku') : 'Artikul:'} {product.sku}
                {copied ? ` — ${t('product.copied')}` : ''}
              </button>
            )}
          </div>

          <h1 className={styles.title}>{product.title}</h1>

          <div className={styles.rating_row}>
            <span className={styles.stars}>★ {product.rating.toFixed(1)}</span>
            <span>
              ({mounted ? t('product.reviewsCount', { count: allReviews.length }) : `${allReviews.length} sharh`})
            </span>
            <span>•</span>
            <span className={availableStock > 0 ? styles.in_stock : styles.out_stock}>
              {availableStock > 0
                ? mounted
                  ? t('product.inStock', { count: availableStock })
                  : `Omborda ${availableStock} dona`
                : mounted
                  ? t('product.outOfStock')
                  : 'Omborda qolmagan'}
            </span>
          </div>

          <p className={styles.desc}>{product.description}</p>

          <div className={styles.specs}>
            <div className={styles.spec_row}>
              <span>{mounted ? t('product.category') : 'Turkum:'}</span>
              <b className={styles.spec_cap}>{product.category}</b>
            </div>
            {product.brand && (
              <div className={styles.spec_row}>
                <span>{mounted ? t('product.brand') : 'Brend:'}</span>
                <b>{product.brand}</b>
              </div>
            )}
            {product.warrantyInformation && (
              <div className={styles.spec_row}>
                <span>{mounted ? t('product.warranty') : 'Kafolat:'}</span>
                <b>{product.warrantyInformation}</b>
              </div>
            )}
            {product.shippingInformation && (
              <div className={styles.spec_row}>
                <span>{mounted ? t('product.shipping') : 'Yetkazish:'}</span>
                <b>{product.shippingInformation}</b>
              </div>
            )}
          </div>

          <div className={styles.perks}>
            <div className={styles.perk_card}>
              <b>{mounted ? t('product.deliveryTitle') : 'Yetkazish'}</b>
              <p>{mounted ? t('product.deliveryDesc') : 'Topshirish punktlariga bepul yetkazish'}</p>
            </div>
            <div className={styles.perk_card}>
              <b>{mounted ? t('product.returnTitle') : 'Qaytarish va kafolat'}</b>
              <p>{product.returnPolicy || (mounted ? t('product.returnDesc') : '10 kunlik kafolat')}</p>
            </div>
          </div>
        </div>

        <aside className={styles.buy_card}>
          <div className={styles.price_head}>
            <span className={styles.price}>${product.price.toFixed(2)}</span>
            {product.discountPercentage > 0 && (
              <span className={styles.discount_tag}>
                -{Math.round(product.discountPercentage)}%
              </span>
            )}
          </div>
          {oldPrice && <div className={styles.old_price}>${oldPrice}</div>}

          <div className={styles.installment_box}>
            <div className={styles.months_tabs}>
              {[3, 6, 12, 24].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMonths(m)}
                  className={`${styles.month_btn} ${months === m ? styles.month_active : ''}`}
                >
                  {mounted ? t('product.months', { count: m }) : `${m} oy`}
                </button>
              ))}
            </div>
            <div className={styles.month_calc}>
              <b className={styles.month_pill}>${(product.price / months).toFixed(2)}</b>
              <span>× {mounted ? t('product.months', { count: months }) : `${months} oy`}</span>
            </div>
          </div>

          <div className={styles.action_row}>
            {availableStock <= 0 ? (
              <button type="button" className={styles.disabled_cta} disabled>
                {mounted ? t('product.outOfStock') : 'Omborda qolmagan'}
              </button>
            ) : basketQty === 0 ? (
              <button
                type="button"
                className={styles.primary_cta}
                onClick={() => addToBasket(product, availableStock)}
              >
                <span>{mounted ? t('product.addToBasket') : 'Savatga qo‘shish'}</span>
                <small>{mounted ? t('product.deliverTomorrow') : 'Ertaga yetkazib beramiz'}</small>
              </button>
            ) : (
              <div className={styles.in_cart_wrap}>
                <div className={styles.qty_ctrl}>
                  <button type="button" onClick={() => decreaseQty(product.id)}>−</button>
                  <b>{basketQty}</b>
                  <button
                    type="button"
                    disabled={basketQty >= availableStock}
                    onClick={() => increaseQty(product.id, availableStock)}
                  >
                    +
                  </button>
                </div>
                <Link href="/basket" className={styles.go_basket}>
                  {mounted ? t('product.goToBasket') : 'O‘tish'}
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => toggleFavourite(product)}
              className={`${styles.fav_square} ${fav ? styles.fav_square_active : ''}`}
              aria-label={mounted ? t('product.addToFav') : 'Saralanganlarga qo‘shish'}
            >
              {fav ? '♥' : '♡'}
            </button>
          </div>

          {availableStock > 0 && (
            <button type="button" className={styles.secondary_cta} onClick={handleOneClick}>
              {mounted ? t('product.oneClickBuy') : '1 klikda xarid qilish'}
            </button>
          )}

          {availableStock > 0 && (
            <div className={styles.stock_note}>
              {mounted
                ? t('product.availableNote', { count: availableStock })
                : `Hozir omborda ${availableStock} dona mavjud`}
            </div>
          )}
        </aside>
      </div>

      <section className={styles.reviews_section}>
        <h2 className={styles.reviews_title}>
          {mounted ? t('product.reviewsCount', { count: allReviews.length }) : `Sharhlar (${allReviews.length})`}
        </h2>

        {allReviews.length === 0 ? (
          <p className={styles.no_reviews}>
            {mounted ? t('product.noReviews') : 'Hozircha sharhlar yo‘q.'}
          </p>
        ) : (
          <div className={styles.reviews_grid}>
            {allReviews.map((rev, idx) => (
              <div key={rev.id || idx} className={styles.review_card}>
                <div className={styles.review_top}>
                  <div>
                    <div className={styles.reviewer}>
                      {rev.reviewerName}
                      {rev.isUserReview && (
                        <span className={styles.my_tag}>
                          {mounted ? t('product.myReview') : 'Sizning sharhingiz'}
                        </span>
                      )}
                    </div>
                    <div className={styles.review_date}>{formatDate(rev.date, dateLocale)}</div>
                  </div>
                  <div className={styles.review_stars}>{'★'.repeat(rev.rating)}</div>
                </div>
                <p className={styles.review_text}>{rev.comment}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
