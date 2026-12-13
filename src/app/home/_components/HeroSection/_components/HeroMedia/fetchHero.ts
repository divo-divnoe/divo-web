import { apiBaseUrl } from '@/store/api/shopApi';

export interface HeroImageDto {
  /** Абсолютная ссылка на фото (api.divodivnoe.com/media/…). */
  image: string;
  alt: string;
}

/** Фото первого экрана — меняется в админке (Контент сайта → Фото на
 *  главной). Тянется на сборке, а не в браузере: это LCP-картинка, и
 *  ждать за ней отдельный запрос к API значит показывать пустой блок.
 *  Смена фото в админке сама дёргает пересборку (content/signals.py).
 *
 *  null — фото не загружено (204) или бэкенд недоступен: тогда берём
 *  вшитое в код фото. Ронять сборку из-за картинки незачем — в отличие
 *  от каталога, без неё сайт полностью рабочий. */
export async function fetchHero(): Promise<HeroImageDto | null> {
  try {
    // Без cache: 'no-store' — в статическом экспорте он бросает, и мы
    // молча уходили бы в запасное фото. Ответ оседает в .next/cache, но
    // в CI сборка каждый раз с чистого листа; локально при проверке
    // смены фото удалите .next/cache/fetch-cache.
    const res = await fetch(`${apiBaseUrl}hero/`);
    if (res.status !== 200) return null;
    const data: HeroImageDto = await res.json();
    return data.image ? data : null;
  } catch {
    return null;
  }
}
