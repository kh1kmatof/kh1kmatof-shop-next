<div align="center">

# kh1kmatof next

A practice e-commerce storefront built with **Next.js (App Router)**, **React**, **TypeScript**, and **Zustand** to compare server-rendered React architecture with Vue 3.

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-443E38?style=for-the-badge&logoColor=white)

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://kh1kmatof-shop-next.vercel.app/)
[![Vue 3 Version](https://img.shields.io/badge/Vue_3_Version-Compare-4FC08D?style=for-the-badge&logo=vuedotjs&logoColor=white)](https://github.com/kh1kmatof/kh1kmatof-shop-vue)

</div>

---

## About

Built as a portfolio learning project using the [DummyJSON API](https://dummyjson.com/). It covers server-fetched product catalog and detail pages, live debounced search, category/price/sort filtering, persistent cart & favourites (`localStorage`), mock orders with reviews, and `UZ / RU` localization.

## Next.js vs Vue Version

Same storefront functionality rebuilt across two stacks to compare patterns in practice:

| Aspect | `kh1kmatof-shop-next` (this repo) | [`kh1kmatof-shop-vue`](https://github.com/kh1kmatof/kh1kmatof-shop-vue) |
| :--- | :--- | :--- |
| Framework | Next.js (App Router) + React | Vue 3 (`<script setup>`) + Vite |
| Rendering | Server Components (SSR) + Client Components | Client-side SPA |
| Language | TypeScript | JavaScript |
| State | Zustand (`persist`) | Pinia |
| Routing | File-based App Router (`[id]`, `[[...slug]]`) | Vue Router |

## Run Locally

```bash
git clone [https://github.com/kh1kmatof/kh1kmatof-shop-next.git](https://github.com/kh1kmatof/kh1kmatof-shop-next.git)
cd kh1kmatof-shop-next
npm install
npm run dev
