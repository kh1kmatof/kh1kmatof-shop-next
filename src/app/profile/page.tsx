'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useUserStore } from '@/stores/useUserStore'
import { useOrdersStore } from '@/stores/useOrdersStore'
import { useFavouritesStore } from '@/stores/useFavouritesStore'
import { useBasketStore } from '@/stores/useBasketStore'
import { useLocaleStore } from '@/stores/useLocaleStore'
import { REGION_KEYS, type RegionKey } from '@/utils/regions'
import { useMounted } from '@/utils/useMounted'
import styles from './profile.module.css'

interface FaqItem {
  q: string
  a: string
}

interface ProfileForm {
  name: string
  username: string
  phone: string
  email: string
}

export default function ProfilePage() {
  const mounted = useMounted()
  const { locale, setLocale, t, tRaw } = useLocaleStore()
  const { name, username, phone, email, region, setRegion, updateProfile } = useUserStore()
  const orders = useOrdersStore((s) => s.orders)
  const customReviews = useOrdersStore((s) => s.customReviews)
  const clearOrders = useOrdersStore((s) => s.clearOrders)
  const favourites = useFavouritesStore((s) => s.items)
  const clearFavourites = useFavouritesStore((s) => s.clearFavourites)
  const clearBasket = useBasketStore((s) => s.clearBasket)

  const [draft, setDraft] = useState<ProfileForm | null>(null)
  const [saved, setSaved] = useState(false)
  const [clearedMsg, setClearedMsg] = useState(false)

  const form: ProfileForm = draft ?? {
    name: mounted ? name : '',
    username: mounted ? username : '',
    phone: mounted ? phone : '',
    email: mounted ? email : '',
  }

  const validRegion: RegionKey =
    mounted && REGION_KEYS.includes(region) ? region : 'toshkent'

  const reviewsCount = mounted
    ? Object.values(customReviews).reduce((sum, list) => sum + list.length, 0)
    : 0
  const faqList = (mounted ? tRaw<FaqItem[]>('profile.faqList') : []) || []

  const handleFieldChange = (field: keyof ProfileForm, value: string) => {
    setDraft({ ...form, [field]: value })
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    updateProfile(form)
    setDraft(null)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleClearAll = () => {
    if (!window.confirm(t('profile.clearConfirm'))) return
    clearBasket()
    clearFavourites()
    clearOrders()
    setClearedMsg(true)
    setTimeout(() => setClearedMsg(false), 2500)
  }

  return (
    <div className={`container ${styles.page}`}>
      <h1 className={styles.title}>{mounted ? t('profile.title') : 'Profil'}</h1>

      <div className={styles.stats}>
        <Link href="/orders" className={styles.stat_card}>
          <b>{mounted ? orders.length : 0}</b>
          <span>{mounted ? t('profile.statsOrders') : 'Buyurtmalar'}</span>
        </Link>
        <Link href="/favourites" className={styles.stat_card}>
          <b>{mounted ? favourites.length : 0}</b>
          <span>{mounted ? t('profile.statsFavourites') : 'Saralangan'}</span>
        </Link>
        <div className={styles.stat_card}>
          <b>{reviewsCount}</b>
          <span>{mounted ? t('profile.statsReviews') : 'Sharhlar'}</span>
        </div>
      </div>

      <div className={styles.grid}>
        <form onSubmit={handleSave} className={styles.card}>
          <h2>{mounted ? t('profile.settings') : 'Sozlamalar'}</h2>

          <label className={styles.field}>
            <span>{mounted ? t('profile.name') : 'Ism'}</span>
            <input
              type="text"
              value={form.name}
              onChange={(e) => handleFieldChange('name', e.target.value)}
            />
          </label>

          <label className={styles.field}>
            <span>{mounted ? t('profile.username') : 'Foydalanuvchi nomi'}</span>
            <input
              type="text"
              value={form.username}
              onChange={(e) => handleFieldChange('username', e.target.value)}
            />
          </label>

          <label className={styles.field}>
            <span>{mounted ? t('profile.phone') : 'Telefon raqam'}</span>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => handleFieldChange('phone', e.target.value)}
            />
          </label>

          <label className={styles.field}>
            <span>{mounted ? t('profile.email') : 'Elektron pochta'}</span>
            <input
              type="email"
              value={form.email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
            />
          </label>

          <button type="submit" className={styles.save_btn}>
            {saved
              ? mounted
                ? t('profile.saved')
                : 'Saqlandi ✓'
              : mounted
                ? t('profile.save')
                : 'Saqlash'}
          </button>
        </form>

        <div className={styles.side_col}>
          <div className={styles.card}>
            <h2>{mounted ? t('profile.city') : 'Shahar'} &amp; {mounted ? t('profile.siteLanguage') : 'Sayt tili'}</h2>

            <label className={styles.field}>
              <span>{mounted ? t('profile.selectCityTitle') : 'Yetkazib berish shahrini tanlang'}</span>
              <select
                value={validRegion}
                onChange={(e) => setRegion(e.target.value as RegionKey)}
              >
                {REGION_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {mounted ? t(`regions.${key}`) : key}
                  </option>
                ))}
              </select>
            </label>

            <div className={styles.lang_switch}>
              <button
                type="button"
                className={`${styles.lang_btn} ${mounted && locale === 'uz' ? styles.lang_active : ''}`}
                onClick={() => setLocale('uz')}
              >
                O&apos;zbekcha
              </button>
              <button
                type="button"
                className={`${styles.lang_btn} ${mounted && locale === 'ru' ? styles.lang_active : ''}`}
                onClick={() => setLocale('ru')}
              >
                Русский
              </button>
            </div>
          </div>

          <div className={styles.card}>
            <h2>{mounted ? t('profile.faq') : 'Savol-javoblar'}</h2>
            <div className={styles.faq_list}>
              {faqList.map((item, idx) => (
                <details key={idx} className={styles.faq_item}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className={styles.card}>
            <h2>{mounted ? t('profile.dangerZone') : 'Ma’lumotlarni boshqarish'}</h2>
            {clearedMsg && (
              <p className={styles.cleared}>
                {mounted ? t('profile.clearedSuccess') : 'Tozalandi.'}
              </p>
            )}
            <button type="button" onClick={handleClearAll} className={styles.danger_btn}>
              {mounted ? t('profile.clearLocalData') : 'Mahalliy xotirani tozalash'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
