'use client'

import Link from 'next/link'
import { useLocaleStore } from '@/stores/useLocaleStore'
import { useMounted } from '@/utils/useMounted'
import styles from './Footer.module.css'

export default function Footer() {
  const mounted = useMounted()
  const t = useLocaleStore((s) => s.t)
  const year = mounted ? new Date().getFullYear() : 2026

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footer_inner}`}>
        <div className={styles.col}>
          <Link href="/" className={styles.logo}>
            <img src="/logo.png" alt="kh1kmatof next" />
            <span>kh1kmatof next</span>
          </Link>
          <p className={styles.desc}>
            {mounted ? t('profile.aboutText') : 'kh1kmatof next — Next.js internet-do‘kon platformasi.'}
          </p>
        </div>

        <div className={styles.col}>
          <h4>{mounted ? t('footer.about') : 'Biz haqimizda'}</h4>
          <Link href="/">{mounted ? t('nav.home') : 'Bosh sahifa'}</Link>
          <Link href="/category">{mounted ? t('footer.allCategories') : 'Barcha turkumlar'}</Link>
          <Link href="/profile">{mounted ? t('footer.pickupPoints') : 'Topshirish punktlari'}</Link>
        </div>

        <div className={styles.col}>
          <h4>{mounted ? t('footer.forUsers') : 'Foydalanuvchilarga'}</h4>
          <Link href="/favourites">{mounted ? t('footer.favourites') : 'Saralanganlar'}</Link>
          <Link href="/basket">{mounted ? t('footer.basket') : 'Savat'}</Link>
          <Link href="/orders">{mounted ? t('nav.order') : 'Buyurtmalarim'}</Link>
        </div>

        <div className={styles.col}>
          <h4>{mounted ? t('footer.contactUs') : 'Biz bilan bog‘lanish'}</h4>
          <a href="tel:+998777120719">+998 77 712 07 19</a>
          <a href="mailto:kh1kmatof.official@gmail.com">kh1kmatof.official@gmail.com</a>
          <Link href="/profile">{mounted ? t('nav.profile') : 'Kabinet'}</Link>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={`container ${styles.bottom_inner}`}>
          <span>
            {mounted
              ? t('footer.copyright', { year })
              : `© ${year} kh1kmatof next. Barcha huquqlar himoyalangan.`}
          </span>
          <div className={styles.bottom_links}>
            <span>{mounted ? t('footer.privacyPolicy') : 'Maxfiylik kelishuvi'}</span>
            <span>{mounted ? t('footer.userAgreement') : 'Foydalanuvchi kelishuvi'}</span>
          </div>
        </div>
      </div>

      <div className={styles.kh1kmatof_sign}>
        <p>
          by{' '}
          <a
            href="https://github.com/kh1kmatof"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.kh1kmatof_brand}
          >
            kh1kmatof
          </a>
        </p>
      </div>
    </footer>
  )
}