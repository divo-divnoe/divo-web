import type { MetadataRoute } from 'next';

import { Routes } from '@/utils/consts';
import { productRoute } from '@/utils/consts/routes';

import { fetchAllProducts } from './catalog/product/[slug]/fetchProduct';

// Статический экспорт: карта печатается один раз, на сборке. Правка каталога
// в админке дёргает пересборку, поэтому список товаров не отстаёт.
export const dynamic = 'force-static';

const siteUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://divodivnoe.com';

/** Страницы для поиска. Корзины, заказа и правовых документов здесь нет:
 *  искать их незачем. Коллекций (/catalog/?category=…) тоже: у них общий
 *  HTML и заголовок, для поисковика это дубли /catalog/. */
const pages = [
  Routes.Home,
  Routes.CatalogPage,
  Routes.Promotions,
  Routes.Subscription,
  Routes.Wedding,
  Routes.Business,
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await fetchAllProducts();

  return [
    // Слеш на конце — как у самих страниц (trailingSlash), иначе в карте
    // окажутся адреса с редиректом.
    ...pages.map((path) => (path.endsWith('/') ? path : `${path}/`)),
    ...products.map(({ slug }) => productRoute(slug)),
  ].map((path) => ({ url: new URL(path, siteUrl).href }));
}
