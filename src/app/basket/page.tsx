'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useBasketStore } from '@/stores/useBasketStore'
import { useOrdersStore } from '@/stores/useOrdersStore'
import { useLocaleStore } from '@/stores/useLocaleStore'
import { useMounted } from '@/utils/useMounted'
import styles from './basket.module.css'

export default function BasketPage() {
  const mounted = useMounted()
  const t = useLocaleStore((s) => s.t)
  const {
    items,
    increaseQty,
    decreaseQty,
    removeFromBasket,
    toggleSelect,
    toggleSelectAll,
    removeSelected,
  } = useBasketStore()
  const addOrder = useOrdersStore((s) => s.addOrder)
  const getAvailableStock = useOrdersStore((s) => s.getAvailableStock)

  const [orderPlaced, setOrderPlaced] = useState(false)

  const safeItems = mounted ? items : []
  const selectedItems = safeItems.filter((i) => i.selected)
  const allSelected = safeItems.length > 0 && selectedItems.length === safeItems.length
  const totalCount = selectedItems.reduce((sum, i) => sum + i.quantity, 0)

  const total = selectedItems.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const oldTotal = selectedItems.reduce((sum, i) => {
    const oldP = i.discountPercentage > 0 ? i.price / (1 - i.discountPercentage / 100) : i.price
    return sum + oldP * i.quantity
  }, 0)
  const discount = Math.max(0, oldTotal - total)

  const handleCheckout = () => {
    if (selectedItems.length === 0) return
    addOrder({ items: selectedItems, total, oldTotal, discount })
    removeSelected()
    setOrderPlaced(true)
  }

  return (
    <div className={`container ${styles.page}`}>
      {orderPlaced && (
        <div className={styles.success_banner}>
          <b>{mounted ? t('basket.orderSuccessTitle') : 'Buyurtmangiz qabul qilindi ✓'}</b>
          <p>
            {mounted ? t('basket.orderSuccessPrefix') : 'Buyurtmani ko‘rish uchun'}{' '}
            <Link href="/orders" className={styles.success_link}>
              {mounted ? t('basket.orderSuccessLink') : 'Buyurtmalarim'}
            </Link>{' '}
            {mounted ? t('basket.orderSuccessSuffix') : 'sahifasiga o‘ting.'}
          </p>
        </div>
      )}

      {safeItems.length === 0 ? (
        <div className={styles.empty}>
          <h1>{mounted ? t('basket.emptyTitle') : 'Savatda hozircha mahsulot yo‘q'}</h1>
          <p>{mounted ? t('basket.emptyText') : 'Bosh sahifadan mahsulot tanlab savatga qo‘shing.'}</p>
          <Link href="/" className={styles.empty_btn}>
            {mounted ? t('basket.backHome') : 'Bosh sahifaga qaytish'}
          </Link>
        </div>
      ) : (
        <>
          <h1 className={styles.heading}>
            {mounted ? t('basket.title') : 'Savatingiz,'}{' '}
            <span>{mounted ? t('basket.itemsCount', { count: safeItems.length }) : `${safeItems.length} mahsulot`}</span>
          </h1>

          <div className={styles.layout}>
            <div className={styles.list_card}>
              <div className={styles.list_head}>
                <label className={styles.check_all}>
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={(e) => toggleSelectAll(e.target.checked)}
                  />
                  <span>
                    {allSelected
                      ? mounted
                        ? t('basket.deselectAll')
                        : 'Hammasini yechish'
                      : mounted
                        ? t('basket.selectAll')
                        : 'Hamma mahsulotlar'}
                  </span>
                </label>

                {selectedItems.length > 0 && (
                  <button type="button" className={styles.delete_sel} onClick={removeSelected}>
                    {mounted ? t('basket.deleteSelected') : 'Tanlanganlarni o‘chirish'}
                  </button>
                )}
              </div>

              {safeItems.map((item) => {
                const maxStock = getAvailableStock(item)
                return (
                  <div key={item.id} className={styles.row}>
                    <input
                      type="checkbox"
                      checked={item.selected}
                      onChange={() => toggleSelect(item.id)}
                      className={styles.checkbox}
                    />
                    <Link href={`/product/${item.id}`} className={styles.thumb_wrap}>
                      <img src={item.thumbnail} alt={item.title} className={styles.thumb} />
                    </Link>

                    <div className={styles.row_info}>
                      <Link href={`/product/${item.id}`} className={styles.item_title}>
                        {item.title}
                      </Link>
                      <div className={styles.item_meta}>
                        {item.brand && <span>{mounted ? t('basket.brand') : 'Brend:'} {item.brand}</span>}
                        <span>{mounted ? t('basket.inStock', { count: maxStock }) : `Omborda: ${maxStock} dona`}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromBasket(item.id)}
                        className={styles.remove_btn}
                      >
                        {mounted ? t('basket.remove') : 'Yo‘q qilish'}
                      </button>
                    </div>

                    <div className={styles.row_right}>
                      <div className={styles.qty_ctrl}>
                        <button type="button" onClick={() => decreaseQty(item.id)}>−</button>
                        <b>{item.quantity}</b>
                        <button
                          type="button"
                          disabled={item.quantity >= maxStock}
                          onClick={() => increaseQty(item.id, maxStock)}
                        >
                          +
                        </button>
                      </div>
                      <div className={styles.item_price}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <aside className={styles.summary}>
              <h3>{mounted ? t('basket.summaryTitle') : 'Buyurtmangiz'}</h3>

              <div className={styles.sum_row}>
                <span>{mounted ? t('basket.productsCount', { count: totalCount }) : `Mahsulotlar (${totalCount}):`}</span>
                <span>${oldTotal.toFixed(2)}</span>
              </div>

              {discount > 0 && (
                <div className={`${styles.sum_row} ${styles.discount_row}`}>
                  <span>{mounted ? t('basket.discount') : 'Chegirma:'}</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}

              <div className={styles.sum_total}>
                <span>{mounted ? t('basket.total') : 'Jami:'}</span>
                <b>${total.toFixed(2)}</b>
              </div>

              {discount > 0 && (
                <div className={styles.savings_badge}>
                  {mounted ? t('basket.savings', { amount: discount.toFixed(2) }) : `Tejashingiz: $${discount.toFixed(2)}`}
                </div>
              )}

              <button
                type="button"
                disabled={selectedItems.length === 0}
                onClick={handleCheckout}
                className={styles.checkout_btn}
              >
                {mounted ? t('basket.checkout') : 'Rasmiylashtirishga o‘tish'}
              </button>

              <p className={styles.free_note}>
                {mounted ? t('basket.freeDelivery') : 'Sizda bepul yetkazib berish bor'}
              </p>
            </aside>
          </div>
        </>
      )}
    </div>
  )
}
