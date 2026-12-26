'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { RegionKey } from '@/utils/regions'

interface UserStore {
  name: string
  username: string
  phone: string
  email: string
  region: RegionKey
  setRegion: (region: RegionKey) => void
  updateProfile: (data: {
    name: string
    username: string
    phone: string
    email: string
  }) => void
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      name: 'Nodir Khikmatov',
      username: 'kh1kmatof',
      phone: '+998 90 123 45 67',
      email: 'kh1kmatof@example.com',
      region: 'toshkent',
      setRegion: (region) => set({ region }),
      updateProfile: (data) => set(data),
    }),
    { name: 'market_user' },
  ),
)
